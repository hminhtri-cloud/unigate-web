import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Eye,
  EyeOff,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { useApp } from './context';
import { api } from './api';
import { Brand, Button, ErrorMessage } from './components';

export default function Auth() {
  const { authenticated, startDemo } = useApp();
  const [register, setRegister] = useState(false);
  const [registerRole, setRegisterRole] = useState('student');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [visible, setVisible] = useState(false);

  async function submit(e, isReg) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (isReg && data.password !== data.confirm) {
      setError('Hai mật khẩu chưa khớp.');
      setBusy(false);
      return;
    }
    const payload = isReg ? { ...data, role: registerRole } : data;
    try {
      const user = await api(`/auth/${isReg ? 'register' : 'login'}`, 'POST', payload);
      await authenticated(user);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ug-auth-shell">
      <aside className="ug-auth-hero">
        <Brand />
        <div className="ug-auth-hero-copy">
          <h1>Chọn đúng ngành, đặt chuẩn nguyện vọng.</h1>
          <p>Dữ liệu 285 trường đại học & cao đẳng toàn quốc, trắc nghiệm Holland và gợi ý theo điểm thi.</p>
          <div className="ug-auth-points">
            <div><Compass size={18} /><span>2 luồng rõ ràng: Tự chọn hoặc Gợi ý tự động</span></div>
            <div><Sparkles size={18} /><span>Xếp thứ tự Vươn tới → Vừa sức → An toàn</span></div>
            <div><Users size={18} /><span>Kết nối Cố vấn THPT & kho đề ôn thi</span></div>
          </div>
        </div>
        <div className="ug-auth-hero-foot">UniGate · Học sinh · Cố vấn THPT · Quản trị</div>
      </aside>

      <main className="ug-auth-form-side">
        <div className="ug-auth-card">
          <div className="ug-auth-tabs" role="tablist">
            <button type="button" role="tab" aria-selected={!register} className={!register ? 'active' : ''} onClick={() => { setRegister(false); setError(''); }}>
              Đăng nhập
            </button>
            <button type="button" role="tab" aria-selected={register} className={register ? 'active' : ''} onClick={() => { setRegister(true); setError(''); }}>
              Đăng ký
            </button>
          </div>

          {!register ? (
            <form onSubmit={(e) => submit(e, false)}>
              <h2>Chào mừng trở lại</h2>
              <label>Email<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="ban@example.com" /></label>
              <label>Mật khẩu
                <div className="password-field">
                  <input name="password" type={visible ? 'text' : 'password'} autoComplete="current-password" required minLength={1} maxLength={128} placeholder="••••••••" />
                  <button type="button" aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button>
                </div>
              </label>
              <ErrorMessage>{error}</ErrorMessage>
              <Button className="primary full" busy={busy}>Đăng nhập <ArrowRight size={16} /></Button>
            </form>
          ) : (
            <form onSubmit={(e) => submit(e, true)}>
              <h2>Tạo tài khoản</h2>
              <div className="auth-role-picker" role="radiogroup" aria-label="Loại tài khoản">
                <button type="button" className={registerRole === 'student' ? 'active' : ''} aria-pressed={registerRole === 'student'} onClick={() => setRegisterRole('student')}>
                  <GraduationCap size={15} /> Học sinh
                </button>
                <button type="button" className={registerRole === 'counselor' ? 'active' : ''} aria-pressed={registerRole === 'counselor'} onClick={() => setRegisterRole('counselor')}>
                  <Users size={15} /> Cố vấn THPT
                </button>
              </div>
              <label>Họ và tên<input name="name" autoComplete="name" required minLength={2} maxLength={80} placeholder={registerRole === 'counselor' ? 'Cô Trần Thảo Vy' : 'Nguyễn Minh Anh'} /></label>
              {registerRole === 'counselor' && (
                <label>Trường THPT<input name="school" required minLength={2} maxLength={120} placeholder="THPT Chuyên Lê Hồng Phong" /></label>
              )}
              <label>Email<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="ban@example.com" /></label>
              <label>Mật khẩu
                <div className="password-field">
                  <input name="password" type={visible ? 'text' : 'password'} autoComplete="new-password" required minLength={8} maxLength={128} placeholder="Tối thiểu 8 ký tự" />
                  <button type="button" aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button>
                </div>
              </label>
              <label>Xác nhận mật khẩu<input name="confirm" type="password" autoComplete="new-password" required minLength={8} maxLength={128} placeholder="Nhập lại mật khẩu" /></label>
              <ErrorMessage>{error}</ErrorMessage>
              <Button className="primary full" busy={busy}>Tạo tài khoản <ArrowRight size={16} /></Button>
            </form>
          )}

          <div className="ug-auth-demo-box">
            <span>Dùng thử nhanh 3 giao diện</span>
            <div className="ug-auth-demo-grid">
              <Button type="button" onClick={() => startDemo('student')}>
                <GraduationCap size={16} /> Học sinh
              </Button>
              <Button type="button" onClick={() => startDemo('counselor')}>
                <Users size={16} /> Cố vấn
              </Button>
              <Button type="button" onClick={() => startDemo('admin')}>
                <ShieldCheck size={16} /> Quản trị
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
