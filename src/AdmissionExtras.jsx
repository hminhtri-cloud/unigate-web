import React from 'react';
import {Plus,Trash2} from 'lucide-react';
import {Button,MoreInfo} from './components';
import {awardLevels,awardPrizes,certificateTypes,normalizeAdmissionExtras,priorityAreas,priorityGroups,schoolPriorityLists,hasAdmissionExtras} from '../shared/admission-extras.mjs';
import './admission-extras.css';

const options=items=>Object.entries(items).map(([value,label])=><option value={value} key={value}>{label}</option>);
export default function AdmissionExtras({value,onChange}){
  const e=normalizeAdmissionExtras(value);
  const update=(key,next)=>onChange({...e,[key]:next});
  const changePriority=(key,value)=>update('priority',{...e.priority,[key]:value});
  const changeSchool=(key,value)=>update('school',{...e.school,[key]:value});
  const changeRow=(key,index,patch)=>update(key,e[key].map((row,i)=>i===index?{...row,...patch}:row));
  const remove=(key,index)=>update(key,e[key].filter((_,i)=>i!==index));
  return <details className="panel admission-extras">
    <summary>Ưu tiên & thành tích <span>{hasAdmissionExtras(e)?'Đã có thông tin · Bấm để xem/sửa':'Khu vực · IELTS · Học sinh giỏi · Trường THPT'}</span></summary>
    <div className="admission-extras-content">
      <p className="extras-note">Lưu thông tin để đối chiếu từng trường; chưa cộng vào tổng điểm thi.</p>
      <section className="extras-section"><h3>Diện ưu tiên</h3><div className="extras-grid">
        <label>Khu vực ưu tiên<select aria-label="Khu vực ưu tiên" value={e.priority.area} onChange={event=>changePriority('area',event.target.value)}>{options(priorityAreas)}</select></label>
        <label>Nhóm đối tượng ưu tiên<select aria-label="Nhóm đối tượng ưu tiên" value={e.priority.group} onChange={event=>changePriority('group',event.target.value)}>{options(priorityGroups)}</select></label>
        <label className="extras-wide">Diện ưu tiên cụ thể<input value={e.priority.description} maxLength={250} onChange={event=>changePriority('description',event.target.value)} placeholder="Ví dụ: con thương binh; ghi rõ mối quan hệ và diện được xác nhận"/></label>
      </div><MoreInfo title="Chưa biết mình thuộc nhóm nào?"><p>Chọn “Chưa xác định” và ghi rõ diện của bạn. Việc có người thân là thương binh chưa đủ để tự suy ra nhóm ưu tiên; cần đúng đối tượng và giấy tờ theo quy chế. Khu vực ưu tiên không tự lấy từ nơi đang cư trú.</p></MoreInfo></section>
      <section className="extras-section"><div className="section-heading"><h3>Chứng chỉ ngoại ngữ</h3><Button type="button" disabled={e.certificates.length>=10} onClick={()=>update('certificates',[...e.certificates,{type:'ielts-academic',name:'',score:'',issuedOn:''}])}><Plus size={16}/> Thêm chứng chỉ</Button></div>
        {e.certificates.map((c,index)=>{const type=certificateTypes[c.type];return <fieldset className="extras-record" key={index}><legend>Chứng chỉ {index+1}</legend><div className="extras-grid">
          <label>Loại chứng chỉ<select aria-label={`Loại chứng chỉ ${index+1}`} value={c.type} onChange={event=>changeRow('certificates',index,{type:event.target.value,score:'',name:''})}>{Object.entries(certificateTypes).map(([key,type])=><option value={key} key={key}>{type.label}</option>)}</select></label>
          {c.type==='other'&&<label>Tên chứng chỉ<input aria-label={`Tên chứng chỉ ${index+1}`} required maxLength={100} value={c.name} onChange={event=>changeRow('certificates',index,{name:event.target.value})} placeholder="Ví dụ: JLPT"/></label>}
          <label>Điểm / kết quả<input aria-label={`Điểm chứng chỉ ${index+1}`} type={c.type==='other'?'text':'number'} required min={type.min} max={type.max} step={type.step} maxLength={40} value={c.score} onChange={event=>changeRow('certificates',index,{score:event.target.value})} placeholder={c.type.startsWith('ielts')?'Ví dụ: 7.5':c.type==='other'?'Ví dụ: N2':`Thang ${type.max}`}/></label>
          <label>Ngày cấp (nếu có)<input aria-label={`Ngày cấp chứng chỉ ${index+1}`} type="date" value={c.issuedOn} onChange={event=>changeRow('certificates',index,{issuedOn:event.target.value})}/></label>
        </div><Button type="button" aria-label={`Xóa chứng chỉ ${index+1}`} onClick={()=>remove('certificates',index)}><Trash2 size={15}/> Xóa</Button></fieldset>;})}
      </section>
      <section className="extras-section"><div className="section-heading"><h3>Giải thưởng & học sinh giỏi</h3><Button type="button" disabled={e.awards.length>=10} onClick={()=>update('awards',[...e.awards,{level:'province',prize:'first',subject:'',competition:'',year:2026}])}><Plus size={16}/> Thêm giải thưởng</Button></div>
        {e.awards.map((a,index)=><fieldset className="extras-record" key={index}><legend>Giải thưởng {index+1}</legend><div className="extras-grid">
          <label>Cấp giải<select aria-label={`Cấp giải ${index+1}`} value={a.level} onChange={event=>changeRow('awards',index,{level:event.target.value})}>{options(awardLevels)}</select></label>
          <label>Giải đạt được<select aria-label={`Giải đạt được ${index+1}`} value={a.prize} onChange={event=>changeRow('awards',index,{prize:event.target.value})}>{options(awardPrizes)}</select></label>
          <label>Môn / lĩnh vực<input aria-label={`Môn hoặc lĩnh vực giải ${index+1}`} required maxLength={100} value={a.subject} onChange={event=>changeRow('awards',index,{subject:event.target.value})} placeholder="Ví dụ: Tin học"/></label>
          <label>Năm đạt giải<input aria-label={`Năm đạt giải ${index+1}`} type="number" min="1950" max="2100" required value={a.year} onChange={event=>changeRow('awards',index,{year:event.target.value===''?'':Number(event.target.value)})}/></label>
          <label className="extras-wide">Tên kỳ thi / cuộc thi<input aria-label={`Tên cuộc thi ${index+1}`} maxLength={150} value={a.competition} onChange={event=>changeRow('awards',index,{competition:event.target.value})} placeholder="Ví dụ: Kỳ thi chọn học sinh giỏi quốc gia"/></label>
        </div><Button type="button" aria-label={`Xóa giải thưởng ${index+1}`} onClick={()=>remove('awards',index)}><Trash2 size={15}/> Xóa</Button></fieldset>)}
      </section>
      <section className="extras-section"><h3>Trường THPT & diện ưu tiên của trường</h3><div className="extras-grid">
        <label>Trường THPT trong hồ sơ xét tuyển<input value={e.school.name} required={!['unknown','none'].includes(e.school.priorityList)} maxLength={150} onChange={event=>changeSchool('name',event.target.value)} placeholder="Tên trường đã theo học"/></label>
        <label>Tỉnh / thành của trường THPT<input value={e.school.province} maxLength={100} onChange={event=>changeSchool('province',event.target.value)} placeholder="Ví dụ: TP. Hồ Chí Minh"/></label>
        <label>Mã trường THPT (nếu có)<input value={e.school.code} maxLength={40} onChange={event=>changeSchool('code',event.target.value)}/></label>
        <label>Danh sách trường ưu tiên<select aria-label="Danh sách trường ưu tiên" value={e.school.priorityList} onChange={event=>update('school',{...e.school,priorityList:event.target.value,listName:''})}>{options(schoolPriorityLists)}</select></label>
        {e.school.priorityList==='other'&&<label>Tên danh sách ưu tiên<input value={e.school.listName} required maxLength={150} onChange={event=>changeSchool('listName',event.target.value)}/></label>}
        {!['unknown','none'].includes(e.school.priorityList)&&<label>Năm tuyển sinh của danh sách<input type="number" min="1950" max="2100" required value={e.school.listYear} onChange={event=>changeSchool('listYear',event.target.value===''?'':Number(event.target.value))}/></label>}
      </div><MoreInfo title="Cách dùng diện trường, chứng chỉ và giải thưởng"><p>Danh sách 149 trường được ghi nhận theo khai báo, chưa tự xác nhận trường của bạn thuộc danh sách còn áp dụng trong năm đã chọn. Đây không phải điểm ưu tiên khu vực.</p><p>IELTS có thể được dùng để quy đổi ngoại ngữ, xét kết hợp hoặc cộng điểm; giải học sinh giỏi có thể thuộc diện tuyển thẳng, ưu tiên xét tuyển hoặc điểm thưởng. Tùy từng trường và phương thức, không cộng dồn mặc định hoặc coi là đã đủ điều kiện.</p></MoreInfo></section>
      <label>Ghi chú xét tuyển khác<textarea rows={3} maxLength={500} value={e.notes} onChange={event=>update('notes',event.target.value)} placeholder="Diện ưu tiên, thành tích hoặc quy định điểm cộng khác cần đối chiếu…"/></label>
    </div>
  </details>;
}
