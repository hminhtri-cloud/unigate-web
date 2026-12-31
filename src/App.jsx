import React, { useEffect, useState } from 'react';
import {
  Activity,
  AlertCircle,
  Bell,
  Bookmark,
  BookOpen,
  Building2,
  Calculator,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Compass,
  Database,
  FileText,
  GitCompareArrows,
  GraduationCap,
  Home,
  KeyRound,
  LogOut,
  MapPin,
  Menu,
  MessageSquareText,
  Moon,
  Newspaper,
  Search,
  Sparkles,
  Sun,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import { useApp } from './context';
import { Brand, Button, Empty, Link } from './components';
import Auth from './Auth';
import Dashboard from './Dashboard';
import Holland from './Holland';
import News from './News';
import Explore, { Sources, Universities } from './Explore';
import { ChooseMajors, ChooseUniversities } from './Choose';
import { Compare, Wishes } from './Planning';
import { Profile, Scores } from './Account';
import ExamTools from './ExamTools';
import Insights from './Insights';
import SchoolPage from './SchoolPage';
import SmartSuggestions from './SmartSuggestions';
import { SharedCompareView, SharedPlanView } from './SharedViews';
import AdminPortal from './AdminPortal';
import CounselorPortal from './CounselorPortal';
import StudentCounselor from './StudentCounselor';
import { ROLE_LABELS } from '../shared/roles-demo.mjs';

const studentPrimary = [
  ['', 'Trang chủ', Home],
  ['holland', '1. Tính cách', Compass],
  ['explore', '2. Chọn ngành', BookOpen],
  ['admission-scores', '3. Nhập điểm', UserRound],
  ['suggestions', '4. Gợi ý trường', Sparkles],
  ['wishes', 'Nguyện vọng', Bookmark],
  ['student-counselor', 'Cố vấn', MessageSquareText],
  ['news', 'Tin tức', Newspaper],
];

const studentMore = [
  ['universities', 'Xem theo từng trường', GraduationCap],
  ['compare', 'So sánh', GitCompareArrows],
  ['tools', 'Công cụ mùa thi', Calculator],
  ['insights', 'Bản đồ trường', MapPin],
  ['lookup', 'Tra cứu ngành', Search],
];

const counselorPrimary = [
  ['counselor', 'Tổng quan', Home],
  ['counselor-classes', 'Lớp học', KeyRound],
  ['counselor-students', 'Học sinh', Users],
  ['counselor-messages', 'Hỏi đáp', MessageSquareText],
  ['counselor-appointments', 'Lịch hẹn', CalendarClock],
  ['counselor-exams', 'Kho đề thi', FileText],
];

const counselorMore = [
  ['counselor-announcements', 'Thông báo', Bell],
  ['news', 'Tin tuyển sinh', Newspaper],
  ['lookup', 'Tra cứu ngành', Search],
];

const adminPrimary = [
  ['admin', 'Tổng quan', Activity],
  ['admin-universities', 'Trường ĐH', Building2],
  ['admin-majors', 'Ngành & Điểm', Database],
  ['admin-content', 'Tin & Mốc thi', CalendarClock],
  ['admin-users', 'Tài khoản', Users],
  ['admin-logs', 'Nhật ký', ClipboardList],
];

const adminMore = [
  ['sources', 'Nguồn dữ liệu', BookOpen],
];

function useRoute() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const change = () => {
      setHash(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  const [path, query] = hash.replace(/^#\/?/, '').split('?');
  return { path: path || '', params: new URLSearchParams(query), hash };
}

export default function App() {
  const app = useApp();
  const { path, params, hash } = useRoute();
  const [mobile, setMobile] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    try { return localStorage.getItem('unigate-theme') === 'dark'; } catch { return false; }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('ug-dark', darkMode);
    try { localStorage.setItem('unigate-theme', darkMode ? 'dark' : 'light'); } catch {}
  }, [darkMode]);

  const role = app.user?.role || 'student';
  const primaryNav = role === 'admin' ? adminPrimary : role === 'counselor' ? counselorPrimary : studentPrimary;
  const moreNav = role === 'admin' ? adminMore : role === 'counselor' ? counselorMore : studentMore;
  const allNav = [...primaryNav, ...moreNav];

  const extraTitles = {
    school: 'Thông tin trường',
    'shared-plan': 'Nguyện vọng chia sẻ',
    'shared-compare': 'So sánh chia sẻ',
    sources: 'Nguồn dữ liệu',
    profile: 'Tài khoản',
    results: 'Kết quả Holland',
    scores: 'Nhập điểm',
  };
  const currentTitle = allNav.find(([key]) => key === path)?.[1] || extraTitles[path] || 'UniGate';
  const moreHasActive = moreNav.some(([key]) => key === path || (key === 'holland' && path === 'results'));

  useEffect(() => {
    setMobile(false);
    document.title = `${currentTitle} · UniGate`;
  }, [path, currentTitle]);

  if (!app.ready) return <div className="startup"><Brand /><div className="loader" /><p>Đang tải…</p></div>;
  if (app.error) return <div className="startup"><Brand /><h2>Chưa kết nối được</h2><p role="alert">{app.error}</p><Button className="primary" onClick={app.initialize}>Thử lại</Button></div>;

  if (!app.user) {
    if (path === 'shared-plan') return <><SharedPlanView key={hash} params={params} />{app.toast && <div className={`toast ${app.toast.type}`} role="status">{app.toast.message}</div>}</>;
    if (path === 'shared-compare') return <><SharedCompareView key={hash} params={params} />{app.toast && <div className={`toast ${app.toast.type}`} role="status">{app.toast.message}</div>}</>;
    return <><Auth />{app.toast && <div className={`toast ${app.toast.type}`} role="status">{app.toast.message}</div>}</>;
  }

  const unreadForCounselor = app.demoMode
    ? app.demoMessages.filter((m) => m.senderRole === 'student' && !m.isRead).length
    : 0;
  const pendingApptsForCounselor = app.demoMode
    ? app.demoAppointments.filter((a) => a.status === 'pending').length
    : 0;

  const homeByRole = role === 'admin'
    ? <AdminPortal section="overview" />
    : role === 'counselor'
      ? <CounselorPortal section="overview" />
      : <Dashboard />;

  const routes = {
    '': homeByRole,
    admin: <AdminPortal section="overview" />,
    'admin-universities': <AdminPortal section="universities" />,
    'admin-majors': <AdminPortal section="majors" />,
    'admin-content': <AdminPortal section="content" />,
    'admin-users': <AdminPortal section="users" />,
    'admin-logs': <AdminPortal section="logs" />,
    counselor: <CounselorPortal section="overview" />,
    'counselor-classes': <CounselorPortal section="classes" />,
    'counselor-students': <CounselorPortal section="students" />,
    'counselor-exams': <CounselorPortal section="exams" />,
    'counselor-messages': <CounselorPortal section="messages" />,
    'counselor-appointments': <CounselorPortal section="appointments" />,
    'counselor-announcements': <CounselorPortal section="announcements" />,
    'student-counselor': <StudentCounselor key={hash} params={params} />,
    news: <News />,
    holland: <Holland key={hash} params={params} />,
    results: <Holland key={hash} initialTab="results" params={params} />,
    suggestions: <SmartSuggestions key={hash} params={params} />,
    explore: <ChooseMajors key={hash} params={params} />,
    universities: <ChooseUniversities key={hash} params={params} />,
    lookup: <Explore key={hash} params={params} />,
    'school-directory': <Universities />,
    school: <SchoolPage key={hash} params={params} />,
    tools: <ExamTools key={hash} params={params} />,
    insights: <Insights key={hash} params={params} />,
    'shared-plan': <SharedPlanView key={hash} params={params} />,
    'shared-compare': <SharedCompareView key={hash} params={params} />,
    wishes: <Wishes />,
    compare: <Compare />,
    scores: <Scores key={hash} params={params} />,
    'admission-scores': <Scores key={hash} admissionsStep params={params} />,
    profile: <Profile />,
    sources: <Sources />,
  };

  const defaultHomePath = role === 'admin' ? 'admin' : role === 'counselor' ? 'counselor' : '';

  const renderNavItem = ([key, label, Icon]) => {
    const isHomeMatch = path === '' && ((role === 'admin' && key === 'admin') || (role === 'counselor' && key === 'counselor'));
    const isActive = path === key || isHomeMatch || (key === 'holland' && path === 'results') || (key === 'admission-scores' && path === 'scores');
    let badge = null;
    if (key === 'wishes' && app.wishes.length > 0) badge = app.wishes.length;
    if (key === 'compare' && app.compare.length > 0) badge = app.compare.length;
    if (key === 'counselor-messages' && unreadForCounselor > 0) badge = unreadForCounselor;
    if (key === 'counselor-appointments' && pendingApptsForCounselor > 0) badge = pendingApptsForCounselor;

    return (
      <Link
        key={key}
        to={key}
        onClick={() => setMobile(false)}
        aria-current={isActive ? 'page' : undefined}
        className={`ug-nav-link ${isActive ? 'active' : ''}`}
      >
        <Icon size={16} />
        <span>{label}</span>
        {badge != null && <span className="ug-nav-badge">{badge}</span>}
      </Link>
    );
  };

  return (
    <div className={`app-shell ug-shell role-${role}`}>
      <a className="skip-link" href="#main-content" onClick={(e) => { e.preventDefault(); document.getElementById('main-content')?.focus(); }}>
        Bỏ qua điều hướng
      </a>

      {mobile && <button type="button" className="ug-backdrop" aria-label="Đóng menu" onClick={() => setMobile(false)} />}

      <aside className={`ug-sidebar ${mobile ? 'open' : ''}`}>
        <div className="ug-sidebar-head">
          <Brand />
          <span className="ug-role-badge">{ROLE_LABELS[role]}</span>
          <button type="button" className="icon-button ug-mobile-close" aria-label="Đóng menu" onClick={() => setMobile(false)}>
            <X size={18} />
          </button>
        </div>

        <nav className="ug-sidebar-scroll" aria-label="Điều hướng chính">
          <div className="ug-nav-group">
            {primaryNav.map(renderNavItem)}
          </div>

          {moreNav.length > 0 && (
            <details className="ug-nav-more" open={moreHasActive}>
              <summary>
                <span>Tiện ích khác</span>
                <ChevronDown size={14} />
              </summary>
              <div className="ug-nav-group">
                {moreNav.map(renderNavItem)}
              </div>
            </details>
          )}
        </nav>

        <div className="ug-sidebar-foot">
          <Link to="profile" className="ug-user-mini" onClick={() => setMobile(false)}>
            <span className="avatar">{app.user.name.trim()[0].toUpperCase()}</span>
            <span className="ug-user-mini-info">
              <strong>{app.user.name}</strong>
              <small>{app.user.school || app.user.email}</small>
            </span>
          </Link>
          <button
            type="button"
            className="icon-button"
            disabled={loggingOut}
            aria-label="Đăng xuất"
            title="Đăng xuất"
            onClick={async () => {
              setLoggingOut(true);
              try { await app.logout(); }
              catch (e) { app.notify(e.message, 'error'); }
              finally { setLoggingOut(false); }
            }}
          >
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      <div className="ug-workspace">
        <header className="ug-topbar no-print">
          <div className="ug-topbar-left">
            <button type="button" className="icon-button ug-mobile-trigger" aria-label="Mở menu" onClick={() => setMobile(true)}>
              <Menu size={20} />
            </button>
          </div>

          {app.demoMode && (
            <div className="ug-topbar-center">
              <div className="ug-demo-switcher" role="group" aria-label="Chuyển 3 cổng giao diện">
                {[
                  ['student', 'Học sinh'],
                  ['counselor', 'Cố vấn'],
                  ['admin', 'Quản trị'],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={role === key ? 'active' : ''}
                    aria-pressed={role === key}
                    onClick={() => app.switchDemoRole(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="ug-topbar-right">
            {app.demoMode && (
              <button type="button" className="text-link" style={{ fontSize: 12, marginRight: 6 }} onClick={app.logout}>
                Đăng nhập
              </button>
            )}
            <button
              type="button"
              className="icon-button"
              aria-label={darkMode ? 'Sáng' : 'Tối'}
              title={darkMode ? 'Giao diện sáng' : 'Giao diện tối'}
              onClick={() => setDarkMode((d) => !d)}
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </header>

        <main id="main-content" tabIndex={-1}>
          <div className="ug-route-stage" key={`${role}-${path}`}>
            {routes[path] || (
              <Empty title="Trang này không tồn tại" action={<Link className="button primary" to={defaultHomePath}>Về trang chủ</Link>}>
                Chọn một mục ở thanh bên trái.
              </Empty>
            )}
          </div>
        </main>
      </div>

      {app.toast && (
        <div className={`toast ${app.toast.type}`} key={app.toast.id} role="status">
          {app.toast.type === 'error' ? <AlertCircle size={17} /> : <CheckCircle2 size={17} />} {app.toast.message}
        </div>
      )}
    </div>
  );
}
