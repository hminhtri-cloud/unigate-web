import React,{useMemo,useState} from 'react';
import {ArrowRight,Check,ChevronLeft,ChevronRight,Info,Search} from 'lucide-react';
import {MajorGuide} from './MajorGuide';
import {useApp} from './context';
import {normalize} from './api';
import {Button,ChoiceSteps,Empty,Link,MoreInfo,Notice,PageTitle} from './components';
import {fields,interestFit,majorChoiceDiscovery,sortMajorChoices} from '../shared/domain.mjs';
import {toggleMajorGroup} from '../shared/major-selection.mjs';
export {ChooseUniversities} from './ChooseUniversities';

const pageSize=18;
function ChoiceSchools({schools}){
  const names=items=>items.map((school,index)=><React.Fragment key={school.id}>{index>0?', ':''}<span title={`${school.name}${school.groupOnly?' · Tuyển theo nhóm ngành có nêu ngành này':''}`}>{school.id}{school.groupOnly?' (nhóm ngành)':''}</span></React.Fragment>);
  return <div className="choice-schools"><p><strong>Các trường đào tạo:</strong> {names(schools.slice(0,3))}</p>{schools.length>3&&<details><summary>+{schools.length-3} trường khác</summary><p>{names(schools.slice(3))}</p></details>}</div>;
}
export function ChooseMajors({params}) {
  const {catalog,results,selectedMajors,updateSelectedMajors}=useApp();
  const [search,setSearch]=useState(''),[field,setField]=useState(params.get('field')||''),[stem,setStem]=useState(false),[recommended,setRecommended]=useState(false),[page,setPage]=useState(1);
  const [guideChoice,setGuideChoice]=useState(null);
  const [expandedField,setExpandedField]=useState(params.get('field')||'');
  const [showAllSelected,setShowAllSelected]=useState(false);
  const [sort,setSort]=useState('schools');
  const latest=results[0];
  const discovery=useMemo(()=>majorChoiceDiscovery(catalog.majors,catalog.universities),[catalog]);
  const choices=useMemo(()=>discovery.map(choice=>({...choice,fit:interestFit(latest?.scores,choice.holland)})),[discovery,latest]);
  const orderedFields=Object.entries(fields).map(([key,value])=>({key,...value,fit:interestFit(latest?.scores,value.holland)})).sort((a,b)=>(b.fit??-1)-(a.fit??-1)||a.name.localeCompare(b.name,'vi'));
  const matches=sortMajorChoices(choices.filter(choice=>(!field||choice.field===field)&&(!stem||fields[choice.field].stem)
    &&(!recommended||!latest||[...latest.code].filter(code=>choice.holland.includes(code)).length>=2)
    &&(!search||normalize(`${choice.name} ${choice.names.join(' ')} ${fields[choice.field].name}`).includes(normalize(search)))),sort);
  const visibleFields=orderedFields.map((item,index)=>({...item,suggested:!!latest&&index<5,choices:matches.filter(choice=>choice.field===item.key)})).filter(item=>item.choices.length);
  const selectedChoices=choices.filter(choice=>selectedMajors.includes(choice.key));
  function changeFilters(change) {change();setPage(1);}
  function chooseField(next) {setField(next);setExpandedField(next);setSearch('');setRecommended(false);if(next&&!fields[next].stem)setStem(false);setPage(1);}
  function toggleField(key) {setExpandedField(expandedField===key?'':key);setPage(1);}
  function toggle(key) {updateSelectedMajors(selectedMajors.includes(key)?selectedMajors.filter(item=>item!==key):[...selectedMajors,key]);}
  return <>
    <PageTitle title="Chọn ngành bạn muốn tìm hiểu">Chọn một hoặc nhiều ngành bạn quan tâm.</PageTitle>
    <ChoiceSteps step={1}/>
    {!latest&&<Link to="holland" className="text-link optional-holland">Chưa biết chọn gì? Thử Holland <ArrowRight size={15}/></Link>}
    <div className="major-choice-filters panel">
      <div className="search-input"><Search size={18}/><input aria-label="Tìm tên ngành" placeholder="Tìm ngành học…" value={search} onChange={e=>changeFilters(()=>setSearch(e.target.value))}/></div>
      <label>Nhóm ngành<select aria-label="Nhóm ngành" value={field} onChange={e=>chooseField(e.target.value)}><option value="">Tất cả nhóm ngành</option>{Object.entries(fields).map(([key,value])=><option key={key} value={key}>{value.name}</option>)}</select></label>
      <MoreInfo title={`Tùy chọn ngành${stem||recommended||sort!=='schools'?' · Đang áp dụng':''}`} className="major-options">
        <label className="major-sort">Sắp xếp ngành<select aria-label="Sắp xếp ngành" value={sort} onChange={e=>changeFilters(()=>setSort(e.target.value))}><option value="schools">Ưu tiên trường theo lĩnh vực</option><option value="thpt">Điểm THPT /30 cao → thấp</option>{latest&&<option value="fit">Phù hợp Holland cao → thấp</option>}<option value="name">Tên ngành A → Z</option></select></label>
        <label className="checkbox-label"><input type="checkbox" checked={stem} onChange={e=>changeFilters(()=>setStem(e.target.checked))}/> Chỉ ngành STEM</label>
        {latest&&<label className="checkbox-label"><input type="checkbox" checked={recommended} onChange={e=>changeFilters(()=>setRecommended(e.target.checked))}/> Gợi ý theo Holland</label>}
      </MoreInfo>
      {(search||field||stem||recommended||sort!=='schools')&&<Button onClick={()=>{setField('');setExpandedField('');setStem(false);setRecommended(false);setSearch('');setSort('schools');setPage(1);}}>Xóa bộ lọc ngành</Button>}
    </div>
    <MoreInfo title="Cách chọn và sắp xếp ngành"><p className="major-sort-note">{sort==='schools'?'Ưu tiên ngành có tại các trường nổi bật theo lĩnh vực, sau đó theo tên ngành. Đây là thứ tự biên tập, không phải bảng xếp hạng chính thức.':sort==='thpt'?'Xếp theo điểm chuẩn THPT trực tiếp /30 cao nhất đã có nguồn năm 2026; ngành chưa có điểm này xếp sau. Không dùng điểm sàn, điểm quy đổi, điểm có trọng số hoặc điểm tổng hợp /100.':sort==='fit'?'Xếp ngành theo chỉ số sở thích Holland, khi bằng nhau ưu tiên trường theo lĩnh vực.':'Xếp các ngành trong từng nhóm theo tên A → Z.'}</p><p>Chọn cả nhóm áp dụng cho toàn bộ ngành trong nhóm, kể cả ngành đang ẩn bởi bộ lọc. Bạn có thể bỏ chọn từng ngành sau đó.</p><p>Các biến thể cùng ngành được gom để chọn một lần. Chương trình, ngôn ngữ và cơ sở đào tạo vẫn được tách riêng khi chọn trường. Chọn ngành chưa tự thêm nguyện vọng.</p>{latest&&<p>Holland {latest.code} chỉ gợi ý sở thích, không đánh giá năng lực hay khả năng trúng tuyển.</p>}</MoreInfo>
    {stem&&<Notice>STEM (khoa học, công nghệ, kỹ thuật, toán và lĩnh vực liên quan) ở đây là <strong>phân nhóm hướng nghiệp do UniGate biên tập</strong>. Việc ngành thuộc bộ lọc không đồng nghĩa được nhận học bổng Nhà nước; đối chiếu ngành, chương trình, trường và điều kiện của chính sách cụ thể trước khi đăng ký.</Notice>}
    <div className="selection-summary panel"><div><strong>Đã chọn {selectedMajors.length} ngành</strong>{selectedChoices.length>0&&<div className="selected-chips">{(showAllSelected?selectedChoices:selectedChoices.slice(0,3)).map(choice=><button key={choice.key} type="button" onClick={()=>toggle(choice.key)} aria-label={`Bỏ chọn ${choice.name}`}>{choice.name} ×</button>)}</div>}{selectedChoices.length>3&&<button type="button" className="text-button selection-toggle" aria-expanded={showAllSelected} onClick={()=>setShowAllSelected(value=>!value)}>{showAllSelected?'Thu gọn':`Xem thêm ${selectedChoices.length-3} ngành`}</button>}</div><Link to="admission-scores" className="button primary">Tiếp: Nhập điểm <ArrowRight size={16}/></Link></div>
    <div className="section-heading"><h2>{latest?'Khám phá nhóm ngành theo Holland':'Khám phá các nhóm ngành'}</h2><span className="caption">{visibleFields.length} nhóm · {matches.length} ngành</span></div>
    {visibleFields.length?<div className="major-field-list">{visibleFields.map(item=>{
      const open=expandedField===item.key;
      const groupChoices=choices.filter(choice=>choice.field===item.key);
      const selectedCount=groupChoices.filter(choice=>selectedMajors.includes(choice.key)).length;
      const allSelected=selectedCount===groupChoices.length;
      return <section className={`major-field ${open?'expanded':''}`} key={item.key}>
        <div className="major-field-header"><h3 className="major-field-heading"><button type="button" className="major-field-toggle" id={`field-toggle-${item.key}`} aria-label={`Nhóm ${item.name}`} aria-expanded={open} aria-controls={`field-choices-${item.key}`} onClick={()=>toggleField(item.key)}>
          <span className="major-field-copy"><span className="major-field-title">{item.name}{item.suggested&&<span className="field-suggestion">Gợi ý Holland</span>}</span><span className="major-field-meta">{item.choices.length} ngành{selectedCount>0?` · Đã chọn ${selectedCount}`:''}</span></span>
          <ChevronRight size={24} className="major-field-chevron" aria-hidden="true"/>
        </button></h3><Button className={`group-choice-button ${allSelected?'selected-button':''}`} aria-label={`${allSelected?'Bỏ chọn':'Chọn'} cả nhóm ${item.name}`} aria-pressed={allSelected} onClick={()=>updateSelectedMajors(toggleMajorGroup(selectedMajors,groupChoices))}>{allSelected?<><Check size={16}/> Bỏ chọn cả nhóm</>:<>Chọn cả nhóm ({groupChoices.length})</>}</Button></div>
        <div id={`field-choices-${item.key}`} role="region" aria-labelledby={`field-toggle-${item.key}`} hidden={!open} className="major-field-content">
          {open&&<><div className="choice-grid">{item.choices.slice((page-1)*pageSize,page*pageSize).map(choice=><article key={choice.key} className={`panel choice-card ${selectedMajors.includes(choice.key)?'selected':''}`}><div className="choice-name"><h3><button type="button" className="text-button" aria-label={`Tìm hiểu ngành ${choice.name}`} onClick={()=>setGuideChoice(choice)}>{choice.name}</button></h3><button type="button" className="icon-button" aria-label={`Thông tin ngành ${choice.name}`} onClick={()=>setGuideChoice(choice)}><Info size={19}/></button></div><p className="caption">{choice.schools.length} trường{choice.fit!==null?` · Sở thích ${choice.fit}/100`:''}</p><ChoiceSchools schools={choice.schools}/>{sort==='thpt'&&<p className="choice-cutoff">{choice.highestThpt?<a href={choice.highestThpt.source} target="_blank" rel="noreferrer" title={choice.highestThpt.programName}>THPT 2026 cao nhất trong dữ liệu: <strong>{choice.highestThpt.value.toLocaleString('vi-VN')}/30 · {choice.highestThpt.universityId}</strong> ↗</a>:'Chưa có điểm chuẩn THPT /30 đối chiếu'}</p>}<Button className={selectedMajors.includes(choice.key)?'selected-button':'full'} aria-pressed={selectedMajors.includes(choice.key)} aria-label={`${selectedMajors.includes(choice.key)?'Bỏ chọn':'Chọn'} ngành ${choice.name}`} onClick={()=>toggle(choice.key)}>{selectedMajors.includes(choice.key)?<><Check size={16}/> Đã chọn</>:'Chọn ngành này'}</Button></article>)}</div>
          {item.choices.length>pageSize&&<div className="pagination"><Button aria-label="Trang ngành trước" disabled={page===1} onClick={()=>setPage(n=>n-1)}><ChevronLeft size={18}/></Button><span>Trang {page} / {Math.ceil(item.choices.length/pageSize)}</span><Button aria-label="Trang ngành sau" disabled={page>=Math.ceil(item.choices.length/pageSize)} onClick={()=>setPage(n=>n+1)}><ChevronRight size={18}/></Button></div>}</>}
        </div>
      </section>;
    })}</div>:<Empty title="Chưa có ngành khớp bộ lọc">Thử tìm bằng tên khác hoặc bỏ bớt bộ lọc.</Empty>}
    {guideChoice&&<MajorGuide key={guideChoice.key} choice={guideChoice} catalog={catalog} selected={selectedMajors.includes(guideChoice.key)} onToggle={()=>toggle(guideChoice.key)} onClose={()=>setGuideChoice(null)}/>}
  </>;
}
