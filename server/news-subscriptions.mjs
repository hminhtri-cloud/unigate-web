import {randomUUID} from 'node:crypto';
import {z} from 'zod';
import news from '../data/admission-news.json' with {type:'json'};
import {query,parseJson} from './db.mjs';
import {defaultNewsSubscription,newsPublishers,newsTopics,pendingSubscriptionNews} from '../shared/news-subscriptions.mjs';
import {digestId,emailConfigured,escapeHtml,parseUnsubscribeToken,renderNewsDigest,sendNewsEmail,unsubscribeToken,validDigestAuthorization} from './news-email.mjs';

const preferenceSchema=z.object({enabled:z.boolean(),publisher:z.enum(Object.keys(newsPublishers)),category:z.enum(Object.keys(newsTopics)),schoolId:z.string().min(1).max(20).nullable()}).strict();
const publicSubscription=row=>row?{enabled:Boolean(row.enabled),publisher:row.publisher,category:row.category,schoolId:row.school_id,lastSentAt:row.last_sent_at}: {...defaultNewsSubscription,lastSentAt:null};
const subscriptionResponse=row=>({subscription:publicSubscription(row),emailConfigured:emailConfigured()});
const fail=(status,message)=>Object.assign(new Error(message),{status});

export async function getNewsSubscription(userId){
  const [row]=await query('SELECT enabled,publisher,category,school_id,last_sent_at FROM news_subscriptions WHERE user_id=?',[userId]);
  return subscriptionResponse(row);
}
export async function saveNewsSubscription(userId,input){
  const body=preferenceSchema.parse(input);
  if(body.publisher!=='school'&&body.schoolId)throw fail(400,'Chỉ chọn trường cụ thể khi nguồn là Các trường.');
  if(body.schoolId&&!(await query('SELECT id FROM universities WHERE id=?',[body.schoolId])).length)throw fail(400,'Trường đã chọn không tồn tại.');
  const [old]=await query('SELECT enabled,publisher,category,school_id FROM news_subscriptions WHERE user_id=?',[userId]);
  if(old&&Boolean(old.enabled)===body.enabled&&old.publisher===body.publisher&&old.category===body.category&&old.school_id===body.schoolId)return getNewsSubscription(userId);
  await query(`INSERT INTO news_subscriptions (user_id,enabled,publisher,category,school_id,baseline_ids,revision) VALUES (?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE enabled=VALUES(enabled),publisher=VALUES(publisher),category=VALUES(category),school_id=VALUES(school_id),baseline_ids=VALUES(baseline_ids),revision=VALUES(revision)`,[userId,body.enabled,body.publisher,body.category,body.schoolId,JSON.stringify(news.articles.map(a=>a.id)),randomUUID()]);
  return getNewsSubscription(userId);
}

// Only this public signed link may unsubscribe without an authenticated session.
// GET is confirmation only, so email link scanners cannot disable a subscription.
export function registerNewsPublicRoutes(app){
  const handle=async(req,res)=>{
    res.set({'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; form-action 'self'; frame-ancestors 'none'"});
    const token=parseUnsubscribeToken(req.query.token);
    if(!token)return res.status(400).type('html').send('<!doctype html><html lang="vi"><meta charset="utf-8"><h1>Liên kết không hợp lệ</h1><p>Hãy mở UniGate để quản lý đăng ký nhận tin.</p></html>');
    if(req.method==='GET')return res.type('html').send(`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><h1>UniGate · Hủy nhận tin tuyển sinh</h1><p>Bấm xác nhận để ngừng nhận email. Bạn có thể đăng ký lại trong UniGate.</p><form method="post" action="/api/news/unsubscribe?token=${escapeHtml(req.query.token)}"><button type="submit">Xác nhận hủy nhận email</button></form></html>`);
    await query('UPDATE news_subscriptions SET enabled=FALSE,revision=? WHERE user_id=? AND revision=?',[randomUUID(),token.userId,token.revision]);
    return res.type('html').send('<!doctype html><html lang="vi"><meta charset="utf-8"><h1>Đã xử lý yêu cầu hủy nhận tin</h1><p>Đăng ký gắn với liên kết này đã được hủy hoặc đã thay đổi trước đó.</p><a href="https://unigate-web.vercel.app/#/news">Về UniGate</a></html>');
  };
  app.get('/api/news/unsubscribe',handle);
  app.post('/api/news/unsubscribe',handle);
}
export function registerNewsPrivateRoutes(app){
  app.get('/api/news-subscription',async(req,res)=>res.json(await getNewsSubscription(req.user.id)));
  app.put('/api/news-subscription',async(req,res)=>res.json(await saveNewsSubscription(req.user.id,req.body)));
}
export function registerNewsDispatchRoute(app){
  app.post('/api/internal/news-digests',async(req,res)=>{
    if(!validDigestAuthorization(req.headers.authorization))return res.status(401).json({error:'Không có quyền gửi thông báo.'});
    if(!emailConfigured())return res.status(503).json({error:'Dịch vụ email chưa được cấu hình.'});
    const input=z.object({afterUserId:z.number().int().min(0).default(0),expectedUpdatedAt:z.string()}).strict().parse(req.body);
    if(input.expectedUpdatedAt!==news.updatedAt)return res.status(409).json({error:'Phiên bản tin trên web chưa khớp; chờ triển khai xong rồi thử lại.'});
    res.json(await dispatchNewsDigests({afterUserId:input.afterUserId}));
  });
}

export async function dispatchNewsDigests({afterUserId=0,articles=news.articles,sendEmail=sendNewsEmail}={}){
  const rows=await query(`SELECT s.*,u.email,u.name FROM news_subscriptions s JOIN users u ON u.id=s.user_id WHERE s.enabled=TRUE AND s.user_id>? AND (s.last_sent_at IS NULL OR s.last_sent_at<TIMESTAMP(DATE(UTC_TIMESTAMP()+INTERVAL 7 HOUR))-INTERVAL 7 HOUR) ORDER BY s.user_id LIMIT 2`,[afterUserId]);
  // One SMTP recipient per request keeps network time within a function's budget.
  const page=rows.slice(0,1),result={processed:0,sent:0,failed:0,busy:0,noNew:0,nextAfterUserId:null};
  for(const row of page){
    result.processed++;
    const prefs=publicSubscription(row);
    let baseline=parseJson(row.baseline_ids);
    // Recover an acknowledged send if a previous invocation stopped before
    // advancing the cursor. Newer articles must not cause old ones to be re-sent.
    const acknowledged=await query("SELECT article_ids,sent_at FROM news_digest_deliveries WHERE user_id=? AND revision=? AND status='sent' ORDER BY sent_at DESC",[row.user_id,row.revision]);
    if(acknowledged.length){
      baseline=[...new Set([...baseline,...acknowledged.flatMap(item=>parseJson(item.article_ids))])];
      await query("UPDATE news_subscriptions SET baseline_ids=?,last_sent_at=GREATEST(COALESCE(last_sent_at,'1970-01-01'),?) WHERE user_id=? AND revision=?",[JSON.stringify(baseline),acknowledged[0].sent_at,row.user_id,row.revision]);
    }
    const allPending=pendingSubscriptionNews(articles,prefs,baseline);
    let pending=allPending.slice(0,30);
    if(!pending.length){result.noNew++;continue;}
    const lease=randomUUID();
    const claimed=await query(`UPDATE news_subscriptions SET lease_token=?,lease_until=DATE_ADD(UTC_TIMESTAMP(),INTERVAL 60 SECOND) WHERE user_id=? AND revision=? AND enabled=TRUE AND (lease_until IS NULL OR lease_until<UTC_TIMESTAMP()) AND (last_sent_at IS NULL OR last_sent_at<TIMESTAMP(DATE(UTC_TIMESTAMP()+INTERVAL 7 HOUR))-INTERVAL 7 HOUR)`,[lease,row.user_id,row.revision]);
    if(!claimed.affectedRows){result.busy++;continue;}
    let id;
    try{
      // Retry the same batch/key after a provider failure, before adding newer news.
      const [retry]=await query("SELECT id,article_ids FROM news_digest_deliveries WHERE user_id=? AND revision=? AND status IN ('pending','failed') ORDER BY created_at,id LIMIT 1",[row.user_id,row.revision]);
      if(retry){const ids=new Set(parseJson(retry.article_ids));pending=allPending.filter(a=>ids.has(a.id));if(!pending.length){await query("UPDATE news_digest_deliveries SET status='cancelled' WHERE id=?",[retry.id]);result.noNew++;continue;}}
      id=retry?.id||digestId(row.user_id,row.revision,pending.map(a=>a.id));
      await query('INSERT IGNORE INTO news_digest_deliveries (id,user_id,revision,article_ids) VALUES (?,?,?,?)',[id,row.user_id,row.revision,JSON.stringify(pending.map(a=>a.id))]);
      const [current]=await query('SELECT enabled,revision FROM news_subscriptions WHERE user_id=? AND lease_token=?',[row.user_id,lease]);
      if(!current?.enabled||current.revision!==row.revision){result.noNew++;continue;}
      const unsubscribeUrl=`https://unigate-web.vercel.app/api/news/unsubscribe?token=${unsubscribeToken(row.user_id,row.revision)}`;
      const providerId=await sendEmail({id,email:row.email,...renderNewsDigest({name:row.name,articles:pending,unsubscribeUrl})});
      // Persist provider acknowledgement before advancing the subscription cursor.
      await query("UPDATE news_digest_deliveries SET status='sent',provider_id=?,sent_at=UTC_TIMESTAMP(),last_error=NULL WHERE id=?",[providerId,id]);
      await query('UPDATE news_subscriptions SET baseline_ids=? WHERE user_id=? AND revision=?',[JSON.stringify([...new Set([...baseline,...pending.map(a=>a.id)])]),row.user_id,row.revision]);
      await query('UPDATE news_subscriptions SET last_sent_at=UTC_TIMESTAMP() WHERE user_id=?',[row.user_id]);
      result.sent++;
    }catch(error){
      result.failed++;
      if(id)await query("UPDATE news_digest_deliveries SET status='failed',last_error=? WHERE id=? AND status<>'sent'",[/^email_(?:authentication_failed|recipient_rejected|delivery_uncertain|not_configured|smtp_rejected_\d{3})$/.test(error.message)?error.message:'delivery_processing_failed',id]);
    }finally{await query('UPDATE news_subscriptions SET lease_token=NULL,lease_until=NULL WHERE user_id=? AND lease_token=?',[row.user_id,lease]);}
  }
  if(rows.length>1)result.nextAfterUserId=page.at(-1).user_id;
  return result;
}
