import {readFile,appendFile} from 'node:fs/promises';

// Credentials for MySQL and Gmail stay on Vercel; GitHub only holds this dispatch token.
const token=process.env.NEWS_DIGEST_TOKEN;
if(!token){console.log('Email dispatch not activated: NEWS_DIGEST_TOKEN is not configured.');process.exit(0);}
if(token.length<32)throw new Error('NEWS_DIGEST_TOKEN must contain at least 32 characters.');
const news=JSON.parse(await readFile(new URL('../data/admission-news.json',import.meta.url),'utf8'));
const totals={processed:0,sent:0,failed:0,busy:0,noNew:0};
let afterUserId=0,complete=false;
const startedAt=Date.now();
for(let page=0;page<500;page++){
  if(Date.now()-startedAt>20*60*1000)throw new Error('Email dispatch time budget exhausted; remaining subscriptions are preserved.');
  const response=await fetch('https://unigate-web.vercel.app/api/internal/news-digests',{method:'POST',signal:AbortSignal.timeout(45000),headers:{authorization:`Bearer ${token}`,'content-type':'application/json'},body:JSON.stringify({afterUserId,expectedUpdatedAt:news.updatedAt})});
  if(!response.ok){await response.body?.cancel();throw new Error(`Email dispatch HTTP ${response.status}; inspect Vercel email configuration and deployed news version.`);}
  const result=await response.json();
  for(const key of Object.keys(totals)){if(!Number.isInteger(result[key])||result[key]<0)throw new Error('Invalid dispatch result');totals[key]+=result[key];}
  if(result.nextAfterUserId==null){complete=true;break;}
  if(!Number.isSafeInteger(result.nextAfterUserId)||result.nextAfterUserId<=afterUserId)throw new Error('Invalid dispatch cursor');
  afterUserId=result.nextAfterUserId;
}
if(!complete)throw new Error('Email dispatch page budget exhausted; remaining subscriptions can be retried.');
console.log(JSON.stringify(totals));
if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,`\n## Subscription emails\nProcessed: ${totals.processed} · Sent: ${totals.sent} · Failed: ${totals.failed} · No new matching articles: ${totals.noNew} · Busy: ${totals.busy}\n`);
if(totals.failed)throw new Error('Some subscription emails failed; existing subscriptions and pending articles were preserved.');
