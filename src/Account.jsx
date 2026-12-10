import React,{useState} from 'react';
import { ArrowRight,BookOpen,Save,ShieldCheck,UserRound } from 'lucide-react';
import { useApp } from './context';
import { api } from './api';
import { Button,ChoiceSteps,Empty,ErrorMessage,Link,MoreInfo,PageTitle } from './components';
import { subjects,combinationScores } from '../shared/domain.mjs';
import {admissionProfileReady,conflictsWithExamSubjects,otherExams,studentProfileSummary} from '../shared/admission-profile.mjs';
import AdmissionExtras from './AdmissionExtras';
import {admissionExtrasSummary,hasAdmissionExtras,normalizeAdmissionExtras} from '../shared/admission-extras.mjs';
export function Scores({admissionsStep=false}){
  const {scores,setScores,notify,selectedMajors}=useApp();
  const continueToSchools=admissionsStep&&selectedMajors.length>0;
  const saved=scores.admissionProfile;
  const [useThpt,setUseThpt]=useState(saved?!!saved.examSubjects.length:true);
  const [examSubjects,setExamSubjects]=useState(saved?.examSubjects.length?saved.examSubjects:['math','literature',...Object.keys(scores.subjects).filter(k=>!['math','literature'].includes(k)).slice(0,2)]);
  const [values,setValues]=useState(Object.fromEntries(Object.keys(subjects).map(k=>[k,scores.subjects[k]??''])));
  const [dgnl,setDgnl]=useState(scores.dgnl??''),[extra,setExtra]=useState(Object.fromEntries(Object.keys(otherExams).map(k=>[k,saved?.otherScores?.[k]??''])));
  const [busy,setBusy]=useState(false),[error,setError]=useState('');
  const [extras,setExtras]=useState(()=>normalizeAdmissionExtras(saved?.extras));
  const hasExtras=hasAdmissionExtras(extras);
  const selected=useThpt?examSubjects:[];
  const entered=Object.fromEntries(selected.filter(k=>values[k]!=='').map(k=>[k,Number(values[k])]));
  const body={subjects:entered,dgnl:dgnl===''?null:Number(dgnl),admissionProfile:{confirmed:true,examSubjects:selected,otherScores:Object.fromEntries(Object.entries(extra).filter(([,v])=>v!=='').map(([k,v])=>[k,Number(v)])),...((hasExtras||saved?.extras)?{extras}:{})}};
  const preview=combinationScores(entered);
  const dirty=!saved?.confirmed||selected.length!==saved.examSubjects.length||selected.some(k=>!saved.examSubjects.includes(k))||Object.keys(subjects).some(k=>entered[k]!==scores.subjects[k])||body.dgnl!==scores.dgnl||Object.keys(otherExams).some(k=>body.admissionProfile.otherScores[k]!==saved.otherScores?.[k])||JSON.stringify(extras)!==JSON.stringify(normalizeAdmissionExtras(saved?.extras));
  function toggleSubject(key){setExamSubjects(current=>current.includes(key)?current.filter(k=>k!==key):current.length<4?[...current,key]:current);}
  async function save(e){
    e.preventDefault();setError('');
    if(useThpt&&(selected.length!==4||Object.keys(entered).length!==4)){setError('Chọn đúng 4 môn thi (Toán, Ngữ văn và 2 môn tự chọn), rồi nhập đủ điểm của 4 môn.');return;}
    if(!admissionProfileReady(body)&&!hasExtras){setError('Nhập điểm cho ít nhất một phương thức hoặc bổ sung thông tin ưu tiên, thành tích.');return;}
    setBusy(true);try{const result=await api('/scores','PUT',body);setScores(result);setExtras(normalizeAdmissionExtras(result.admissionProfile?.extras));notify(admissionProfileReady(result)?'Đã lưu điểm, môn thi, tổ hợp và hồ sơ xét tuyển.':'Đã lưu ưu tiên & thành tích. Bổ sung điểm thi khi có để chọn trường.');if(continueToSchools&&admissionProfileReady(result))window.location.hash='#/universities';}catch(e){setError(e.message);}finally{setBusy(false);}
  }
  return <><PageTitle title="Điểm & phương thức xét tuyển">Nhập điểm thi bạn có để tìm trường phù hợp.</PageTitle>
    <ChoiceSteps step={2}/>
    <form onSubmit={save} onInvalidCapture={event=>event.target.closest('details')?.setAttribute('open','')}>
      <div className="scores-layout"><section className="panel"><h2><BookOpen size={21}/> Điểm thi THPT</h2>
        <label className="checkbox-label score-check"><input type="checkbox" checked={useThpt} onChange={e=>setUseThpt(e.target.checked)}/> Tôi dùng kết quả thi THPT</label>
        {useThpt&&<><p className="muted">Toán, Ngữ văn và 2 môn tự chọn.</p>
          <fieldset className="exam-subjects"><legend>Môn thi của bạn · đã chọn {selected.length}/4</legend>{Object.entries(subjects).map(([key,name])=><label className="score-check" key={key}><input type="checkbox" aria-label={`Thi ${name}`} checked={selected.includes(key)} disabled={['math','literature'].includes(key)||(!selected.includes(key)&&selected.length>=4)||conflictsWithExamSubjects(key,selected)} onChange={()=>toggleSubject(key)}/>{name}{['math','literature'].includes(key)?' · bắt buộc':''}</label>)}</fieldset>
          <div className="subject-inputs">{selected.map(key=><label key={key}>{subjects[key]}<input type="number" min="0" max="10" step="0.01" required value={values[key]} onChange={e=>setValues(v=>({...v,[key]:e.target.value}))} placeholder="Điểm thi /10"/></label>)}</div></>}
        {!useThpt&&<p className="caption">Bạn có thể lọc bằng các kỳ thi khác bên dưới; không sử dụng tổ hợp điểm THPT.</p>}
      </section><section className="panel"><h2>Tổ hợp của bạn</h2><p className="muted">Tổng 3 môn, chưa cộng ưu tiên hoặc quy đổi.</p>
        {preview.length?<div className="combination-list">{preview.map(c=><div key={c.code}><div><strong>{c.code}</strong><small>{c.subjects.map(k=>subjects[k]).join(' · ')}</small></div><b>{c.total.toFixed(2)}<small>/30</small></b></div>)}</div>:<Empty title="Chưa có tổ hợp THPT">Chọn môn thi và nhập đủ điểm để xem các tổ hợp nhận diện được.</Empty>}
      </section></div>
      <details className="panel other-exams" open={!useThpt||dgnl!==''||Object.values(extra).some(value=>value!=='')}><summary>Điểm các kỳ thi khác <span>ĐGNL · HSA · TSA · SAT</span></summary><div className="other-exams-content"><p>Chỉ nhập kỳ thi bạn đã có điểm.</p>
        <div className="other-exam-inputs"><label>Điểm ĐGNL ĐHQG-HCM (thang 1200)<input type="number" min="0" max="1200" step="0.01" value={dgnl} onChange={e=>setDgnl(e.target.value)} placeholder="Chưa có điểm"/></label>
          {Object.entries(otherExams).map(([key,exam])=><label key={key}>{exam.label} (thang {exam.scale})<input type="number" min="0" max={exam.scale} step="0.01" value={extra[key]} onChange={e=>setExtra(v=>({...v,[key]:e.target.value}))} placeholder="Chưa có điểm"/></label>)}
        </div>
        <MoreInfo title="Lưu ý về phương thức xét tuyển"><p>ĐGNL ĐHQG-HCM, HSA, TSA và SAT là các kỳ thi khác nhau. Không tự quy đổi giữa các kỳ thi hoặc xem có ĐGNL là đã đủ điều kiện của phương thức tổng hợp/kết hợp.</p></MoreInfo>
      </div></details>
      <AdmissionExtras value={extras} onChange={setExtras}/>
      <ErrorMessage>{error}</ErrorMessage><div className="button-row"><Button type="submit" className="primary" busy={busy}><Save size={17}/>{continueToSchools&&admissionProfileReady(body)?'Lưu hồ sơ & Chọn trường':hasExtras?'Lưu hồ sơ':'Lưu điểm'}</Button>{dirty&&<span className="caption">Có thay đổi chưa lưu</span>}{admissionProfileReady(scores)&&!dirty&&(!selectedMajors.length?<Link to="explore" className="button">Đến Chọn ngành <ArrowRight size={16}/></Link>:!admissionsStep&&<Link to="universities" className="button">Đến Chọn trường <ArrowRight size={16}/></Link>)}</div>
    </form>
    {admissionProfileReady(scores)&&<p className="caption saved-admission-profile">Hồ sơ đã lưu: {studentProfileSummary(scores)}.</p>}
    {hasAdmissionExtras(scores.admissionProfile?.extras)&&<MoreInfo title="Ưu tiên & thành tích đã lưu" className="saved-admission-extras"><ul>{admissionExtrasSummary(scores.admissionProfile.extras).map((item,index)=><li key={index}>{item}</li>)}</ul><p>Thông tin tự khai · Chưa quy đổi thành điểm xét tuyển.</p></MoreInfo>}
  </>;
}
export function Profile(){
  const {user,setUser,notify}=useApp(),[busy,setBusy]=useState(false),[passwordBusy,setPasswordBusy]=useState(false),[error,setError]=useState(''),[passwordError,setPasswordError]=useState('');
  async function save(e){e.preventDefault();setBusy(true);setError('');const body=Object.fromEntries(new FormData(e.currentTarget));try{setUser(await api('/me','PUT',body));notify('Đã cập nhật hồ sơ.');}catch(e){setError(e.message);}finally{setBusy(false);}}
  async function changePassword(e){e.preventDefault();const form=e.currentTarget,body=Object.fromEntries(new FormData(form));setPasswordError('');if(body.newPassword!==body.confirm){setPasswordError('Mật khẩu xác nhận chưa khớp.');return;}setPasswordBusy(true);try{await api('/me/password','PUT',body);form.reset();notify('Đã đổi mật khẩu. Các phiên đăng nhập cũ đã kết thúc.');}catch(e){setPasswordError(e.message);}finally{setPasswordBusy(false);}}
  return <><PageTitle title="Một chút thông tin về bạn" eyebrow="HỒ SƠ & TÀI KHOẢN">Cập nhật hồ sơ và quản lý mật khẩu đăng nhập.</PageTitle><div className="dashboard-columns"><section className="panel"><div className="profile-heading"><span className="avatar big">{user.name.trim()[0].toUpperCase()}</span><div><h2>{user.name}</h2><p className="muted">{user.email}</p></div></div><form onSubmit={save}><label>Họ và tên<input name="name" required minLength={2} maxLength={80} defaultValue={user.name}/></label><label>Trường THPT<input name="school" maxLength={120} defaultValue={user.school} placeholder="Tên trường bạn đang học"/></label><label>Lớp<select name="grade" defaultValue={user.grade}><option value="10">Lớp 10</option><option value="11">Lớp 11</option><option value="12">Lớp 12</option><option value="other">Đã tốt nghiệp / khác</option></select></label><ErrorMessage>{error}</ErrorMessage><Button className="primary" busy={busy}><UserRound size={17}/> Cập nhật hồ sơ</Button></form></section><section className="panel"><h2><ShieldCheck size={22}/> Đổi mật khẩu</h2><p className="muted">Mật khẩu tối thiểu 8 ký tự, tối đa 128 ký tự.</p><form onSubmit={changePassword}><label>Mật khẩu hiện tại<input type="password" name="currentPassword" required autoComplete="current-password" maxLength={128}/></label><label>Mật khẩu mới<input type="password" name="newPassword" required minLength={8} maxLength={128} autoComplete="new-password"/></label><label>Nhập lại mật khẩu mới<input type="password" name="confirm" required minLength={8} maxLength={128} autoComplete="new-password"/></label><ErrorMessage>{passwordError}</ErrorMessage><Button busy={passwordBusy}>Đổi mật khẩu</Button></form></section></div></>;
}
