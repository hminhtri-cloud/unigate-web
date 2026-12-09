import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {matchesNewsSubscription,pendingSubscriptionNews} from '../shared/news-subscriptions.mjs';
import {digestId,renderNewsDigest,unsubscribeToken,parseUnsubscribeToken,validDigestAuthorization,sendNewsEmail} from '../server/news-email.mjs';

const ministry={id:'m',sourceId:'MOET',category:'scholarship',date:'2026-12-01',title:'Thông báo học bổng năm 2026',summary:'Hướng dẫn chính thức',url:'https://moet.gov.vn/tin-tuc/example.html'};
const school={...ministry,id:'s',sourceId:'UIT',category:'exam'};
test('subscription matches use AND across source/topic/school and exclude already known article IDs',()=>{
  const base={enabled:true,publisher:'all',category:'all',schoolId:null};
  assert.equal(matchesNewsSubscription(ministry,base),true);
  assert.equal(matchesNewsSubscription(ministry,{...base,publisher:'school'}),false);
  assert.equal(matchesNewsSubscription(school,{...base,publisher:'school',category:'exam',schoolId:'UIT'}),true);
  assert.equal(matchesNewsSubscription(school,{...base,publisher:'school',category:'scholarship'}),false);
  assert.equal(matchesNewsSubscription(school,{...base,publisher:'school',schoolId:'CTU'}),false);
  assert.equal(matchesNewsSubscription(ministry,{...base,enabled:false}),false);
  assert.deepEqual(pendingSubscriptionNews([school,ministry],base,['m']).map(a=>a.id),['s']);
});
test('email escapes source text and includes original links and unsubscribe',()=>{
  const message=renderNewsDigest({name:'<img src=x onerror=alert(1)>',articles:[{...ministry,title:'<script>Thông báo</script>'}],unsubscribeUrl:'https://unigate-web.vercel.app/api/news/unsubscribe?token=abc'});
  assert.ok(!message.html.includes('<script>'));
  assert.ok(!message.html.includes('<img'));
  assert.ok(message.html.includes('&lt;script&gt;'));
  assert.ok(message.text.includes(ministry.url));
  assert.ok(message.text.includes('unsubscribe?token=abc'));
});
test('unsubscribe signatures bind user and preference revision; dispatch needs its exact server secret',()=>{
  const previous=process.env.NEWS_DIGEST_TOKEN;process.env.NEWS_DIGEST_TOKEN='test-only-secret-'.repeat(4);
  try{
    const revision=randomUUID(),token=unsubscribeToken(12,revision);
    assert.deepEqual(parseUnsubscribeToken(token),{userId:12,revision});
    assert.equal(parseUnsubscribeToken(`${token}x`),null);
    assert.equal(parseUnsubscribeToken('invalid'),null);
    assert.equal(validDigestAuthorization(`Bearer ${process.env.NEWS_DIGEST_TOKEN}`),true);
    assert.equal(validDigestAuthorization('Bearer incorrect'),false);
    assert.equal(digestId(1,revision,['b','a']),digestId(1,revision,['a','b']));
    assert.notEqual(digestId(1,revision,['a']),digestId(2,revision,['a']));
  }finally{if(previous===undefined)delete process.env.NEWS_DIGEST_TOKEN;else process.env.NEWS_DIGEST_TOKEN=previous;}
});
test('Gmail SMTP uses TLS, a stable message ID and one recipient; rejection/auth failures are not successful sends',async()=>{
  const keys=['NEWS_DIGEST_TOKEN','NEWS_GMAIL_USER','NEWS_GMAIL_APP_PASSWORD'],old=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
  Object.assign(process.env,{NEWS_DIGEST_TOKEN:'test-only-'.repeat(5),NEWS_GMAIL_USER:'test.sender@gmail.com',NEWS_GMAIL_APP_PASSWORD:'test app password'});
  try{
    const message={id:'a'.repeat(64),email:'student@example.test',subject:'Tin mới',text:'Text',html:'<p>Text</p>'};
    let closed=false;
    assert.equal(await sendNewsEmail(message,{createTransport:options=>{assert.equal(options.host,'smtp.gmail.com');assert.equal(options.port,465);assert.equal(options.secure,true);assert.equal(options.auth.pass,'testapppassword');return {sendMail:async body=>{assert.deepEqual(body.to,[message.email]);assert.equal(body.messageId,`<${message.id}@unigate-web.vercel.app>`);return {messageId:body.messageId,accepted:[message.email]};},close:()=>{closed=true;}};}}),`<${message.id}@unigate-web.vercel.app>`);
    assert.equal(closed,true);
    await assert.rejects(sendNewsEmail(message,{createTransport:()=>({sendMail:async()=>({accepted:[]})})}),/email_recipient_rejected/);
    await assert.rejects(sendNewsEmail(message,{createTransport:()=>({sendMail:async()=>{throw Object.assign(new Error('private SMTP detail'),{code:'EAUTH'});}})}),/^Error: email_authentication_failed$/);
    await assert.rejects(sendNewsEmail(message,{createTransport:()=>({sendMail:async()=>{throw Object.assign(new Error('private SMTP response'),{code:'EMESSAGE',responseCode:550});}})}),error=>error.message==='email_smtp_rejected_550'&&error.smtpCode==='EMESSAGE'&&error.smtpResponseCode===550&&!error.message.includes('private'));
    await assert.rejects(sendNewsEmail(message,{createTransport:()=>({sendMail:async()=>{throw new Error('network');}})}),/delivery_uncertain/);
  }finally{for(const key of keys){if(old[key]===undefined)delete process.env[key];else process.env[key]=old[key];}}
});
