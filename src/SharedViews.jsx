import React,{useState} from 'react';
import {ArrowRight,Check,Copy,Printer,Sparkles} from 'lucide-react';
import {useApp} from './context';
import {AdmissionScores,Brand,Button,Empty,Link,PageTitle,SourceLink} from './components';
import {CompareTable,WISH_TIER_LABEL,copyText,getConciseTuitionInfo} from './Planning';
import {decodeSharedCompare,decodeSharedPlan} from '../shared/plan-share.mjs';
import {fields,groups} from '../shared/domain.mjs';
import {getTuitionPolicyInfo} from '../shared/score-percentiles.mjs';
import './planning-opt.css';

const SHORT_TO_TIER={r:'reach',m:'match',s:'safe',u:'unknown'};

function parseSharedHolland(raw){
  const code=String(raw||'').trim().toUpperCase();
  if(!/^[RIASEC]{3}$/.test(code))return null;
  const label=[...code].map(k=>groups[k]?.name).filter(Boolean).join(' · ');
  return {code,label};
}

function SharedShell({children}){
  const {user,startDemo}=useApp();
  if(user)return <>{children}</>;
  return <div className="shared-public-shell">
    <header className="shared-public-header no-print">
      <Brand/>
      <div className="button-row">
        <Button onClick={()=>startDemo()}><Sparkles size={15}/> Xem thử UniGate</Button>
        <Link to="" className="button primary">Đăng nhập <ArrowRight size={15}/></Link>
      </div>
    </header>
    <main className="shared-public-main">{children}</main>
  </div>;
}

export function SharedPlanView({params}){
  const {catalog,notify}=useApp();
  const [copied,setCopied]=useState(false);

  const decoded=decodeSharedPlan(params.get('d')||'');
  const holland=parseSharedHolland(params.get('h'));
  const scoreSummary=String(params.get('s')||'').trim().slice(0,100);
  const rawTiers=String(params.get('t')||'').split(',').map(c=>SHORT_TO_TIER[c.trim()]||'unknown');

  const rows=decoded
    ?decoded.wishes.map((w,idx)=>{
      const major=catalog.majors.find(m=>m.id===w.majorId);
      if(!major)return null;
      const uni=catalog.universities.find(u=>u.id===major.universityId)||null;
      const policy=getTuitionPolicyInfo(major,uni);
      const tuitionInfo=getConciseTuitionInfo(major,uni,policy);
      const tier=rawTiers[idx]||'unknown';
      return {rank:idx+1,note:w.note,major,uni,policy,tuitionInfo,tier};
    }).filter(Boolean)
    :[];

  const reach=rows.filter(r=>r.tier==='reach').length;
  const match=rows.filter(r=>r.tier==='match').length;
  const safe=rows.filter(r=>r.tier==='safe').length;
  const unknown=rows.length-reach-match-safe;
  const hasTiers=reach+match+safe>0;
  const showMetaCard=Boolean(holland||scoreSummary||hasTiers);

  async function copySummary(){
    const lines=[decoded?.ownerName?`KẾ HOẠCH NGUYỆN VỌNG — ${decoded.ownerName}`:'KẾ HOẠCH NGUYỆN VỌNG · UNIGATE'];
    const meta=[];
    if(holland)meta.push(`Holland: ${holland.code}`);
    if(scoreSummary)meta.push(`Điểm: ${scoreSummary}`);
    if(meta.length)lines.push(meta.join(' | '));
    lines.push('');
    rows.forEach(r=>{
      const tierTag=r.tier!=='unknown'?` [${WISH_TIER_LABEL[r.tier]}]`:'';
      lines.push(`NV${r.rank}${tierTag}: ${r.major.name} — ${r.major.universityId} (${r.uni?.name||''}) · HP: ${r.tuitionInfo.label}`);
      if(r.note)lines.push(`  Ghi chú: ${r.note}`);
    });
    const text=lines.join('\n');
    try{
      await copyText(text);
      setCopied(true);
      setTimeout(()=>setCopied(false),2200);
      notify?.('Đã sao chép danh sách nguyện vọng.');
    }catch{
      window.prompt('Sao chép danh sách nguyện vọng:',text);
    }
  }

  return <SharedShell>
    <div className="print-only-header">
      <h1>{decoded?.ownerName?`Kế hoạch nguyện vọng của ${decoded.ownerName}`:'Kế hoạch nguyện vọng đại học · UniGate'}</h1>
      <p>
        {holland?`Holland: ${holland.code} (${holland.label})`:''}
        {holland&&scoreSummary?' · ':''}
        {scoreSummary?`Hồ sơ điểm: ${scoreSummary}`:''}
        {(holland||scoreSummary)?' · ':''}
        Ngày in: {new Date().toLocaleDateString('vi-VN')}
      </p>
    </div>

    <PageTitle
      title={decoded?.ownerName?`Nguyện vọng của ${decoded.ownerName} (${rows.length})`:`Kế hoạch nguyện vọng (${rows.length})`}
      action={rows.length>0&&<div className="ug-wish-actions-bar no-print">
        <Button className={`ug-copy-btn ${copied?'copied':''}`} onClick={copySummary}>
          {copied?<><Check size={15}/> Đã sao chép</>:<><Copy size={15}/> Copy văn bản</>}
        </Button>
        <Button className="primary" onClick={()=>window.print()}><Printer size={15}/> In / Lưu PDF</Button>
      </div>}
    >
      Liên kết chia sẻ chỉ xem từ UniGate (không cần đăng nhập).
    </PageTitle>

    {rows.length?<>
      {showMetaCard&&(
        <section className="shared-hero-meta" aria-label="Tóm tắt hồ sơ học sinh">
          {(holland||scoreSummary)&&(
            <div className="shared-profile-grid">
              {holland&&(
                <div className="shared-profile-item">
                  <span className="shared-holland-badge">{holland.code}</span>
                  <div>
                    <span className="shared-profile-label">Mã Holland</span>
                    <span className="shared-profile-value">{holland.label}</span>
                  </div>
                </div>
              )}
              {scoreSummary&&(
                <div className="shared-profile-item">
                  <div>
                    <span className="shared-profile-label">Hồ sơ điểm tham khảo</span>
                    <span className="shared-profile-value">{scoreSummary}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {hasTiers&&(
            <>
              <div className="ug-portfolio-counts">
                <span className="tier-reach"><b>{reach}</b> Vươn tới</span>
                <span className="tier-match"><b>{match}</b> Vừa sức</span>
                <span className="tier-safe"><b>{safe}</b> An toàn</span>
                {unknown>0&&<span className="tier-unknown"><b>{unknown}</b> Chưa đối chiếu</span>}
              </div>
              <div className="ug-portfolio-track" aria-hidden="true">
                {reach>0&&<span className="seg-reach" style={{flex:reach}}/>}
                {match>0&&<span className="seg-match" style={{flex:match}}/>}
                {safe>0&&<span className="seg-safe" style={{flex:safe}}/>}
                {unknown>0&&<span className="seg-unknown" style={{flex:unknown}}/>}
              </div>
            </>
          )}
        </section>
      )}

      <section className="shared-nv-list" aria-label="Danh sách nguyện vọng theo thứ tự">
        {rows.map(({rank,note,major,uni,policy,tuitionInfo,tier})=>(
          <article className="shared-nv-card" key={`${major.id}-${rank}`}>
            <span className="ug-wish-nv">NV{rank}</span>

            <div className="shared-nv-body">
              <div className="shared-nv-title-line">
                {tier!=='unknown'&&<span className={`ss-tier-badge tier-${tier}`}>{WISH_TIER_LABEL[tier]}</span>}
                <h3>{major.name}</h3>
                {policy.tuitionSupport&&(
                  <span className={`ug-tag-policy policy-${policy.tuitionSupport.id}`} title={policy.tuitionSupport.detail}>
                    {policy.tuitionSupport.shortLabel}
                  </span>
                )}
                {policy.isStem&&(
                  <span className="ug-tag-stem" title="Nhóm ngành STEM · Ưu đãi vay vốn theo QĐ 29/2025/QĐ-TTg">STEM</span>
                )}
              </div>

              <div className="shared-nv-sub">
                <strong>{major.universityId}</strong>
                <span>·</span>
                <span>{uni?.name}</span>
                {major.code&&<><span>·</span><span>Mã {major.code}</span></>}
                <span>·</span>
                <span>{fields[major.field]?.name||major.field}</span>
              </div>

              <div className="shared-nv-sub">
                <span>Học phí:</span>
                <span className={`ug-cost-chip ${tuitionInfo.isFree?'is-free':tuitionInfo.isReference?'is-ref':''}`} title={tuitionInfo.title}>
                  {tuitionInfo.label}
                </span>
              </div>

              {note&&<p className="shared-nv-note">“{note}”</p>}
            </div>

            <div className="shared-nv-side">
              <AdmissionScores major={major} compact/>
              {major.source&&<SourceLink source={major.source}/>}
            </div>
          </article>
        ))}
      </section>

      <p className="shared-footnote">
        Danh sách tham khảo lập trên UniGate theo thứ tự ưu tiên NV1 → NV{rows.length} (không thay thế thao tác đăng ký trên Cổng tuyển sinh Bộ GD&ĐT).
      </p>
    </>:<Empty title="Liên kết chia sẻ không hợp lệ hoặc đã trống" action={<Link to="" className="button primary">Về trang chủ UniGate</Link>}>Kiểm tra lại toàn bộ đường dẫn bạn đã nhận.</Empty>}
  </SharedShell>;
}

export function SharedCompareView({params}){
  const {catalog}=useApp();
  const ids=decodeSharedCompare(params.get('ids')||'');
  const selected=ids.map(id=>catalog.majors.find(m=>m.id===id)).filter(Boolean);

  return <SharedShell>
    <PageTitle
      title={`So sánh ${selected.length} lựa chọn`}
      action={selected.length>0&&<Button className="no-print" onClick={()=>window.print()}><Printer size={15}/> In bảng</Button>}
    >
      Bảng so sánh chia sẻ chỉ xem từ UniGate · Chỉ đối chiếu trực tiếp điểm chuẩn khi cùng phương thức và thang điểm.
    </PageTitle>
    {selected.length
      ?<CompareTable selected={selected} catalog={catalog}/>
      :<Empty title="Không tìm thấy chương trình trong liên kết so sánh" action={<Link to="" className="button primary">Về trang chủ UniGate</Link>}>Kiểm tra lại đường dẫn hoặc mở UniGate để chọn ngành cần so sánh.</Empty>}
  </SharedShell>;
}
