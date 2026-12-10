import React from 'react';
import {ArrowRight,BookOpen,Bookmark,CheckCircle2,Compass,GraduationCap,Newspaper,UserRound} from 'lucide-react';
import {useApp} from './context';
import {Link,PageTitle} from './components';
import {admissionProfileReady} from '../shared/admission-profile.mjs';

export default function Dashboard(){
  const {user,results,wishes,scores,selectedMajors}=useApp();
  const hasScores=admissionProfileReady(scores);
  const steps=[
    {title:'Chọn ngành',to:'explore',Icon:BookOpen,done:selectedMajors.length>0,description:selectedMajors.length?`${selectedMajors.length} ngành đã chọn`:'Tìm ngành bạn quan tâm'},
    {title:'Nhập điểm',to:'admission-scores',Icon:UserRound,done:hasScores,description:hasScores?'Đã lưu hồ sơ điểm':'Điểm thi và phương thức xét tuyển'},
    {title:'Chọn trường',to:'universities',Icon:GraduationCap,done:wishes.length>0,description:wishes.length?`${wishes.length} nguyện vọng đã lưu`:'Xem trường và lưu nguyện vọng'},
  ];
  const next=steps.find(step=>!step.done);
  return <div className="dashboard-simple">
    <PageTitle title={`Chào ${user.name.split(' ').at(-1)} 👋`}>Cùng tìm ngành và trường phù hợp với bạn.</PageTitle>
    <section className="next-action">
      <div><span className="pill">{next?'BƯỚC TIẾP THEO':'KẾ HOẠCH CỦA BẠN'}</span><h2>{next?next.title:'Xem lại nguyện vọng'}</h2><p>{next?next.description:'Sắp xếp những lựa chọn bạn muốn theo đuổi.'}</p><Link to={next?.to||'wishes'} className="button primary">{next?'Tiếp tục':'Mở nguyện vọng'} <ArrowRight size={18}/></Link></div>
      <GraduationCap className="next-action-art" size={128} strokeWidth={1} aria-hidden="true"/>
    </section>
    <section className="simple-journey" aria-label="Lộ trình chọn ngành và trường">{steps.map(({title,to,Icon,done,description},index)=><Link to={to} className="journey-card" key={to}><div className="journey-card-top"><span className="stat-icon"><Icon size={22}/></span><span>{done?<CheckCircle2 size={19} aria-label="Đã hoàn thành"/>:`0${index+1}`}</span></div><h2>{title}</h2><p>{description}</p><ArrowRight size={18}/></Link>)}</section>
    <section className="dashboard-extras" aria-label="Khám phá thêm"><Link to={results.length?'results':'holland'}><Compass size={23}/><div><h2>{results.length?'Kết quả Holland':'Chưa biết chọn ngành nào?'}</h2><p>{results.length?'Xem gợi ý theo sở thích':'Thử bài Holland · 10–15 phút'}</p></div><ArrowRight size={18}/></Link><Link to="news"><Newspaper size={23}/><div><h2>Tin tuyển sinh</h2><p>Cập nhật từ Bộ và các trường</p></div><ArrowRight size={18}/></Link></section>
    {wishes.length>0&&<Link to="wishes" className="text-link"><Bookmark size={17}/> {wishes.length} nguyện vọng đã lưu <ArrowRight size={16}/></Link>}
  </div>;
}
