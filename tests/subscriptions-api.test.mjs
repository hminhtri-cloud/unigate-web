import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {createApp} from '../server/app.mjs';
import {query,pool,parseJson} from '../server/db.mjs';
import {dispatchNewsDigests} from '../server/news-subscriptions.mjs';
import {unsubscribeToken,digestId} from '../server/news-email.mjs';
import news from '../data/admission-news.json' with {type:'json'};

test('email subscriptions: ownership, persistence, delivery retries, daily cap, recovery and unsubscribe',async t=>{
  const server=createApp().listen(0,'127.0.0.1');await new Promise(resolve=>server.once('listening',resolve));
  const base=`http://127.0.0.1:${server.address().port}`,emails=[`subscription-${randomUUID()}@unigate.test`,`subscription-${randomUUID()}@unigate.test`];
  const oldToken=process.env.NEWS_DIGEST_TOKEN;process.env.NEWS_DIGEST_TOKEN='integration-test-secret-'.repeat(3);
  let cookie='',otherCookie='',user,other;
  const prefs={enabled:true,publisher:'ministry',category:'scholarship',schoolId:null};
  async function request(path,method='GET',body,session=cookie,headers={}){
    const response=await fetch(`${base}/api${path}`,{method,headers:{...(session?{cookie:session}:{}),...(method!=='GET'?{'content-type':'application/json'}:{}),...headers},...(method==='GET'?{}:{body:JSON.stringify(body||{})})});
    return {status:response.status,data:await response.json(),cookie:response.headers.get('set-cookie')?.split(';')[0]};
  }
  const fresh=id=>({id,sourceId:'MOET',sourceName:'Bộ GD&ĐT',category:'scholarship',date:'2026-12-09',title:`Thông báo học bổng tuyển sinh năm 2026 ${id}`,summary:'Nội dung tin mới phù hợp với đăng ký.',url:'https://moet.gov.vn/tin-tuc/tin-tong-hop2/example.html'});
  const a=fresh('integration-news-a'),b=fresh('integration-news-b');
  try{
    const first=await request('/auth/register','POST',{name:'Subscription test',email:emails[0],password:'test-subscription-123'});assert.equal(first.status,201);cookie=first.cookie;user=first.data;
    const second=await request('/auth/register','POST',{name:'Other subscription',email:emails[1],password:'test-subscription-123'});assert.equal(second.status,201);otherCookie=second.cookie;other=second.data;
    await t.test('private preferences cannot be read or changed for another account',async()=>{
      assert.equal((await request('/news-subscription','GET',undefined,'')).status,401);
      assert.equal((await request('/news-subscription','PUT',prefs,'')).status,401);
      assert.equal((await request('/news-subscription','PUT',{...prefs,email:'someone@example.test'})).status,400);
      assert.equal((await request('/news-subscription','PUT',{...prefs,publisher:'invalid'})).status,400);
      assert.equal((await request('/news-subscription','PUT',{...prefs,schoolId:'UIT'})).status,400);
      assert.equal((await request('/news-subscription','PUT',{...prefs,publisher:'school',schoolId:'missing'})).status,400);
      assert.equal((await request('/news-subscription','PUT',prefs)).status,200);
      assert.equal((await request('/news-subscription','GET',undefined,otherCookie)).data.subscription.enabled,false);
      assert.equal((await request(`/news-subscription?userId=${other.id}`)).data.subscription.category,'scholarship');
    });
    await t.test('subscription persists, starts after existing articles, and identical saves do not reset its revision',async()=>{
      const [row]=await query('SELECT * FROM news_subscriptions WHERE user_id=?',[user.id]);
      assert.equal(parseJson(row.baseline_ids).length,news.articles.length);
      assert.equal((await request('/news-subscription','PUT',prefs)).status,200);
      const [same]=await query('SELECT revision FROM news_subscriptions WHERE user_id=?',[user.id]);assert.equal(same.revision,row.revision);
      let calls=0;await dispatchNewsDigests({afterUserId:user.id-1,sendEmail:async()=>{calls++;}});assert.equal(calls,0);
      assert.equal((await request('/news-subscription')).data.subscription.publisher,'ministry');
    });
    await t.test('provider failure keeps pending articles; retries reuse the original key/batch and enforce one email per Vietnam day',async()=>{
      await query('UPDATE news_subscriptions SET lease_token=?,lease_until=DATE_ADD(UTC_TIMESTAMP(),INTERVAL 1 MINUTE) WHERE user_id=?',[randomUUID(),user.id]);
      let concurrentCalls=0;
      const busy=await dispatchNewsDigests({afterUserId:user.id-1,articles:[...news.articles,a],sendEmail:async()=>{concurrentCalls++;}});
      assert.equal(busy.busy,1);assert.equal(concurrentCalls,0);
      await query('UPDATE news_subscriptions SET lease_token=NULL,lease_until=NULL WHERE user_id=?',[user.id]);
      const seen=[];
      const failed=await dispatchNewsDigests({afterUserId:user.id-1,articles:[...news.articles,a],sendEmail:async message=>{seen.push(message);throw new Error('email_delivery_uncertain');}});assert.equal(failed.failed,1);
      const [row]=await query('SELECT * FROM news_subscriptions WHERE user_id=?',[user.id]);assert.ok(!parseJson(row.baseline_ids).includes(a.id));assert.equal(row.lease_token,null);
      const sent=await dispatchNewsDigests({afterUserId:user.id-1,articles:[...news.articles,a,b],sendEmail:async message=>{seen.push(message);return 'test-provider-id';}});
      assert.equal(sent.sent,1);assert.equal(seen[0].id,seen[1].id);assert.equal(seen[1].email,emails[0]);assert.ok(seen[1].text.includes(a.title));assert.ok(!seen[1].text.includes(b.title));
      let duplicate=0;await dispatchNewsDigests({afterUserId:user.id-1,articles:[...news.articles,a,b],sendEmail:async()=>{duplicate++;}});assert.equal(duplicate,0);
      await query('UPDATE news_subscriptions SET last_sent_at=DATE_SUB(UTC_TIMESTAMP(),INTERVAL 1 DAY) WHERE user_id=?',[user.id]);
      await query('UPDATE news_digest_deliveries SET sent_at=DATE_SUB(UTC_TIMESTAMP(),INTERVAL 1 DAY) WHERE user_id=?',[user.id]);
      const next=await dispatchNewsDigests({afterUserId:user.id-1,articles:[...news.articles,a,b],sendEmail:async message=>{assert.ok(!message.text.includes(a.title));assert.ok(message.text.includes(b.title));return 'test-provider-2';}});assert.equal(next.sent,1);
    });
    await t.test('acknowledged provider deliveries recover after a cursor-write interruption without re-sending',async()=>{
      await request('/news-subscription','PUT',{...prefs,publisher:'all',category:'all'},otherCookie);
      const [row]=await query('SELECT revision FROM news_subscriptions WHERE user_id=?',[other.id]);
      await query("INSERT INTO news_digest_deliveries (id,user_id,revision,article_ids,status,provider_id,sent_at) VALUES (?,?,?,?,'sent','acknowledged',UTC_TIMESTAMP())",[digestId(other.id,row.revision,[a.id]),other.id,row.revision,JSON.stringify([a.id])]);
      let calls=0;await dispatchNewsDigests({afterUserId:other.id-1,articles:[...news.articles,a,b],sendEmail:async()=>{calls++;}});assert.equal(calls,0);
      const [repaired]=await query('SELECT baseline_ids,last_sent_at FROM news_subscriptions WHERE user_id=?',[other.id]);assert.ok(parseJson(repaired.baseline_ids).includes(a.id));assert.ok(repaired.last_sent_at);
    });
    await t.test('signed unsubscribe GET only confirms; POST cancels without login; an old link cannot cancel changed preferences',async()=>{
      const [row]=await query('SELECT revision FROM news_subscriptions WHERE user_id=?',[user.id]);
      const token=unsubscribeToken(user.id,row.revision),url=`${base}/api/news/unsubscribe?token=${token}`;
      assert.equal((await fetch(url)).status,200);
      assert.equal((await request('/news-subscription')).data.subscription.enabled,true);
      assert.equal((await fetch(url,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:''})).status,200);
      assert.equal((await request('/news-subscription')).data.subscription.enabled,false);
      await request('/news-subscription','PUT',{...prefs,publisher:'school',category:'exam',schoolId:'UIT'});
      await fetch(url,{method:'POST'});assert.equal((await request('/news-subscription')).data.subscription.enabled,true);
      assert.equal((await fetch(`${base}/api/news/unsubscribe?token=${token}x`,{method:'POST'})).status,400);
      assert.equal((await request('/internal/news-digests','POST',{afterUserId:0,expectedUpdatedAt:news.updatedAt},'')).status,401);
      const previousUser=process.env.NEWS_GMAIL_USER,previousPassword=process.env.NEWS_GMAIL_APP_PASSWORD;
      try{
        delete process.env.NEWS_GMAIL_APP_PASSWORD;
        const headers={authorization:`Bearer ${process.env.NEWS_DIGEST_TOKEN}`};
        assert.equal((await request('/internal/news-digests','POST',{afterUserId:0,expectedUpdatedAt:news.updatedAt},'',headers)).status,503);
        process.env.NEWS_GMAIL_USER='local-test@gmail.com';process.env.NEWS_GMAIL_APP_PASSWORD='test-placeholder';
        assert.equal((await request('/internal/news-digests','POST',{afterUserId:0,expectedUpdatedAt:'outdated-version'},'',headers)).status,409);
      }finally{if(previousUser===undefined)delete process.env.NEWS_GMAIL_USER;else process.env.NEWS_GMAIL_USER=previousUser;if(previousPassword===undefined)delete process.env.NEWS_GMAIL_APP_PASSWORD;else process.env.NEWS_GMAIL_APP_PASSWORD=previousPassword;}
    });
  }finally{
    await query('DELETE FROM users WHERE email IN (?,?)',emails);
    await new Promise(resolve=>server.close(resolve));await pool.end();
    if(oldToken===undefined)delete process.env.NEWS_DIGEST_TOKEN;else process.env.NEWS_DIGEST_TOKEN=oldToken;
  }
});
