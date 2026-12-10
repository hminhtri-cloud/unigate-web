import React,{useEffect,useState} from 'react';
import { Bookmark,BookOpen,CheckCircle2,Compass,Database,GitCompareArrows,GraduationCap,LayoutDashboard,LogOut,Menu,Newspaper,PanelLeftClose,Settings,UserRound,ChartNoAxesCombined,X,AlertCircle } from 'lucide-react';
import { useApp } from './context';
import { Brand,Button,Empty,Link } from './components';
import Auth from './Auth';
import Dashboard from './Dashboard';
import Holland from './Holland';
import News from './News';
import Results from './Results';
import Explore,{Universities,Sources} from './Explore';
import {ChooseMajors,ChooseUniversities} from './Choose';
import {Compare,Wishes} from './Planning';
import {Profile,Scores} from './Account';
const nav=[['','Tổng quan',LayoutDashboard],['explore','Chọn ngành',BookOpen],['admission-scores','Điểm & phương thức',UserRound],['universities','Chọn trường',GraduationCap],['wishes','Nguyện vọng',Bookmark],['news','Tin tuyển sinh',Newspaper],['holland','Khám phá bản thân',Compass],['results','Kết quả Holland',ChartNoAxesCombined],['compare','So sánh lựa chọn',GitCompareArrows],['lookup','Tra cứu chương trình chi tiết',BookOpen]];
function useRoute(){const [hash,setHash]=useState(window.location.hash);useEffect(()=>{const change=()=>{setHash(window.location.hash);window.scrollTo(0,0);};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change);},[]);const [path,query]=hash.replace(/^#\/?/,'').split('?');return {path:path||'',params:new URLSearchParams(query),hash};}
export default function App(){
  const app=useApp(),{path,params,hash}=useRoute(),[mobile,setMobile]=useState(false),[loggingOut,setLoggingOut]=useState(false);
  useEffect(()=>{setMobile(false);document.title=`${nav.find(([key])=>key===path)?.[1]||'UniGate'} · UniGate`;},[path]);
  if(!app.ready)return <div className="startup"><Brand/><div className="loader"/><p>Đang mở cánh cửa tương lai…</p></div>;
  if(app.error)return <div className="startup"><Brand/><h2>Chưa thể kết nối UniGate</h2><p role="alert">{app.error}</p><Button className="primary" onClick={app.initialize}>Kết nối lại</Button></div>;
  if(!app.user)return <><Auth/>{app.toast&&<div className={`toast ${app.toast.type}`} role="status">{app.toast.message}</div>}</>;
  const routes={'':<Dashboard/>,news:<News/>,holland:<Holland/>,results:<Results/>,explore:<ChooseMajors key={hash} params={params}/>,universities:<ChooseUniversities key={hash} params={params}/>,lookup:<Explore key={hash} params={params}/>, 'school-directory':<Universities/>,wishes:<Wishes/>,compare:<Compare/>,scores:<Scores/>, 'admission-scores':<Scores key={hash} admissionsStep/>,profile:<Profile/>,sources:<Sources/>};
  const navItem=([key,label,Icon])=><Link key={key} to={key} onClick={()=>setMobile(false)} aria-current={path===key?'page':undefined} className={path===key?'active':''}><Icon size={19}/><span>{label}</span>{key==='wishes'&&app.wishes.length>0&&<small>{app.wishes.length}</small>}{key==='compare'&&app.compare.length>0&&<small>{app.compare.length}</small>}</Link>;
  return <div className="app-shell"><a className="skip-link" href="#main-content" onClick={e=>{e.preventDefault();document.getElementById('main-content')?.focus();}}>Bỏ qua điều hướng</a>{mobile&&<button className="sidebar-backdrop" aria-label="Đóng menu" onClick={()=>setMobile(false)}/>}
    <aside className={`sidebar ${mobile?'open':''}`}><div className="sidebar-brand"><Brand/><button className="icon-button mobile-only" aria-label="Đóng menu" onClick={()=>setMobile(false)}><PanelLeftClose/></button></div><nav aria-label="Điều hướng chính">{nav.slice(0,6).map(navItem)}<details className="nav-more" key={path} open={nav.slice(6).some(([key])=>key===path)}><summary>Khám phá thêm</summary>{nav.slice(6).map(navItem)}</details></nav><div className="sidebar-bottom"><Link to="sources" onClick={()=>setMobile(false)} className={path==='sources'?'active':''}><Database size={18}/> Nguồn dữ liệu</Link><Link to="profile" onClick={()=>setMobile(false)} className={path==='profile'?'active':''}><Settings size={18}/> Tài khoản</Link></div></aside>
    <div className="workspace"><header className="topbar"><div><button className="icon-button mobile-only" aria-label="Mở menu" onClick={()=>setMobile(true)}><Menu/></button><span>UniGate</span></div><div className="topbar-actions"><Link to="profile" className="user-chip"><span className="avatar">{app.user.name.trim()[0].toUpperCase()}</span><span>{app.user.name}</span></Link><button className="icon-button" disabled={loggingOut} aria-label="Đăng xuất" onClick={async()=>{setLoggingOut(true);try{await app.logout();}catch(e){app.notify(e.message,'error');}finally{setLoggingOut(false);}}}><LogOut size={18}/></button></div></header>
    <main id="main-content" tabIndex={-1}>{routes[path]||<Empty title="Trang này chưa tồn tại" action={<Link className="button primary" to="">Về tổng quan</Link>}>Chọn một mục trong menu để tiếp tục.</Empty>}</main><footer className="footer"><span>UniGate</span><Link to="sources">Nguồn dữ liệu</Link></footer></div>
    {app.toast&&<div className={`toast ${app.toast.type}`} key={app.toast.id} role="status">{app.toast.type==='error'?<AlertCircle size={19}/>:<CheckCircle2 size={19}/>} {app.toast.message}</div>}</div>;
}
