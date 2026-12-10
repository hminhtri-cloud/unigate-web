import React,{useEffect,useMemo,useState} from 'react';
import {ArrowRight,Search} from 'lucide-react';
import {useApp} from './context';
import {money,normalize} from './api';
import {Button,ChoiceSteps,Empty,Link,MajorCard,MajorDetail,MoreInfo,PageTitle,SchoolDetail} from './components';
import {annualEstimateLabel,estimatedAnnualTuition} from '../shared/programme-facts.mjs';
import SchoolFilters from './SchoolFilters';
import CombinationFilter from './CombinationFilter';
import {admissionMethodLabel,comparableAnnualTuition,emptySchoolFilters,fields,interestFit,matchesSchoolFilter,matchesSelectedMajor,partitionByAnnualTuition,schoolFiltersFromParams,schoolProgramGroups,sortMatchingSchools} from '../shared/domain.mjs';
import {admissionProfileReady,admissionProgramGroups,matchAdmissionProfile,profileCombinations,studentProfileSummary} from '../shared/admission-profile.mjs';
import {reviewedAdmissionCriteria} from '../shared/admission-criteria.mjs';
import {admissionExtrasSummary} from '../shared/admission-extras.mjs';

export function ChooseUniversities({params=new URLSearchParams()}) {
  const {catalog,results,selectedMajors,scores}=useApp();
  const [search,setSearch]=useState(''),[schoolFilters,setSchoolFilters]=useState(()=>schoolFiltersFromParams(params)),[budget,setBudget]=useState(''),[expanded,setExpanded]=useState(''),[detail,setDetail]=useState(null);
  const [method,setMethod]=useState(''),[combos,setCombos]=useState([]);
  const [schoolDetail,setSchoolDetail]=useState(null);
  const [fieldView,setFieldView]=useState('');
  const extrasSummary=admissionExtrasSummary(scores.admissionProfile?.extras);
  const [visibleCount,setVisibleCount]=useState(8);
  useEffect(()=>{setVisibleCount(8);},[search,schoolFilters,budget,method,combos,fieldView]);
  const selectedFields=[...new Set(selectedMajors.map(key=>key.split('|')[0]))];
  const activeField=selectedFields.includes(fieldView)?fieldView:'';
  const hasFilters=Boolean(search||budget||method||combos.length||activeField||Object.values(schoolFilters).some(value=>Array.isArray(value)?value.length:value));
  const visibleKeys=activeField?selectedMajors.filter(key=>key.split('|')[0]===activeField):selectedMajors;
  const allAssessed=useMemo(()=>catalog.majors.filter(m=>matchesSelectedMajor(m,selectedMajors)).map(m=>({...m,fit:interestFit(results[0]?.scores,m.holland),admissionMatch:matchAdmissionProfile(m,scores)})),[catalog,selectedMajors,results,scores]);
  const assessed=activeField?allAssessed.filter(m=>matchesSelectedMajor(m,visibleKeys)):allAssessed;
  const matched=assessed.filter(m=>m.admissionMatch.status==='matched');
  const programGroups=admissionProgramGroups(assessed,{method,combinations:combos});
  const tuition=partitionByAnnualTuition(programGroups.matched,budget);
  const pendingTuition=partitionByAnnualTuition(programGroups.pendingCombinations,budget);
  const conditionTuition=partitionByAnnualTuition(programGroups.pendingConditions,budget);
  const exactCode=catalog.universities.some(u=>normalize(u.id)===normalize(search));
  function groupedSchools(programs){return sortMatchingSchools(catalog.universities.map(u=>({...u,programs:programs.filter(m=>m.universityId===u.id)})).filter(u=>u.programs.length&&(!search||(exactCode?normalize(u.id)===normalize(search):normalize(`${u.name} ${u.id} ${u.province}`).includes(normalize(search))))&&matchesSchoolFilter(u,schoolFilters)),visibleKeys);}
  const schools=groupedSchools([
    ...tuition.matching,...tuition.unknown,
    ...[...pendingTuition.matching,...pendingTuition.unknown].map(m=>({...m,pendingCombinationReview:true})),
    ...[...conditionTuition.matching,...conditionTuition.unknown].map(m=>({...m,pendingConditionReview:true})),
  ]);
  function programStatus(m){return m.pendingCombinationReview?'Cần kiểm tra tổ hợp':m.pendingConditionReview?'Cần đối chiếu phương thức/điều kiện':'Khớp phương thức/tổ hợp';}
  function renderSchools(items){return <div className="school-choice-list">{items.map((u,index)=>{
    const key=u.id;
    const matchedCount=u.programs.filter(m=>!m.pendingCombinationReview&&!m.pendingConditionReview).length;
    const pendingCount=u.programs.length-matchedCount;
    const reviewedCount=u.programs.filter(m=>m.pendingConditionReview&&reviewedAdmissionCriteria(m)).length;
    const groups=schoolProgramGroups(u.programs,visibleKeys);
    return <article className="panel school-choice-card" id={`school-${key}`} key={key} hidden={index>=visibleCount}>
      <div className="school-choice-heading"><span className={`school-badge school-${u.id}`}>{u.id}</span><div><h2><button className="text-button" onClick={()=>setSchoolDetail(u)}>{u.name}</button></h2><p className="caption">{u.system} · {u.province} · {u.programs.length} chương trình</p><p className="caption school-admission-summary">{[matchedCount&&`${matchedCount} khớp phương thức/tổ hợp`,pendingCount&&`${pendingCount} cần đối chiếu thêm`].filter(Boolean).join(' · ')}</p></div></div>
      <MoreInfo title="Xem nhanh chương trình & học phí">
      {reviewedCount>0&&<p>{reviewedCount} chương trình đã có quy định tuyển sinh 2026.</p>}
      {groups.map(group=><section className="school-program-group" data-field={group.field} key={group.field}><h3>{fields[group.field]?.name||group.field} <small>· {group.programs.length} chương trình</small></h3><div className="school-program-fees">{[...group.programs].sort((a,b)=>a.name.localeCompare(b.name,'vi')).map(program=><div key={program.id} data-admission-status={program.pendingCombinationReview?'pending-combinations':program.pendingConditionReview?'pending-conditions':'matched'}><span>{program.name}<small className={`school-program-status ${program.pendingCombinationReview||program.pendingConditionReview?'needs-review':'matched'}`}>{programStatus(program)}{program.pendingCombinationReview&&combos.length>0&&` · Tổ hợp ${combos.join(', ')} đang chọn chưa được xác nhận`}{program.pendingConditionReview&&Boolean(method||combos.length)&&' · Phương thức/tổ hợp đang lọc chưa được xác nhận'}</small></span><strong>{estimatedAnnualTuition(program)?annualEstimateLabel(estimatedAnnualTuition(program)):comparableAnnualTuition(program)!==null?`${money(comparableAnnualTuition(program))}/năm`:'Chưa đối chiếu học phí/năm'}</strong></div>)}</div></section>)}
      </MoreInfo>
      <div className="button-row"><Button className="primary" onClick={()=>setExpanded(expanded===key?'':key)} aria-expanded={expanded===key} aria-controls={`programs-${key}`}>{expanded===key?'Ẩn':'Xem'} {u.programs.length} chương trình <ArrowRight size={15}/></Button><Button onClick={()=>setSchoolDetail(u)}>Thông tin trường</Button></div>
      {expanded===key&&<div id={`programs-${key}`}>{groups.map(group=><section className="school-program-details" data-field={group.field} key={group.field}><h3>{fields[group.field]?.name||group.field}</h3><div className="major-grid explore-grid">{[...group.programs].sort((a,b)=>(b.fit??-1)-(a.fit??-1)||a.name.localeCompare(b.name,'vi')).map(m=><MajorCard major={m} fit={m.fit} key={m.id} onDetail={setDetail} showWishButton/>)}</div></section>)}</div>}
    </article>;
  })}</div>;}
  if(!selectedMajors.length)return <><PageTitle title="Chọn trường phù hợp với ngành" eyebrow="BƯỚC 3 · CHỌN TRƯỜNG"/><ChoiceSteps step={3}/><Empty title="Hãy chọn ngành trước" action={<Link to="explore" className="button primary">Đến Chọn ngành <ArrowRight size={16}/></Link>}>Chọn ngành bạn quan tâm trước khi lọc trường theo hồ sơ xét tuyển.</Empty></>;
  if(!admissionProfileReady(scores))return <><PageTitle title="Nhập hồ sơ xét tuyển trước khi chọn trường"/><ChoiceSteps step={3}/><Empty title="Cần lưu điểm và phương thức xét tuyển" action={<Link to="admission-scores" className="button primary">Nhập điểm & phương thức <ArrowRight size={16}/></Link>}>Chọn đúng môn thi THPT hoặc nhập điểm kỳ thi khác để UniGate đối chiếu với phương thức của từng chương trình.</Empty></>;
  return <>
    <PageTitle title="Chọn trường cho ngành bạn thích" action={<Link to="admission-scores" className="text-link">Sửa hồ sơ điểm <ArrowRight size={15}/></Link>}>Xem chương trình phù hợp và lưu nguyện vọng.</PageTitle>
    <ChoiceSteps step={3}/>
    {selectedFields.length>1&&<div className="school-field-switcher" role="group" aria-label="Xem trường theo nhóm ngành"><Button aria-pressed={!activeField} onClick={()=>{setFieldView('');setExpanded('');}}>Tất cả</Button>{selectedFields.map(field=><Button key={field} aria-pressed={activeField===field} onClick={()=>{setFieldView(field);setExpanded('');}}>{fields[field]?.name||field}</Button>)}</div>}
    <MoreInfo title="Hồ sơ & cách đối chiếu"><p><strong>Hồ sơ đang dùng:</strong> {studentProfileSummary(scores)}.</p><p className="admission-coverage">Đã đối chiếu {assessed.length} chương trình: {matched.length} khớp; {assessed.filter(m=>m.admissionMatch.status==='not-matched').length} không khớp dữ liệu hiện có; {assessed.filter(m=>m.admissionMatch.status==='unknown').length} chưa đủ dữ liệu.</p><p>Khớp phương thức/tổ hợp không đồng nghĩa đủ mọi điều kiện hoặc trúng tuyển. Xem trạng thái và nguồn trong chi tiết từng chương trình.</p><p>Thứ tự trường là gợi ý biên tập theo nhóm ngành đã chọn, không phải bảng xếp hạng chất lượng chính thức.</p></MoreInfo>
    {extrasSummary.length>0&&<MoreInfo title="Ưu tiên & thành tích trong hồ sơ"><ul>{extrasSummary.map((item,index)=><li key={index}>{item}</li>)}</ul><p>Thông tin tự khai, chưa quy đổi thành điểm cộng/ưu tiên hoặc xác nhận đủ điều kiện của chương trình.</p><Link to="admission-scores" className="text-link">Sửa thông tin ưu tiên <ArrowRight size={15}/></Link></MoreInfo>}
      <div className="school-choice-filters panel">
        <label className="school-search-field"><span>Tìm trường</span><div className="search-input"><Search size={18}/><input value={search} aria-label="Tìm trường" placeholder="Tên trường hoặc mã trường…" onChange={e=>setSearch(e.target.value)}/></div></label>
        <SchoolFilters value={schoolFilters} onChange={setSchoolFilters}/>
        <label><span>Học phí tối đa / năm</span><select aria-label="Học phí tối đa / năm" value={budget} onChange={e=>setBudget(e.target.value)}><option value="">Không giới hạn</option>{[35,45,55,70].map(n=><option value={n} key={n}>{n} triệu đồng</option>)}</select></label>
        <MoreInfo title={`Phương thức & tổ hợp${method||combos.length?' · Đang áp dụng':''}`} className="school-options"><label><span>Phương thức xét tuyển</span><select aria-label="Phương thức xét tuyển" value={method} onChange={e=>{setMethod(e.target.value);setCombos([]);}}><option value="">Tất cả phương thức trong hồ sơ</option>{[...new Set(allAssessed.flatMap(m=>[...m.admissionMatch.matches,...m.admissionMatch.pendingCombinations].map(r=>r.method)))].map(key=><option value={key} key={key}>{admissionMethodLabel[key]||key}</option>)}</select></label>
        <CombinationFilter options={profileCombinations(scores).map(c=>({value:c.code,label:`${c.code} · ${c.total.toLocaleString('vi-VN')}/30`}))} value={combos} onChange={setCombos}/>
        </MoreInfo>
        {hasFilters&&<Button onClick={()=>{setSchoolFilters({...emptySchoolFilters});setSearch('');setBudget('');setMethod('');setCombos([]);setExpanded('');setFieldView('');}}>Xóa bộ lọc trường</Button>}
      </div>
      {budget&&<MoreInfo title="Cách lọc học phí"><p>Học phí/năm công bố hoặc ước tính có đủ đơn giá và lộ trình được dùng để lọc; với khoảng ước tính dùng mức trên. Ước tính chia đều số tín chỉ/kỳ cho số năm, chưa gồm tăng học phí và khoản thu riêng. Chương trình chưa đủ dữ liệu vẫn có trong danh sách và được ghi chú học phí cần đối chiếu.</p></MoreInfo>}
       <section className="school-results" aria-labelledby="school-results-title"><div className="section-heading"><h2 id="school-results-title">{schools.length} trường có ngành đã chọn{activeField?` · ${fields[activeField]?.name||activeField}`:''}</h2></div>
        {schools.length?<>{renderSchools(schools)}{schools.length>visibleCount&&<Button className="load-more-schools" onClick={()=>setVisibleCount(count=>count+8)}>Xem thêm trường ({schools.length-visibleCount} còn lại) <ArrowRight size={16}/></Button>}</>:<Empty title="Không có trường phù hợp bộ lọc">Thử đổi bộ lọc hoặc cập nhật điểm/phương thức thực sự có.</Empty>}
      </section>
    {detail&&<MajorDetail major={detail} onClose={()=>setDetail(null)}/>}
    {schoolDetail&&<SchoolDetail university={schoolDetail} onClose={()=>setSchoolDetail(null)}/>}
  </>;
}
