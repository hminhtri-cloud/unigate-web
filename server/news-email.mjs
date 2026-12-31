import {createHmac,createHash,timingSafeEqual} from 'node:crypto';
import nodemailer from 'nodemailer';
import {newsTopics} from '../shared/news-subscriptions.mjs';

export const emailConfigured=()=>Boolean(/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(process.env.NEWS_GMAIL_USER||'')&&process.env.NEWS_GMAIL_APP_PASSWORD?.replace(/\s/g,'')&&process.env.NEWS_DIGEST_TOKEN?.length>=32);
export const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export const digestId=(userId,revision,ids)=>createHash('sha256').update(JSON.stringify([userId,revision,[...ids].sort()])).digest('hex');
export function validDigestAuthorization(header){
  const expected=process.env.NEWS_DIGEST_TOKEN;
  if(!expected||expected.length<32||typeof header!=='string')return false;
  const actual=Buffer.from(header),target=Buffer.from(`Bearer ${expected}`);
  return actual.length===target.length&&timingSafeEqual(actual,target);
}
export function unsubscribeToken(userId,revision){
  const secret=process.env.NEWS_DIGEST_TOKEN;
  if(!secret||secret.length<32)throw new Error('Email chưa được cấu hình.');
  const payload=Buffer.from(JSON.stringify([userId,revision])).toString('base64url');
  return `${payload}.${createHmac('sha256',secret).update(payload).digest('base64url')}`;
}
export function parseUnsubscribeToken(token){
  if(typeof token!=='string'||token.length>300||!process.env.NEWS_DIGEST_TOKEN)return null;
  const parts=token.split('.');if(parts.length!==2)return null;
  const signature=createHmac('sha256',process.env.NEWS_DIGEST_TOKEN).update(parts[0]).digest('base64url');
  const actual=Buffer.from(parts[1]),expected=Buffer.from(signature);
  if(actual.length!==expected.length||!timingSafeEqual(actual,expected))return null;
  try{const [userId,revision]=JSON.parse(Buffer.from(parts[0],'base64url'));return Number.isSafeInteger(userId)&&userId>0&&/^[\da-f-]{36}$/.test(revision)?{userId,revision}:null;}catch{return null;}
}
export function renderNewsDigest({name,articles,unsubscribeUrl}){
  const home='https://unigate-web.vercel.app/#/news';
  const lines=articles.map(a=>`${a.title}\n${a.sourceName||'Bộ GD&ĐT'} · ${newsTopics[a.category]} · ${a.date}\n${a.url}`);
  const text=`Chào ${name},\n\nCó ${articles.length} tin tuyển sinh mới phù hợp với đăng ký của bạn.\n\n${lines.join('\n\n')}\n\nXem và đổi lựa chọn nhận tin: ${home}\nHủy nhận email: ${unsubscribeUrl}\n\nUniGate — Mở lối tương lai`;
  const html=`<!doctype html><html lang="vi"><meta charset="utf-8"><body style="font-family:Arial,sans-serif;line-height:1.6;color:#25394b;max-width:640px;margin:auto;padding:24px"><h1>UniGate · Tin tuyển sinh</h1><p>Chào ${escapeHtml(name)},</p><p>Có <strong>${articles.length} tin mới</strong> phù hợp với nguồn và chủ đề bạn đã đăng ký.</p>${articles.map(a=>`<article style="border-bottom:1px solid #dce6ed;padding:16px 0"><h2 style="font-size:18px"><a href="${escapeHtml(a.url)}">${escapeHtml(a.title)}</a></h2><p>${escapeHtml(a.sourceName||'Bộ GD&ĐT')} · ${escapeHtml(newsTopics[a.category])} · ${escapeHtml(a.date)}</p><p>${escapeHtml(a.summary||'Mở bài gốc để xem nội dung đầy đủ.')}</p><a href="${escapeHtml(a.url)}">Đọc bài gốc</a></article>`).join('')}<p><a href="${home}">Xem tin và thay đổi đăng ký</a></p><p style="font-size:12px">Bạn nhận email vì đã đăng ký tại UniGate. <a href="${escapeHtml(unsubscribeUrl)}">Hủy nhận email</a>.</p></body></html>`;
  return {subject:`UniGate · ${articles.length} tin tuyển sinh mới dành cho bạn`,text,html};
}
export function renderMilestoneReminderEmail({name,milestones,unsubscribeUrl}){
  const home='https://unigate-web.vercel.app/#/';
  const first=milestones[0];
  const lead=first?.daysUntil===1?'Ngày mai':`Còn ${first?.daysUntil??''} ngày`;
  const lines=milestones.map(m=>`- ${m.title} (${m.date}) — ${m.daysUntil===1?'diễn ra ngày mai':`còn ${m.daysUntil} ngày`}${m.note?`\n  ${m.note}`:''}`);
  const text=`Chào ${name},\n\nNhắc lịch tuyển sinh từ UniGate:\n\n${lines.join('\n\n')}\n\nXem đồng hồ đếm ngược và kế hoạch của bạn: ${home}\nHủy nhận email: ${unsubscribeUrl}\n\nUniGate — Mở lối tương lai`;
  const html=`<!doctype html><html lang="vi"><meta charset="utf-8"><body style="font-family:Arial,sans-serif;line-height:1.6;color:#25394b;max-width:640px;margin:auto;padding:24px"><h1>UniGate · Nhắc mốc tuyển sinh</h1><p>Chào ${escapeHtml(name)},</p><p>Sắp đến mốc quan trọng trong mùa tuyển sinh:</p>${milestones.map(m=>`<article style="border-bottom:1px solid #dce6ed;padding:14px 0"><h2 style="font-size:17px;margin:0 0 6px">${escapeHtml(m.title)}</h2><p style="margin:0 0 6px"><strong>${escapeHtml(m.date)}</strong> · ${m.daysUntil===1?'Diễn ra ngày mai':`Còn ${m.daysUntil} ngày`}</p>${m.note?`<p style="margin:0;color:#5a7284">${escapeHtml(m.note)}</p>`:''}</article>`).join('')}<p><a href="${home}">Mở UniGate để kiểm tra kế hoạch</a></p><p style="font-size:12px">Bạn nhận email vì đã đăng ký nhắc tin tại UniGate. <a href="${escapeHtml(unsubscribeUrl)}">Hủy nhận email</a>.</p></body></html>`;
  return {subject:`UniGate · ${lead}: ${first?.title||'Mốc tuyển sinh sắp tới'}`,text,html};
}
export async function sendNewsEmail(message,{createTransport=nodemailer.createTransport}={}){
  if(!emailConfigured())throw new Error('email_not_configured');
  const user=process.env.NEWS_GMAIL_USER;
  const transport=createTransport({host:'smtp.gmail.com',port:465,secure:true,auth:{user,pass:process.env.NEWS_GMAIL_APP_PASSWORD.replace(/\s/g,'')},connectionTimeout:8000,greetingTimeout:8000,socketTimeout:10000,dnsTimeout:5000});
  try{
    const info=await transport.sendMail({from:{name:'UniGate',address:user},to:[message.email],messageId:`<${message.id}@unigate-web.vercel.app>`,subject:message.subject,html:message.html,text:message.text});
    if(!info.accepted?.some(address=>String(address).toLowerCase()===message.email.toLowerCase()))throw new Error('email_recipient_rejected');
    return info.messageId;
  }catch(error){
    const responseCode=Number.isInteger(error.responseCode)?error.responseCode:undefined;
    const reason=error.code==='EAUTH'?'email_authentication_failed':error.code==='EENVELOPE'||error.message==='email_recipient_rejected'?'email_recipient_rejected':responseCode>=400?`email_smtp_rejected_${responseCode}`:'email_delivery_uncertain';
    // Keep only protocol codes for diagnostics, never the SMTP response text,
    // credentials, envelope addresses or message content.
    throw Object.assign(new Error(reason),{smtpCode:/^E[A-Z_]+$/.test(error.code||'')?error.code:undefined,smtpResponseCode:responseCode});
  }finally{transport.close?.();}
}
