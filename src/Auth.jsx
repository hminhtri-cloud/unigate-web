import React,{useState} from 'react';
import { ArrowRight,BookOpen,GraduationCap,Eye,EyeOff } from 'lucide-react';
import { useApp } from './context';
import { api } from './api';
import { Brand,Button,ErrorMessage } from './components';
export default function Auth() {
  const {authenticated}=useApp();
  const [register,setRegister]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[visible,setVisible]=useState(false);
  async function submit(e){e.preventDefault();setBusy(true);setError('');const data=Object.fromEntries(new FormData(e.currentTarget));
    if(register&&data.password!==data.confirm){setError('Hai mật khẩu chưa khớp.');setBusy(false);return;}
    try{const user=await api(`/auth/${register?'register':'login'}`,'POST',data);await authenticated(user);}catch(e){setError(e.message);}finally{setBusy(false);}}
  return <div className="auth-page"><section className="auth-story"><Brand/><div className="story-content"><h1>Chọn ngành.<br/><em>Tìm trường phù hợp.</em></h1><p>Kế hoạch đại học của bạn, bắt đầu từ đây.</p><div className="story-features"><div><BookOpen/><span>Tìm ngành theo sở thích</span></div><div><GraduationCap/><span>Chọn trường theo hồ sơ điểm</span></div></div></div><div className="decor-orbit" aria-hidden="true"/></section>
    <section className="auth-form-wrap"><div className="auth-form"><h2>{register?'Tạo tài khoản':'Chào mừng trở lại'}</h2><div className="auth-tabs"><button className={!register?'active':''} onClick={()=>{setRegister(false);setError('');}}>Đăng nhập</button><button className={register?'active':''} onClick={()=>{setRegister(true);setError('');}}>Tạo tài khoản</button></div><form onSubmit={submit} key={register?'register':'login'}>
      {register&&<label>Họ và tên<input name="name" autoComplete="name" required minLength={2} maxLength={80} placeholder="Nguyễn Minh Anh"/></label>}
      <label>Email<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="ban@example.com"/></label>
      <label>Mật khẩu<div className="password-field"><input name="password" type={visible?'text':'password'} autoComplete={register?'new-password':'current-password'} required minLength={register?8:1} maxLength={128} placeholder={register?'Ít nhất 8 ký tự':'Nhập mật khẩu của bạn'}/><button type="button" aria-label={visible?'Ẩn mật khẩu':'Hiện mật khẩu'} onClick={()=>setVisible(!visible)}>{visible?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label>
      {register&&<label>Nhập lại mật khẩu<input name="confirm" type="password" autoComplete="new-password" required minLength={8} maxLength={128}/></label>}
      <ErrorMessage>{error}</ErrorMessage><Button className="primary full" busy={busy}>{register?'Tạo tài khoản':'Đăng nhập'}<ArrowRight size={18}/></Button></form></div></section></div>;
}
