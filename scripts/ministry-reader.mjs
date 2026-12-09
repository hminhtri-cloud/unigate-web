import {canonicalUrl,fold,parseDate} from './news-core.mjs';
import {isMinistryUrl} from '../server/news-source.mjs';

const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const plain=value=>value.replace(/!\[[^\]]*\]\([^\n]*?\)/g,'').replace(/\[([^\]]+)\]\([^\n]*?\)/g,'$1').replace(/\\([\p{P}\p{S}])/gu,'$1').replace(/[*_`]/g,'').replace(/\s+/g,' ').trim();

function envelope(text,input){
  const url=canonicalUrl(input);
  if(!isMinistryUrl(url))throw new Error('Unsupported Ministry reader URL');
  const declared=text.match(/^URL Source:\s*(\S+)\s*$/m)?.[1];
  if(!declared||!isMinistryUrl(canonicalUrl(declared))||canonicalUrl(declared)!==url)throw new Error('Reader source URL mismatch');
  const marker=text.indexOf('Markdown Content:\n');
  if(marker<0)throw new Error('Missing reader content');
  return {url,content:text.slice(marker+'Markdown Content:\n'.length)};
}

// Only a standalone date immediately after a titled article link is evidence.
// Body dates, URL dates, related links and the footer can never supply it.
export function ministryReaderListing(text,input,{now=new Date()}={}){
  const {url,content}=envelope(text,input),lines=content.split('\n'),entries=new Map();
  for(let i=0;i<lines.length;i++){
    const match=lines[i].trim().match(/^\[([^\]\n]+)\]\((\S+?)(?:\s+"[^"\n]*")?\)\s*$/);
    if(!match||plain(match[1]).length<15)continue;
    let articleUrl;
    try{articleUrl=canonicalUrl(match[2],url);}catch{continue;}
    if(!isMinistryUrl(articleUrl)||!new URL(articleUrl).pathname.endsWith('.html'))continue;
    let next=i+1;while(next<lines.length&&!lines[next].trim())next++;
    const value=lines[next]?.trim();
    if(!/^\d{1,2}\/\d{1,2}\/20\d{2}$/.test(value||''))continue;
    const date=parseDate(value,now);if(!date)continue;
    const evidence={url:articleUrl,title:plain(match[1]),date,listingUrl:url};
    const previous=entries.get(articleUrl);
    if(previous&&(previous.date!==date||fold(previous.title)!==fold(evidence.title)))throw new Error('Conflicting Ministry listing evidence');
    entries.set(articleUrl,evidence);
  }
  if(!entries.size)throw new Error('No dated Ministry articles in reader listing');
  return {url,entries:[...entries.values()],html:[...entries.values()].map(item=>`<a href="${escape(item.url)}">${escape(item.title)}</a>`).join('\n')};
}

export function ministryReaderArticle(text,input,evidence){
  const {url,content}=envelope(text,input);
  if(!evidence||evidence.url!==url||!isMinistryUrl(evidence.listingUrl)||!parseDate(evidence.date))throw new Error('Missing dated Ministry listing evidence');
  const heading=content.match(/^#\s+(.+)$/m);
  if(!heading||fold(plain(heading[1]))!==fold(evidence.title))throw new Error('Ministry article/listing title mismatch');
  const body=content.slice(heading.index+heading[0].length).split(/\n\s*---\s*\n|\n#{1,6}\s+Tin (?:cùng|liên quan)|\nBản quyền thuộc/i)[0];
  const paragraphs=body.split(/\n\s*\n/).map(plain).filter(Boolean);
  if(paragraphs.join(' ').length<100)throw new Error('Missing Ministry article text');
  // Escaped semantic markup adapts the same extraction rules; source text is
  // never interpreted as HTML. The date is explicit listing evidence, not guessed.
  const html=`<link rel="canonical" href="${escape(url)}"><article><h1>${escape(evidence.title)}</h1><time datetime="${escape(evidence.date)}"></time><div class="article-content">${paragraphs.map(p=>`<p>${escape(p)}</p>`).join('')}</div></article>`;
  return {url,html,publicationEvidence:{url:evidence.listingUrl,articleUrl:url,title:evidence.title,date:evidence.date},retrievedVia:'markdown.new'};
}

export async function fetchMinistryMarkdown(input,{fetchPage=fetch}={}){
  const url=canonicalUrl(input);
  if(!isMinistryUrl(url))throw new Error('Unsupported Ministry reader URL');
  const response=await fetchPage(`https://markdown.new/${url}`,{redirect:'error',signal:AbortSignal.timeout(35000),headers:{accept:'text/markdown'}});
  if(!response.ok){await response.body?.cancel();throw new Error(`Public reader HTTP ${response.status}`);}
  if(!/text\/markdown|text\/plain/i.test(response.headers.get('content-type')||'')){await response.body?.cancel();throw new Error('Public reader did not return Markdown');}
  const decoder=new TextDecoder();let size=0,text='';
  try{for await(const chunk of response.body){size+=chunk.length;if(size>2*1024*1024)throw new Error('Public reader content too large');text+=decoder.decode(chunk,{stream:true});}}finally{await response.body?.cancel().catch(()=>{});}
  text+=decoder.decode();
  envelope(text,url);
  return text;
}
