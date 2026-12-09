import test from 'node:test';
import assert from 'node:assert/strict';
import {ministryReaderListing,ministryReaderArticle,fetchMinistryMarkdown} from '../scripts/ministry-reader.mjs';
import {extractArticle,validateNews} from '../scripts/news-core.mjs';

const listing='https://moet.gov.vn/chuyen-de-giao-duc-va-dao-tao/giao-duc-dai-hoc';
const url='https://moet.gov.vn/tin-tuc/tin-tong-hop2/chinh-sach-hoc-bong-2026.html';
const title='Thông báo chính sách học bổng tuyển sinh năm 2026';
const wrap=(source,body)=>`Title: Ministry\n\nURL Source: ${source}\n\nMarkdown Content:\n${body}`;
const source={id:'MOET',name:'Bộ GD&ĐT',kind:'ministry',hosts:['moet.gov.vn'],entries:[listing]};
const now=new Date('2026-12-01T00:00:00Z');
const dated=()=>ministryReaderListing(wrap(listing,`[${title}](${url}?categoryId=15165245 "${title}")\n\n22/09/2026`),listing,{now}).entries[0];
const article=()=>wrap(url,`# ${title}\n\n**Bộ Giáo dục và Đào tạo thông báo chính sách học bổng dành cho thí sinh tuyển sinh đại học năm 2026, với điều kiện và hướng dẫn chi tiết trong văn bản đính kèm.**\n\nNội dung hướng dẫn được áp dụng theo quy định trong thông báo chính thức của Bộ.\n\n---\n\n9999 lượt xem\n\n### Tin cùng chuyên mục\n\n01/12/2026`);

test('reader dates are bound to the exact titled link and canonical official URL',()=>{
  assert.deepEqual(dated(),{url,title,date:'2026-09-22',listingUrl:listing});
  assert.throws(()=>ministryReaderListing(wrap(listing,`[${title}](${url})\nNội dung nhắc đến ngày\n22/09/2026`),listing,{now}),/No dated/);
  assert.throws(()=>ministryReaderListing(wrap(listing,`[${title}](${url})\n31/02/2026`),listing,{now}),/No dated/);
  assert.throws(()=>ministryReaderListing(wrap(listing,`[${title}](${url})\n22/09/2027`),listing,{now}),/No dated/);
});

test('reader rejects mismatched source hosts, missing identity and conflicting dates',()=>{
  assert.throws(()=>ministryReaderListing(wrap('https://example.com/',`[${title}](${url})\n22/09/2026`),listing,{now}),/mismatch/);
  assert.throws(()=>ministryReaderListing('An error page without source identity',listing,{now}),/mismatch/);
  assert.throws(()=>ministryReaderListing(wrap(listing,`[${title}](${url})\n22/09/2026\n[${title}](${url})\n23/09/2026`),listing,{now}),/Conflicting/);
  assert.throws(()=>ministryReaderListing(wrap(listing,`[${title}](https://example.com/news.html)\n22/09/2026`),listing,{now}),/No dated/);
});

test('article uses listing publication evidence and excludes related dates and view counters',()=>{
  const page=ministryReaderArticle(article(),url,dated());
  const parsed=extractArticle(page.html,page.url,source,{year:2026,now});
  assert.equal(parsed.article.date,'2026-09-22');
  assert.equal(parsed.article.url,url);
  assert.equal(parsed.article.summaryKind,'source-excerpt');
  assert.equal(page.retrievedVia,'markdown.new');
  assert.ok(!page.html.includes('9999'));
  assert.ok(!page.html.includes('01/12/2026'));
  assert.throws(()=>ministryReaderArticle(article(),url,null),/Missing dated/);
  assert.throws(()=>ministryReaderArticle(article().replace(`# ${title}`,'# Một bài viết khác hoàn toàn'),url,dated()),/title mismatch/);
  const withEvidence={...parsed.article,retrievedVia:page.retrievedVia,publicationEvidence:page.publicationEvidence};
  const document={schemaVersion:1,admissionYear:2026,updatedAt:now.toISOString(),articles:[withEvidence]};
  validateNews(document,[source]);
  withEvidence.publicationEvidence.date='2026-09-23';
  assert.throws(()=>validateNews(document,[source]),/reader evidence/);
});

test('converted source markup is escaped rather than executed',()=>{
  const page=ministryReaderArticle(article().replace('Nội dung hướng dẫn','<script>alert(1)</script> Nội dung hướng dẫn'),url,dated());
  assert.ok(!page.html.includes('<script>'));
  assert.ok(page.html.includes('&lt;script&gt;'));
});

test('reader transport preserves TLS defaults and rejects errors, redirects, untrusted URLs and oversized responses',async()=>{
  let calls=0;
  const text=wrap(listing,`[${title}](${url})\n22/09/2026`);
  assert.equal(await fetchMinistryMarkdown(listing,{fetchPage:async(input,options)=>{calls++;assert.equal(input,`https://markdown.new/${listing}`);assert.equal(options.redirect,'error');return new Response(text,{headers:{'content-type':'text/markdown'}});}}),text);
  await assert.rejects(fetchMinistryMarkdown('https://example.com/',{fetchPage:()=>{calls++;}}),/Unsupported/);
  assert.equal(calls,1);
  await assert.rejects(fetchMinistryMarkdown(listing,{fetchPage:async()=>new Response('Rate limit',{status:429})}),/HTTP 429/);
  await assert.rejects(fetchMinistryMarkdown(listing,{fetchPage:async()=>new Response('<html>Error</html>',{headers:{'content-type':'text/html'}})}),/did not return/);
  await assert.rejects(fetchMinistryMarkdown(listing,{fetchPage:async()=>new Response('x'.repeat(2*1024*1024+1),{headers:{'content-type':'text/markdown'}})}),/too large/);
});
