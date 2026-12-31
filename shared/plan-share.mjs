function toBase64Url(str){
  const bytes=new TextEncoder().encode(str);
  let binary='';
  for(const b of bytes)binary+=String.fromCharCode(b);
  const base64=typeof btoa==='function'?btoa(binary):Buffer.from(bytes).toString('base64');
  return base64.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}

function fromBase64Url(token){
  if(typeof token!=='string'||!token||token.length>6000)return null;
  const padded=token.replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((token.length+3)%4);
  const binary=typeof atob==='function'?atob(padded):Buffer.from(padded,'base64').toString('binary');
  const bytes=Uint8Array.from(binary,ch=>ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function encodeSharedPlan({ownerName='',wishes=[]}){
  const compact={
    v:1,
    n:String(ownerName||'').trim().slice(0,50),
    w:wishes.slice(0,30).map(item=>({
      i:String(item.majorId||'').slice(0,80),
      t:String(item.note||'').trim().slice(0,120),
    })).filter(item=>item.i),
  };
  return toBase64Url(JSON.stringify(compact));
}

export function decodeSharedPlan(token){
  try{
    const json=fromBase64Url(token);
    if(!json)return null;
    const data=JSON.parse(json);
    if(!data||data.v!==1||!Array.isArray(data.w))return null;
    const wishes=data.w
      .filter(item=>item&&typeof item.i==='string'&&item.i.trim())
      .slice(0,30)
      .map(item=>({majorId:item.i.trim(),note:typeof item.t==='string'?item.t.trim().slice(0,120):''}));
    if(!wishes.length)return null;
    return {ownerName:typeof data.n==='string'?data.n.trim().slice(0,50):'',wishes};
  }catch{
    return null;
  }
}

export function encodeSharedCompare(ids=[]){
  return ids.slice(0,3).map(id=>String(id||'').trim()).filter(Boolean).join(',');
}

export function decodeSharedCompare(raw){
  if(typeof raw!=='string'||!raw.trim())return [];
  return [...new Set(raw.split(',').map(id=>id.trim()).filter(Boolean))].slice(0,3);
}
