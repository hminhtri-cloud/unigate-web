import React,{useEffect,useMemo,useState} from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Check,
  CheckCircle2,
  Copy,
  Download,
  GitCompareArrows,
  GripVertical,
  MessageSquareText,
  Pencil,
  Plus,
  Printer,
  Save,
  Search,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from './context';
import { api,downloadJson,money,normalize } from './api';
import { AdmissionScores,Button,Empty,Link,MajorDetail,PageTitle,SourceLink } from './components';
import { comparableAnnualTuition,fieldInterestFit,fields,interestFit,thptSortingScore } from '../shared/domain.mjs';
import { estimatedAnnualTuition } from '../shared/programme-facts.mjs';
import { SCHOOL_TUITION_RANGES } from '../shared/school-tuition-ranges.mjs';
import { compareMajorWithStudentScores } from '../shared/admission-tools.mjs';
import { encodeSharedCompare,encodeSharedPlan } from '../shared/plan-share.mjs';
import { admissionProfileReady,studentProfileSummary } from '../shared/admission-profile.mjs';
import { getTuitionPolicyInfo } from '../shared/score-percentiles.mjs';
import { buildCompositeMapForSuggestions,buildEffectiveScores } from '../shared/smart-suggestions.mjs';
import { COUNSELOR_STATUS_META } from '../shared/roles-demo.mjs';
import './planning-opt.css';

export function copyText(text){
  if(navigator.clipboard?.writeText)return navigator.clipboard.writeText(text);
  try{
    const ta=document.createElement('textarea');
    ta.value=text;
    ta.setAttribute('readonly','');
    ta.style.position='fixed';
    ta.style.opacity='0';
    document.body.appendChild(ta);
    ta.select();
    const ok=document.execCommand('copy');
    document.body.removeChild(ta);
    if(ok)return Promise.resolve();
  }catch{}
  return Promise.reject(new Error('Trình duyệt không hỗ trợ tự động sao chép.'));
}

export const WISH_TIER_LABEL={reach:'Vươn tới',match:'Vừa sức',safe:'An toàn',unknown:'Chưa đối chiếu'};
const TIER_RANK={reach:0,match:1,safe:2,unknown:3};
const TIER_SHORT={reach:'r',match:'m',safe:'s',unknown:'u'};

export function classifyWishTier(cmp){
  if(!cmp||cmp.status!=='compared')return 'unknown';
  // Không dùng điểm Học bạ (transcript) làm tiêu chí xếp tầng/xếp hạng nguyện vọng vì không tương đương thang điểm thi THPT/ĐGNL/Tổng hợp
  if(cmp.method==='transcript'||cmp.method==='transcript-average')return 'unknown';
  const diff30=cmp.diff*(30/(cmp.scale||30));
  if(diff30<-0.5)return 'reach';
  if(diff30<=0.5)return 'match';
  return 'safe';
}

function fmtMillion(vnd){
  const m=Math.round((vnd/1_000_000)*10)/10;
  return m.toLocaleString('vi-VN',{maximumFractionDigits:1});
}

export function getConciseTuitionInfo(major,university=null,policy=null){
  if(!major)return {label:'Chưa đối chiếu HP',annualVnd:null,isFree:false,isReference:true,title:'Chưa có số liệu học phí đối chiếu'};
  const resolvedPolicy=policy||getTuitionPolicyInfo(major,university);
  if(resolvedPolicy.tuitionSupport?.fullExempt){
    return {
      label:'0 đ/năm',
      annualVnd:0,
      isFree:true,
      isReference:false,
      title:resolvedPolicy.tuitionSupport.detail,
    };
  }
  const est=estimatedAnnualTuition(major);
  if(est){
    const range=est.min===est.max?`~${fmtMillion(est.min)}tr/năm`:`${fmtMillion(est.min)}–${fmtMillion(est.max)}tr/năm`;
    return {label:range,annualVnd:est.min,isFree:false,isReference:false,title:`Ước tính ${range}`};
  }
  const annual=comparableAnnualTuition(major);
  if(annual!=null&&annual>0){
    const text=`${fmtMillion(annual)}tr/năm`;
    return {label:text,annualVnd:annual,isFree:false,isReference:false,title:`${money(annual)}/năm`};
  }
  if(major?.tuition){
    const t=major.tuition;
    if(['năm','năm học'].includes(t.period)){
      const range=t.maxValue&&t.maxValue!==t.value
        ?`${t.approximate?'~':''}${fmtMillion(t.value)}–${fmtMillion(t.maxValue)}tr/năm`
        :`${t.approximate?'~':''}${fmtMillion(t.value)}tr/năm`;
      return {label:range,annualVnd:Number.isFinite(t.value)?t.value:null,isFree:false,isReference:false,title:`${money(t.value)}/${t.period}`};
    }
    return {
      label:`${t.approximate?'~':''}${money(t.value)}/${t.period}`,
      annualVnd:null,
      isFree:false,
      isReference:false,
      title:`${money(t.value)}/${t.period}`,
    };
  }
  const schoolRef=SCHOOL_TUITION_RANGES[major?.universityId];
  if(schoolRef){
    const range=schoolRef.min===schoolRef.max?`~${schoolRef.min}tr/năm`:`${schoolRef.min}–${schoolRef.max}tr/năm`;
    return {
      label:`${range} (tk trường)`,
      annualVnd:null,
      isFree:false,
      isReference:true,
      title:`Mức tham khảo chung của trường: ${schoolRef.label}`,
    };
  }
  return {label:'Chưa đối chiếu HP',annualVnd:null,isFree:false,isReference:true,title:'Chưa có số liệu học phí đối chiếu'};
}

function formatWishDiff(cmp){
  const abs=Math.abs(cmp.diff);
  if(abs<0.01)return 'Bằng chuẩn';
  const num=abs.toLocaleString('vi-VN',{maximumFractionDigits:2});
  return cmp.diff<0?`Thiếu ${num}đ`:`Dư +${num}đ`;
}

function buildCompactScoreSummary(scores,effectiveScores){
  const parts=[];
  const combos=(effectiveScores?.combinations||scores?.combinations||[]).slice(0,2);
  if(combos.length){
    parts.push(combos.map(c=>`${c.code} ${c.total.toLocaleString('vi-VN',{maximumFractionDigits:2})}`).join(' · '));
  }
  if(scores?.dgnl!=null&&scores.dgnl!==''&&Number.isFinite(Number(scores.dgnl))){
    parts.push(`ĐGNL ${Number(scores.dgnl)}/1200`);
  }
  return parts.join(' · ').slice(0,90);
}

function isPoliceOrMilitaryProgram(major,university){
  if(!major&&!university)return false;
  return (
    university?.system==='Công an & Quân đội'||
    ['ANND','TDNU'].includes(university?.id)||
    major?.field==='86'
  );
}

function auditWishOrder(evaluated,hasScores){
  const total=evaluated.length;
  const reach=evaluated.filter(x=>x.tier==='reach').length;
  const match=evaluated.filter(x=>x.tier==='match').length;
  const safe=evaluated.filter(x=>x.tier==='safe').length;
  const comparedCount=reach+match+safe;

  const warnings=[];
  const policeMilitaryMisplaced=new Set();

  // 0. Quy định bắt buộc của Bộ Công an & Bộ Quốc phòng: trường/ngành Công an, Quân đội PHẢI đặt ở Nguyện vọng 1 (NV1)
  const pmItems=evaluated
    .map((item,idx)=>({item,idx}))
    .filter(({item})=>item.isPoliceMilitary);
  const misplacedPm=pmItems.filter(({idx})=>idx>0);
  for(const {idx} of misplacedPm)policeMilitaryMisplaced.add(idx);

  if(misplacedPm.length>0){
    const first=misplacedPm[0];
    const label=`NV${first.idx+1} (${first.item.university?.id||''} – ${first.item.major?.name||''})`;
    warnings.push({
      id:'police-military-nv1',
      tone:'danger',
      text:
        pmItems.length>=2
          ? `Khối Công an / Quân đội bắt buộc đặt ở Nguyện vọng 1 (NV1) mới được xét tuyển. Bạn đang có ${pmItems.length} ngành thuộc khối này — chỉ 1 ngành đặt ở NV1 được xét, các vị trí từ NV2 trở xuống (${label}${misplacedPm.length>1?` và ${misplacedPm.length-1} NV khác`:''}) sẽ không hợp lệ.`
          : `${label} thuộc khối Công an / Quân đội — theo quy định của Bộ Công an & Bộ Quốc phòng, bắt buộc phải đặt ở Nguyện vọng 1 (NV1) mới được xét tuyển.`,
    });
  }

  if(total>=2){
    // 1. Missing safe backup
    if(hasScores&&comparedCount>0&&safe===0){
      warnings.push({
        id:'no-safe',
        tone:'warn',
        text:'Chưa có nguyện vọng An toàn — nên thêm 1–2 ngành có điểm chuẩn thấp hơn điểm của bạn để dự phòng.',
      });
    }

    // 2. Too many reach-only wishes (>60%)
    if(hasScores&&reach>0&&reach/total>0.6){
      const pct=Math.round((reach/total)*100);
      warnings.push({
        id:'too-many-reach',
        tone:'warn',
        text:`Tỷ lệ Vươn tới cao (${reach}/${total} NV · ${pct}%) — cân nhắc bổ sung NV Vừa sức và An toàn.`,
      });
    }
  }

  const allBalanced=total>=2&&hasScores&&comparedCount>0&&warnings.length===0;

  return {
    reach,
    match,
    safe,
    unknown:total-comparedCount,
    total,
    warnings,
    policeMilitaryMisplaced,
    allBalanced,
  };
}

function WishRow({wish,index,total,cmp,tier,policy,tuitionInfo,isPoliceMilitary,needsNv1,onMoveToTop,onMove,onRemove,locked,onDetail,onDragStart,onDragOver,onDrop,onDragEnd,isDragOver}){
  const {catalog,notify,compare,toggleCompare,saveWishNote}=useApp();
  const [note,setNote]=useState(wish.note||'');
  const [saved,setSaved]=useState(wish.note||'');
  const [editingNote,setEditingNote]=useState(false);
  const [busy,setBusy]=useState(false);
  const major=catalog.majors.find(m=>m.id===wish.majorId);
  if(!major)return null;
  const university=catalog.universities.find(u=>u.id===major.universityId);
  const inCompare=compare.includes(major.id);

  async function save(e){
    e?.preventDefault();
    setBusy(true);
    try{
      await saveWishNote(wish.majorId,note);
      setSaved(note);
      setEditingNote(false);
    }catch(err){notify(err.message,'error');}
    finally{setBusy(false);}
  }

  return <article
    className={`ug-wish-card tier-${tier} ${needsNv1?'is-inverted':''} ${isDragOver?'drag-over':''}`}
    draggable={!locked}
    onDragStart={e=>onDragStart(e,index)}
    onDragOver={e=>onDragOver(e,index)}
    onDrop={e=>onDrop(e,index)}
    onDragEnd={onDragEnd}
  >
    <div className="ug-wish-left">
      <span className="wish-drag-handle no-print" title="Kéo thả đổi thứ tự" aria-hidden="true"><GripVertical size={15}/></span>
      <span className="ug-wish-nv">NV{index+1}</span>
    </div>

    <div className="ug-wish-main">
      <div className="ss-row-title-line">
        {tier!=='unknown'&&<span className={`ss-tier-badge tier-${tier}`}>{WISH_TIER_LABEL[tier]}</span>}
        <button type="button" className="ss-major-btn" onClick={()=>onDetail(major)}>{major.name}</button>
        {policy.tuitionSupport&&(
          <span className={`ug-tag-policy policy-${policy.tuitionSupport.id}`} title={policy.tuitionSupport.detail}>
            {policy.tuitionSupport.shortLabel}
          </span>
        )}
        {policy.isStem&&(
          <span className="ug-tag-stem" title="Nhóm ngành STEM · Ưu đãi vay vốn theo QĐ 29/2025/QĐ-TTg">STEM</span>
        )}
        {isPoliceMilitary&&index===0&&(
          <span className="ug-tag-policy policy-exempt-100" title="Đúng quy định bắt buộc NV1 của Bộ Công an & Bộ Quốc phòng">
            Bắt buộc NV1
          </span>
        )}
        {needsNv1&&(
          <button
            type="button"
            className="ug-wish-order-flag no-print"
            style={{cursor:'pointer'}}
            title="Chỉ 1 ngành Công an / Quân đội đặt ở NV1 được xét tuyển — bấm để đổi ngành này lên NV1"
            onClick={()=>onMoveToTop?.(index)}
          >
            <AlertTriangle size={11}/> Trùng khối CA/QĐ · Đổi lên NV1
          </button>
        )}
      </div>
      <div className="ss-row-meta">
        <Link to={`school?id=${encodeURIComponent(major.universityId)}`} className="ss-school-btn">
          <strong>{major.universityId}</strong> · {university?.name}
        </Link>
        <span>·</span>
        <span className={`ug-cost-chip ${tuitionInfo.isFree?'is-free':tuitionInfo.isReference?'is-ref':''}`} title={tuitionInfo.title}>
          {tuitionInfo.label}
        </span>
      </div>

      {saved&&!editingNote&&(
        <p className="ug-wish-note-preview">“{saved}”</p>
      )}
      {editingNote&&(
        <form className="ug-wish-note-edit no-print" onSubmit={save}>
          <input
            aria-label={`Ghi chú nguyện vọng ${index+1}`}
            value={note}
            maxLength={500}
            autoFocus
            onChange={e=>setNote(e.target.value)}
            placeholder="Ghi chú ngắn (lý do chọn, tiêu chí phụ…)"
          />
          <Button type="submit" className="primary" busy={busy}><Save size={13}/> Lưu</Button>
          <Button type="button" onClick={()=>{setNote(saved);setEditingNote(false);}}>Hủy</Button>
        </form>
      )}
    </div>

    <div className="ss-row-score">
      {cmp?.status==='compared'?(
        <>
          <strong className={`ss-delta tier-${tier}`}>{formatWishDiff(cmp)}</strong>
          <small>{cmp.studentScore} / {cmp.cutoff} ({cmp.comboCode})</small>
        </>
      ):(
        <small className="muted">{cmp?.label||'Chưa đối chiếu'}</small>
      )}
    </div>

    <div className="ug-wish-actions no-print">
      <button type="button" className={`icon-button ${editingNote||saved?'saved':''}`} onClick={()=>setEditingNote(v=>!v)} aria-label={`Ghi chú NV${index+1}`} title="Ghi chú">
        <Pencil size={15}/>
      </button>
      <button type="button" className={`icon-button ${inCompare?'saved':''}`} onClick={()=>toggleCompare(major.id)} aria-label={`So sánh ${major.name}`} aria-pressed={inCompare} title="So sánh">
        {inCompare?<Check size={15}/>:<GitCompareArrows size={15}/>}
      </button>
      <button disabled={locked||index===0} className="icon-button" onClick={()=>onMove(index,-1)} aria-label={`Đưa NV${index+1} lên`}><ArrowUp size={15}/></button>
      <button disabled={locked||index===total-1} className="icon-button" onClick={()=>onMove(index,1)} aria-label={`Đưa NV${index+1} xuống`}><ArrowDown size={15}/></button>
      <button disabled={locked} className="icon-button danger" onClick={()=>onRemove(wish.majorId)} aria-label={`Xóa NV${index+1}`}><Trash2 size={15}/></button>
    </div>
  </article>;
}

function readSavedCompositeMap(userId,scores){
  let extra={};
  try{extra=JSON.parse(localStorage.getItem(`unigate-composite-extra-${userId||'guest'}`)||'{}');}catch{}
  let gpa30=null;
  if(extra.hb30!==''&&extra.hb30!=null&&Number.isFinite(Number(extra.hb30))){
    gpa30=Number(extra.hb30);
  }else{
    const vals=Object.values(extra.hbSubjects||{}).map(Number).filter(v=>Number.isFinite(v)&&v>0);
    if(vals.length>=3){
      gpa30=Math.round(vals.sort((a,b)=>b-a).slice(0,3).reduce((s,v)=>s+v,0)*100)/100;
    }
  }
  const dgnlMath=extra.dgnlMath!==''&&extra.dgnlMath!=null&&Number.isFinite(Number(extra.dgnlMath))
    ?Number(extra.dgnlMath)
    :null;
  return buildCompositeMapForSuggestions(scores,{includePriority:true,gpa30,dgnlMath}).map;
}

export function Wishes(){
  const {user,wishes,catalog,notify,scores,results,demoMode,reorderWishes,removeWish,counselorNotes,loadCounselorNotesForStudent}=useApp();
  const [busy,setBusy]=useState(false),[detail,setDetail]=useState(null);
  const [dragIndex,setDragIndex]=useState(null),[overIndex,setOverIndex]=useState(null);
  const [copiedSummary,setCopiedSummary]=useState(false);
  useEffect(()=>{loadCounselorNotesForStudent?.();},[user?.id,demoMode]);

  const hasScores=admissionProfileReady(scores);
  const effectiveScores=useMemo(()=>buildEffectiveScores(scores,{includePriority:true}).effectiveScores,[scores]);
  const compositeMap=useMemo(()=>hasScores?readSavedCompositeMap(user?.id,scores):null,[hasScores,user?.id,scores]);

  const evaluated=useMemo(()=>{
    return wishes.map(w=>{
      const major=catalog.majors.find(m=>m.id===w.majorId);
      const university=major?catalog.universities.find(u=>u.id===major.universityId):null;
      const cmp=hasScores&&major?compareMajorWithStudentScores(major,effectiveScores,compositeMap):null;
      const tier=classifyWishTier(cmp);
      const diff30=cmp?.status==='compared'?cmp.diff*(30/(cmp.scale||30)):null;
      const thptCutoff=major?thptSortingScore(major)?.value??null:null;
      const policy=major?getTuitionPolicyInfo(major,university):{isStem:false,isTuitionSupport:false,tuitionSupport:null,stemLabel:null};
      const tuitionInfo=getConciseTuitionInfo(major,university,policy);
      const isPoliceMilitary=isPoliceOrMilitaryProgram(major,university);
      return {wish:w,major,university,cmp,tier,diff30,thptCutoff,policy,tuitionInfo,isPoliceMilitary};
    });
  },[wishes,catalog.majors,catalog.universities,hasScores,effectiveScores,compositeMap]);

  const audit=useMemo(()=>auditWishOrder(evaluated,hasScores),[evaluated,hasScores]);

  // Tự động đưa nguyện vọng Công an / Quân đội lên NV1 nếu NV1 hiện tại chưa phải khối Công an / Quân đội
  useEffect(()=>{
    if(busy||evaluated.length<2)return;
    if(evaluated[0]?.isPoliceMilitary)return;
    const firstPmIdx=evaluated.findIndex(x=>x.isPoliceMilitary);
    if(firstPmIdx<=0)return;
    const ids=evaluated.map(x=>x.wish.majorId);
    const [picked]=ids.splice(firstPmIdx,1);
    ids.unshift(picked);
    applyOrder(ids).then(()=>{
      notify(`Đã tự động đưa ${evaluated[firstPmIdx].university?.id||''} – ${evaluated[firstPmIdx].major?.name||''} lên NV1 theo quy định Bộ Công an & Bộ Quốc phòng.`);
    });
  },[evaluated,busy]);

  async function applyOrder(ids){
    setBusy(true);
    try{await reorderWishes(ids);}
    catch(e){notify(e.message,'error');}
    finally{setBusy(false);}
  }

  async function move(index,direction){
    const ids=wishes.map(w=>w.majorId);
    [ids[index],ids[index+direction]]=[ids[index+direction],ids[index]];
    await applyOrder(ids);
  }

  async function moveToTop(index){
    if(index<=0)return;
    const ids=wishes.map(w=>w.majorId);
    const [picked]=ids.splice(index,1);
    ids.unshift(picked);
    await applyOrder(ids);
    notify('Đã đưa nguyện vọng Công an / Quân đội lên NV1 theo đúng quy định.');
  }

  function handleDragStart(event,index){
    setDragIndex(index);
    event.dataTransfer.effectAllowed='move';
    event.dataTransfer.setData('text/plain',String(index));
  }

  function handleDragOver(event,index){
    event.preventDefault();
    event.dataTransfer.dropEffect='move';
    if(overIndex!==index)setOverIndex(index);
  }

  async function handleDrop(event,targetIndex){
    event.preventDefault();
    const from=dragIndex;
    setDragIndex(null);
    setOverIndex(null);
    if(from===null||from===targetIndex)return;
    const ids=wishes.map(w=>w.majorId);
    const [moved]=ids.splice(from,1);
    ids.splice(targetIndex,0,moved);
    await applyOrder(ids);
  }

  function handleDragEnd(){
    setDragIndex(null);
    setOverIndex(null);
  }

  async function remove(id){
    setBusy(true);
    try{await removeWish(id);}
    catch(e){notify(e.message,'error');}
    finally{setBusy(false);}
  }

  async function exportWishes(){
    try{
      const latest=demoMode?wishes:await api('/wishes');
      downloadJson('unigate-nguyen-vong.json',latest.map((w,i)=>({thuTu:i+1,...w,nganh:catalog.majors.find(m=>m.id===w.majorId)})));
    }catch(e){notify(e.message,'error');}
  }

  async function copyPlanSummary(){
    const lines=['KẾ HOẠCH NGUYỆN VỌNG ĐẠI HỌC · UNIGATE'];
    const ownerLine=[user?.name,user?.school].filter(Boolean).join(' · ');
    if(ownerLine)lines.push(`Học sinh: ${ownerLine}`);
    const metaParts=[];
    if(results?.[0]?.code)metaParts.push(`Holland: ${results[0].code}`);
    const scoreStr=hasScores?buildCompactScoreSummary(scores,effectiveScores):'';
    if(scoreStr)metaParts.push(`Điểm: ${scoreStr}`);
    if(metaParts.length)lines.push(metaParts.join(' | '));
    lines.push('');
    evaluated.forEach((item,idx)=>{
      if(!item.major)return;
      const tierTag=item.tier!=='unknown'?` [${WISH_TIER_LABEL[item.tier]}]`:'';
      lines.push(`NV${idx+1}${tierTag}: ${item.major.name} — ${item.major.universityId} (${item.university?.name||''})`);
      const details=[];
      if(item.cmp?.status==='compared')details.push(`Điểm: ${item.cmp.studentScore}/${item.cmp.cutoff} ${item.cmp.comboCode} (${formatWishDiff(item.cmp)})`);
      details.push(`HP: ${item.tuitionInfo.label}`);
      if(item.policy.tuitionSupport)details.push(item.policy.tuitionSupport.shortLabel);
      else if(item.policy.isStem)details.push('STEM');
      lines.push(`  ${details.join(' · ')}`);
      if(item.wish.note)lines.push(`  Ghi chú: ${item.wish.note}`);
    });
    const text=lines.join('\n');
    try{
      await copyText(text);
      setCopiedSummary(true);
      setTimeout(()=>setCopiedSummary(false),2200);
      notify('Đã sao chép danh sách NV dạng văn bản — sẵn sàng dán gửi phụ huynh/Zalo.');
    }catch{
      window.prompt('Sao chép danh sách nguyện vọng:',text);
    }
  }

  async function shareWishes(){
    const token=encodeSharedPlan({ownerName:user?.name||'',wishes});
    const qs=new URLSearchParams({d:token});
    if(results?.[0]?.code)qs.set('h',results[0].code);
    const scoreStr=hasScores?buildCompactScoreSummary(scores,effectiveScores):'';
    if(scoreStr)qs.set('s',scoreStr);
    if(hasScores&&evaluated.some(x=>x.tier!=='unknown')){
      qs.set('t',evaluated.map(x=>TIER_SHORT[x.tier]||'u').join(','));
    }
    const url=`${window.location.origin}${window.location.pathname}#/shared-plan?${qs.toString()}`;
    try{
      await copyText(url);
      notify('Đã sao chép liên kết chia sẻ (chỉ xem). Gửi cho phụ huynh hoặc cố vấn không cần đăng nhập.');
    }catch{
      window.prompt('Sao chép liên kết chia sẻ kế hoạch nguyện vọng:',url);
    }
  }

  return <>
    <div className="print-only-header">
      <h1>Kế hoạch nguyện vọng đại học · UniGate</h1>
      <p>
        Học sinh: <strong>{user?.name}</strong>{user?.school?` · ${user.school}`:''}
        {results?.[0]?.code?` · Holland: ${results[0].code}`:''}
        {' · '}Ngày in: {new Date().toLocaleDateString('vi-VN')}
      </p>
      {hasScores&&<p>Hồ sơ điểm: {studentProfileSummary(scores)}</p>}
    </div>
    <PageTitle
      title={`Nguyện vọng (${wishes.length})`}
      action={wishes.length>0&&<div className="ug-wish-actions-bar no-print">
        <Button className={`ug-copy-btn ${copiedSummary?'copied':''}`} onClick={copyPlanSummary}>
          {copiedSummary?<><Check size={15}/> Đã sao chép</>:<><Copy size={15}/> Copy văn bản</>}
        </Button>
        <Button onClick={shareWishes}><Share2 size={15}/> Chia sẻ link</Button>
        <Button onClick={()=>window.print()}><Printer size={15}/> In PDF</Button>
        <Button onClick={exportWishes}><Download size={15}/> JSON</Button>
      </div>}
    />
    {(counselorNotes||[]).length>0&&<section className="panel counselor-feedback-card" aria-label="Góp ý từ cố vấn hướng nghiệp">
      <div className="counselor-feedback-head">
        <div>
          <span className="pill"><MessageSquareText size={13}/> GÓP Ý TỪ CỐ VẤN HƯỚNG NGHIỆP</span>
          <h2>{counselorNotes[0].counselorName}{counselorNotes[0].counselorSchool?` · ${counselorNotes[0].counselorSchool}`:''}</h2>
        </div>
        <span className={`status-pill tone-${(COUNSELOR_STATUS_META[counselorNotes[0].status]||COUNSELOR_STATUS_META.reviewed).tone}`}>
          {(COUNSELOR_STATUS_META[counselorNotes[0].status]||COUNSELOR_STATUS_META.reviewed).label}
        </span>
      </div>
      <p className="counselor-feedback-body">{counselorNotes[0].content}</p>
      {counselorNotes.length>1&&<details className="counselor-feedback-more">
        <summary>Xem thêm {counselorNotes.length-1} góp ý trước đó</summary>
        {counselorNotes.slice(1).map(note=><div key={note.id} className="counselor-feedback-prev">
          <strong>{note.counselorName}</strong> · <span className="caption">{new Date(note.createdAt).toLocaleDateString('vi-VN')}</span>
          <p>{note.content}</p>
        </div>)}
      </details>}
    </section>}
    {wishes.length?(
      <div className="ug-wishes-board">
        {audit.total>0&&(
          <section className="ug-portfolio-bar" aria-label="Kiểm tra thứ tự lọc ảo và phân bổ nguyện vọng">
            <div className="ug-portfolio-top">
              <div className="ug-portfolio-counts">
                <span className="tier-reach"><b>{audit.reach}</b> Vươn tới</span>
                <span className="tier-match"><b>{audit.match}</b> Vừa sức</span>
                <span className="tier-safe"><b>{audit.safe}</b> An toàn</span>
                {audit.unknown>0&&<span className="tier-unknown"><b>{audit.unknown}</b> Chưa đối chiếu</span>}
              </div>
              <div className="ug-portfolio-top-right no-print">
                <Link to="suggestions" className="text-link"><Plus size={14}/> Thêm từ gợi ý</Link>
              </div>
            </div>

            <div className="ug-portfolio-track" aria-hidden="true">
              {audit.reach>0&&<span className="seg-reach" style={{flex:audit.reach}}/>}
              {audit.match>0&&<span className="seg-match" style={{flex:audit.match}}/>}
              {audit.safe>0&&<span className="seg-safe" style={{flex:audit.safe}}/>}
              {audit.unknown>0&&<span className="seg-unknown" style={{flex:audit.unknown}}/>}
            </div>

            {audit.warnings.length>0?(
              <div className="ug-audit-list" role="status">
                {audit.warnings.map(w=>(
                  <div key={w.id} className={`ug-audit-item ${w.tone}`}>
                    <AlertTriangle size={15}/>
                    <span>{w.text}</span>
                  </div>
                ))}
              </div>
            ):audit.allBalanced?(
              <div className="ug-audit-item ok">
                <CheckCircle2 size={15}/>
                <span>Phân bổ cân bằng cả Vươn tới, Vừa sức và An toàn. Hãy xếp NV1 là ngành bạn yêu thích nhất (kéo thả hoặc bấm ↑↓).</span>
              </div>
            ):(
              <p className="ug-portfolio-advice">
                {hasScores
                  ?'Xếp NV1 là ngành bạn yêu thích nhất (hệ thống xét từ trên xuống và dừng ngay khi đậu). Kéo thả hoặc bấm ↑↓ để sắp xếp.'
                  :'Nhập điểm thi THPT/ĐGNL để tự động phân tầng Vươn tới · Vừa sức · An toàn và kiểm tra lọc ảo.'}
              </p>
            )}
          </section>
        )}

        <div className="ug-wish-list">
          {evaluated.map((item,i)=><WishRow
            key={item.wish.majorId}
            wish={item.wish}
            index={i}
            total={wishes.length}
            cmp={item.cmp}
            tier={item.tier}
            policy={item.policy}
            tuitionInfo={item.tuitionInfo}
            isPoliceMilitary={item.isPoliceMilitary}
            needsNv1={audit.policeMilitaryMisplaced.has(i)}
            onMoveToTop={moveToTop}
            locked={busy}
            onMove={move}
            onRemove={remove}
            onDetail={setDetail}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onDragEnd={handleDragEnd}
            isDragOver={overIndex===i&&dragIndex!==i}
          />)}
        </div>
      </div>
    ):<Empty title="Chưa có nguyện vọng nào" action={<Link className="button primary" to="suggestions">Mở Gợi ý trường <ArrowRight size={15}/></Link>}>Lưu các ngành bạn ưng từ danh sách gợi ý để sắp xếp thứ tự tại đây.</Empty>}
    {detail&&<MajorDetail major={detail} onClose={()=>setDetail(null)}/>}
  </>;
}

export function CompareTable({selected,catalog,results=null,scores=null,onRemove,userId=null}){
  const hasScores=Boolean(scores&&admissionProfileReady(scores));
  const effectiveScores=useMemo(()=>hasScores?buildEffectiveScores(scores,{includePriority:true}).effectiveScores:null,[hasScores,scores]);
  const compositeMap=useMemo(()=>hasScores?readSavedCompositeMap(userId,scores):null,[hasScores,userId,scores]);
  const studentComboSet=useMemo(()=>new Set((effectiveScores?.combinations||[]).map(c=>c.code)),[effectiveScores]);

  const enriched=useMemo(()=>selected.map(m=>{
    const uni=catalog.universities.find(u=>u.id===m.universityId)||null;
    const policy=getTuitionPolicyInfo(m,uni);
    const tuitionInfo=getConciseTuitionInfo(m,uni,policy);
    const cmp=hasScores?compareMajorWithStudentScores(m,effectiveScores,compositeMap):null;
    const tier=classifyWishTier(cmp);
    const diff30=cmp?.status==='compared'?cmp.diff*(30/(cmp.scale||30)):null;
    const fit=results?.[0]?.scores?(fieldInterestFit(results[0].scores,m.field)??interestFit(results[0].scores,m.holland)):null;
    const policyRank=policy.tuitionSupport?.fullExempt?3:policy.tuitionSupport?2:policy.isStem?1:0;
    return {major:m,uni,policy,tuitionInfo,cmp,tier,diff30,fit,policyRank};
  }),[selected,catalog.universities,hasScores,effectiveScores,compositeMap,results]);

  // Identify most favorable cells (only highlight when >=2 items & genuine difference exists)
  const bestMeta=useMemo(()=>{
    if(enriched.length<2)return {};
    const diffs=enriched.map(x=>x.diff30).filter(v=>v!=null);
    const bestDiff=diffs.length>=2&&Math.max(...diffs)-Math.min(...diffs)>0.01?Math.max(...diffs):null;

    const costs=enriched.map(x=>x.tuitionInfo.annualVnd).filter(v=>v!=null);
    const minCost=costs.length>=2&&Math.max(...costs)>Math.min(...costs)?Math.min(...costs):null;

    const pRanks=enriched.map(x=>x.policyRank);
    const bestPolicy=Math.max(...pRanks)>0&&Math.max(...pRanks)>Math.min(...pRanks)?Math.max(...pRanks):null;

    const fits=enriched.map(x=>x.fit).filter(v=>v!=null);
    const bestFit=fits.length>=2&&Math.max(...fits)>Math.min(...fits)?Math.max(...fits):null;

    return {bestDiff,minCost,bestPolicy,bestFit};
  },[enriched]);

  const rows=[
    ...(hasScores?[{
      key:'score-gap',
      label:'Đối chiếu điểm của bạn',
      isBest:x=>bestMeta.bestDiff!=null&&x.diff30!=null&&Math.abs(x.diff30-bestMeta.bestDiff)<0.01,
      render:x=>{
        const best=bestMeta.bestDiff!=null&&x.diff30!=null&&Math.abs(x.diff30-bestMeta.bestDiff)<0.01;
        return <div className="cmp-score-cell">
          {x.cmp?.status==='compared'?(
            <>
              <div className="cmp-score-top">
                <span className={`ss-tier-badge tier-${x.tier}`}>{WISH_TIER_LABEL[x.tier]}</span>
                <strong className={`ss-delta tier-${x.tier}`}>{formatWishDiff(x.cmp)}</strong>
              </div>
              <span className="cmp-score-sub">{x.cmp.studentScore} / {x.cmp.cutoff} ({x.cmp.comboCode} · {x.cmp.year})</span>
            </>
          ):<span className="muted">{x.cmp?.label||'Chưa đối chiếu'}</span>}
          {best&&<span className="cmp-best-tag"><Check size={10}/> Lợi thế điểm</span>}
        </div>;
      },
    }]:[]),
    {
      key:'cutoffs',
      label:'Điểm chuẩn từng phương thức',
      render:x=><AdmissionScores major={x.major} compact/>,
    },
    {
      key:'tuition',
      label:'Học phí / năm',
      isBest:x=>bestMeta.minCost!=null&&x.tuitionInfo.annualVnd===bestMeta.minCost,
      render:x=>{
        const best=bestMeta.minCost!=null&&x.tuitionInfo.annualVnd===bestMeta.minCost;
        return <div>
          <div className={`ug-cost-chip ${x.tuitionInfo.isFree?'is-free':x.tuitionInfo.isReference?'is-ref':''}`}>
            {x.tuitionInfo.label}
          </div>
          {!x.tuitionInfo.isFree&&x.major.tuition&&(
            <div className="cmp-policy-note">
              {x.major.tuition.approximate?'≈ ':''}{money(x.major.tuition.value)}/{x.major.tuition.period} · {x.major.tuition.year}
            </div>
          )}
          {best&&<span className="cmp-best-tag"><Check size={10}/> Thấp nhất</span>}
        </div>;
      },
    },
    {
      key:'policy',
      label:'Chính sách & ưu đãi',
      isBest:x=>bestMeta.bestPolicy!=null&&x.policyRank===bestMeta.bestPolicy,
      render:x=>{
        const hasAny=Boolean(x.policy.tuitionSupport||x.policy.isStem);
        const best=bestMeta.bestPolicy!=null&&x.policyRank===bestMeta.bestPolicy;
        return <div className="cmp-policy-cell">
          {hasAny?(
            <div className="cmp-policy-pills">
              {x.policy.tuitionSupport&&(
                <span className={`ug-tag-policy policy-${x.policy.tuitionSupport.id}`}>{x.policy.tuitionSupport.shortLabel}</span>
              )}
              {x.policy.isStem&&<span className="ug-tag-stem">STEM · QĐ 29/2025</span>}
            </div>
          ):<span className="muted">Không thuộc diện hỗ trợ riêng</span>}
          {x.policy.tuitionSupport?.detail&&<span className="cmp-policy-note">{x.policy.tuitionSupport.detail}</span>}
          {best&&<span className="cmp-best-tag"><Check size={10}/> Ưu đãi tốt nhất</span>}
        </div>;
      },
    },
    {
      key:'combos',
      label:'Tổ hợp xét tuyển',
      render:x=>(x.major.combinations||[]).length?(
        <div className="ug-combo-chips">
          {x.major.combinations.map(code=>(
            <span key={code} className={`ug-combo-chip ${studentComboSet.has(code)?'matched':''}`} title={studentComboSet.has(code)?'Khớp tổ hợp điểm của bạn':undefined}>
              {code}
            </span>
          ))}
        </div>
      ):<span className="muted">Xem nguồn tuyển sinh</span>,
    },
    ...(results?[{
      key:'holland',
      label:'Phù hợp Holland',
      isBest:x=>bestMeta.bestFit!=null&&x.fit===bestMeta.bestFit,
      render:x=>{
        const best=bestMeta.bestFit!=null&&x.fit===bestMeta.bestFit;
        return <div>
          {x.fit!=null?(
            <div className="cmp-fit-val">
              <strong>{x.fit}/100</strong>
              <span className="muted">({x.major.holland})</span>
            </div>
          ):<span className="muted">Cần làm bài Holland ({x.major.holland})</span>}
          {best&&<div><span className="cmp-best-tag"><Check size={10}/> Hợp nhất</span></div>}
        </div>;
      },
    }]:[]),
    {
      key:'meta',
      label:'Mã ngành · Chương trình',
      render:x=><div>
        <div><strong>{x.major.code||'Chưa đối chiếu mã'}</strong> · {x.major.program}</div>
        <div className="cmp-policy-note">{fields[x.major.field]?.name||x.major.field}{x.major.admissionYear?` · Tuyển sinh ${x.major.admissionYear}`:''}</div>
      </div>,
    },
    {
      key:'school',
      label:'Trường · Khu vực',
      render:x=><div>
        {x.uni?<Link to={`school?id=${encodeURIComponent(x.uni.id)}`} className="text-link">{x.uni.name}</Link>:x.major.universityId}
        {x.uni&&<div className="cmp-policy-note">{x.uni.province} · {x.uni.institutionType==='private'?'Tư thục':'Công lập'}</div>}
      </div>,
    },
    {
      key:'careers',
      label:'Hướng nghề nghiệp',
      render:x=>x.major.careers||'—',
    },
    {
      key:'source',
      label:'Nguồn chính thức',
      render:x=>x.major.source?<SourceLink source={x.major.source}/>:<span className="muted">—</span>,
    },
  ];

  return <>
    <p className="cmp-scroll-hint no-print">Vuốt ngang để xem đầy đủ các cột so sánh →</p>
    <div className="panel ug-compare-wrap">
      <table className="ug-compare-table">
        <thead>
          <tr>
            <th scope="col">Tiêu chí</th>
            {enriched.map(({major:m,uni})=>(
              <th scope="col" key={m.id}>
                {onRemove&&(
                  <button type="button" className="icon-button remove-compare no-print" aria-label={`Bỏ so sánh ${m.name}`} onClick={()=>onRemove(m.id)}>
                    <X size={16}/>
                  </button>
                )}
                <div className="ug-compare-col-head">
                  <div className="ug-compare-col-school">
                    <Link to={`school?id=${encodeURIComponent(m.universityId)}`} className={`school-badge school-${m.universityId}`}>{m.universityId}</Link>
                    {uni&&<span>{uni.province}</span>}
                  </div>
                  <h3>{m.name}</h3>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(row=>(
            <tr key={row.key}>
              <th scope="row">{row.label}</th>
              {enriched.map(item=>(
                <td key={item.major.id} className={row.isBest?.(item)?'cmp-cell-best':''}>
                  {row.render(item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>;
}

export function Compare(){
  const {user,catalog,compare,toggleCompare,results,scores,wishes,notify}=useApp();
  const [query,setQuery]=useState('');
  const [schoolFilter,setSchoolFilter]=useState('');
  const selected=compare.map(id=>catalog.majors.find(m=>m.id===id)).filter(Boolean);
  const wishMajors=wishes.map(w=>catalog.majors.find(m=>m.id===w.majorId)).filter(Boolean);

  const searchResults=query.trim()||schoolFilter
    ?catalog.majors.filter(m=>{
      if(schoolFilter&&m.universityId!==schoolFilter)return false;
      if(!query.trim())return true;
      const u=catalog.universities.find(x=>x.id===m.universityId);
      return normalize(`${m.name} ${m.code||''} ${m.universityId} ${u?.name||''} ${fields[m.field]?.name||''}`).includes(normalize(query));
    }).slice(0,12)
    :[];

  async function shareCompare(){
    const encoded=encodeSharedCompare(selected.map(m=>m.id));
    const url=`${window.location.origin}${window.location.pathname}#/shared-compare?ids=${encodeURIComponent(encoded)}`;
    try{
      await copyText(url);
      notify('Đã sao chép link bảng so sánh (người nhận không cần đăng nhập).');
    }catch{
      window.prompt('Sao chép liên kết so sánh:',url);
    }
  }

  return <>
    <PageTitle
      title="So sánh"
      action={selected.length>0&&<div className="button-row no-print">
        <Button onClick={shareCompare}><Share2 size={15}/> Chia sẻ</Button>
        <Button onClick={()=>window.print()}><Printer size={15}/> In</Button>
      </div>}
    />

    <section className="panel compare-picker no-print" aria-label="Chọn chương trình để so sánh">
      <div className="compare-picker-head">
        <strong>Đang so sánh {selected.length}/3 chương trình</strong>
        {selected.length>0&&<div className="compare-selected-chips">
          {selected.map(m=><button key={m.id} type="button" className="compare-chip active" onClick={()=>toggleCompare(m.id)}>
            <span>{m.universityId} · {m.name}</span>
            <X size={13}/>
          </button>)}
        </div>}
      </div>

      <div className="compare-picker-controls">
        <div className="search-input">
          <Search size={18}/>
          <input aria-label="Tìm chương trình để so sánh" placeholder="Gõ tên ngành, mã ngành hoặc trường (ví dụ: CNTT UIT, Luật, Marketing)…" value={query} onChange={e=>setQuery(e.target.value)}/>
        </div>
        <select aria-label="Lọc trường khi chọn so sánh" value={schoolFilter} onChange={e=>setSchoolFilter(e.target.value)}>
          <option value="">Tất cả {catalog.universities.length} trường</option>
          {[...catalog.universities].sort((a,b)=>a.name.localeCompare(b.name,'vi')).map(u=><option key={u.id} value={u.id}>{u.id} – {u.name.replace(/^Trường /,'')}</option>)}
        </select>
      </div>

      {wishMajors.length>0&&!query.trim()&&!schoolFilter&&<div className="compare-quick-wishes">
        <small>Chọn nhanh từ nguyện vọng đã lưu:</small>
        <div className="compare-quick-list">
          {wishMajors.slice(0,8).map(m=>{
            const picked=compare.includes(m.id);
            return <button key={m.id} type="button" className={`compare-chip ${picked?'active':''}`} disabled={!picked&&compare.length>=3} onClick={()=>toggleCompare(m.id)}>
              {picked?<Check size={13}/>:<Plus size={13}/>}
              <span>{m.universityId} · {m.name}</span>
            </button>;
          })}
        </div>
      </div>}

      {(query.trim()||schoolFilter)&&<div className="compare-search-results">
        {searchResults.length?searchResults.map(m=>{
          const u=catalog.universities.find(x=>x.id===m.universityId);
          const picked=compare.includes(m.id);
          return <div key={m.id} className="compare-result-row">
            <div>
              <strong>{m.universityId} · {m.name}</strong>
              <small>{u?.name}{m.code?` · Mã ${m.code}`:''}</small>
            </div>
            <Button type="button" className={picked?'selected-button':''} disabled={!picked&&compare.length>=3} onClick={()=>toggleCompare(m.id)}>
              {picked?<><Check size={15}/> Đã chọn</>:<><Plus size={15}/> Thêm so sánh</>}
            </Button>
          </div>;
        }):<p className="muted">Không tìm thấy chương trình khớp "{query}".</p>}
      </div>}
    </section>

    {selected.length
      ?<CompareTable selected={selected} catalog={catalog} results={results} scores={scores} onRemove={toggleCompare} userId={user?.id}/>
      :<Empty title="Chưa chọn chương trình nào" action={<Link to="suggestions" className="button">Mở Gợi ý trường <ArrowRight size={15}/></Link>}>Tìm ngành/trường ở trên để so sánh tối đa 3 lựa chọn.</Empty>}
  </>;
}
