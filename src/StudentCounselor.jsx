import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Bell,
  Bookmark,
  CalendarClock,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  FileText,
  KeyRound,
  LogOut,
  MessageSquareText,
  Paperclip,
  Search,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';
import { useApp } from './context';
import { api, normalize } from './api';
import { Button, Link, PageTitle } from './components';
import { APPOINTMENT_STATUS_META, COUNSELOR_STATUS_META } from '../shared/roles-demo.mjs';
import { CURATED_EXAM_MATERIALS, EXAM_SUBJECTS, EXAM_TYPES } from '../data/exam-materials.mjs';
import { compareMajorWithStudentScores } from '../shared/admission-tools.mjs';
import { admissionProfileReady } from '../shared/admission-profile.mjs';
import { buildEffectiveScores } from '../shared/smart-suggestions.mjs';
import './counselor-opt.css';

function formatTime(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
}

function classifyWishTier(cmp) {
  if (!cmp || cmp.status !== 'compared') return 'unknown';
  const diff30 = cmp.diff * (30 / (cmp.scale || 30));
  if (diff30 < -0.5) return 'reach';
  if (diff30 <= 0.5) return 'match';
  return 'safe';
}

export default function StudentCounselor({ params }) {
  const {
    user,
    catalog,
    results,
    scores,
    wishes,
    counselorNotes,
    loadCounselorNotesForStudent,
    demoMode,
    notify,
    demoClassrooms,
    demoMessages,
    demoAppointments,
    demoAnnouncements,
    demoExamMaterials,
    joinDemoClassroomByCode,
    leaveDemoClassroom,
    sendDemoMessage,
    bookDemoAppointment,
  } = useApp();

  const [tab, setTab] = useState('chat');
  const [joinCode, setJoinCode] = useState(params?.get('join') || '');
  const [classroom, setClassroom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [examMaterials, setExamMaterials] = useState([]);
  const [examQuery, setExamQuery] = useState('');
  const [examSubject, setExamSubject] = useState('');
  const [examType, setExamType] = useState('all');
  const [examYear, setExamYear] = useState('');

  const [msgText, setMsgText] = useState('');
  const [activeTopic, setActiveTopic] = useState('');
  const [apptDate, setApptDate] = useState('2026-12-26 15:00');
  const [apptMode, setApptMode] = useState('online');
  const [apptTopic, setApptTopic] = useState('');
  const [busy, setBusy] = useState(false);

  const composerRef = useRef(null);
  const threadEndRef = useRef(null);

  const demoJoinedClass = useMemo(
    () => (demoMode ? demoClassrooms.find((c) => (c.memberIds || []).includes('demo')) || null : null),
    [demoMode, demoClassrooms],
  );

  useEffect(() => {
    loadCounselorNotesForStudent?.();
  }, [user?.id, demoMode]);

  useEffect(() => {
    if (demoMode) {
      setClassroom(demoJoinedClass);
      setMessages(demoJoinedClass ? demoMessages.filter((m) => m.studentId === 'demo') : []);
      setAppointments(demoJoinedClass ? demoAppointments.filter((a) => a.studentId === 'demo') : []);
      setAnnouncements(
        demoJoinedClass
          ? demoAnnouncements.filter((a) => a.classroomId === 'all' || a.classroomId === demoJoinedClass.id)
          : [],
      );
      setExamMaterials(
        demoJoinedClass
          ? demoExamMaterials.filter((e) => e.isSystem || e.classroomId === 'all' || !e.classroomId || e.classroomId === demoJoinedClass.id)
          : CURATED_EXAM_MATERIALS,
      );
      return;
    }
    let active = true;
    api('/student/classroom')
      .then((res) => {
        if (!active) return;
        setClassroom(res.classroom || null);
        setMessages(res.messages || []);
        setAppointments(res.appointments || []);
        setAnnouncements(res.announcements || []);
        setExamMaterials(Array.isArray(res.examMaterials) ? res.examMaterials : CURATED_EXAM_MATERIALS);
      })
      .catch(() => {});
    return () => { active = false; };
  }, [demoMode, demoJoinedClass, demoMessages, demoAppointments, demoAnnouncements, demoExamMaterials]);

  useEffect(() => {
    if (tab === 'chat' && messages.length > 0) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages.length, tab]);

  // ── Part 1: Real Auto-Attached Student Profile Snapshot ──
  const profileSummary = useMemo(() => {
    const hollandCode = results?.[0]?.code || '';
    const effective = buildEffectiveScores(scores, { includePriority: true }).effectiveScores;
    const combos = [...(effective?.combinations || scores?.combinations || [])].sort((a, b) => (b.total || 0) - (a.total || 0));
    const topCombo = combos[0] || null;
    const dgnl = scores?.dgnl != null && scores.dgnl !== '' ? Number(scores.dgnl) : null;
    const hasScores = admissionProfileReady(scores) || Boolean(topCombo) || dgnl != null;

    let reach = 0;
    let match = 0;
    let safe = 0;
    let compared = 0;
    const majorsList = catalog?.majors || [];
    for (const w of wishes || []) {
      const major = majorsList.find((m) => m.id === w.majorId);
      const cmp = hasScores && major ? compareMajorWithStudentScores(major, effective) : null;
      const tier = classifyWishTier(cmp);
      if (tier === 'reach') { reach += 1; compared += 1; }
      else if (tier === 'match') { match += 1; compared += 1; }
      else if (tier === 'safe') { safe += 1; compared += 1; }
    }

    return {
      hollandCode,
      topCombo,
      dgnl,
      hasScores,
      totalWishes: (wishes || []).length,
      reach,
      match,
      safe,
      compared,
      missingSafe: hasScores && (wishes || []).length > 0 && compared > 0 && safe === 0,
    };
  }, [results, scores, wishes, catalog?.majors]);

  // ── Quick-topic chips (1-click prefill, context-aware) ──
  const quickTopics = useMemo(() => {
    const { hollandCode, topCombo, dgnl, totalWishes, reach, match, safe } = profileSummary;
    const scoreTag = [
      topCombo ? `THPT ${topCombo.total.toLocaleString('vi-VN', { maximumFractionDigits: 2 })} (${topCombo.code})` : '',
      dgnl ? `ĐGNL ${dgnl}/1200` : '',
    ].filter(Boolean).join(', ');
    const tierTag = totalWishes > 0 && (reach + match + safe > 0)
      ? ` (${reach} Vươn tới, ${match} Vừa sức, ${safe} An toàn)`
      : '';

    return [
      {
        id: 'wishes',
        label: 'Sắp xếp nguyện vọng',
        template: `Em nhờ thầy/cô rà soát thứ tự ${totalWishes || 'các'} nguyện vọng hiện tại${tierTag}${scoreTag ? ` với mức điểm ${scoreTag}` : ''} để cân đối mức an toàn ạ.`,
      },
      {
        id: 'holland',
        label: 'Chọn ngành hợp tính cách',
        template: `Với mã Holland ${hollandCode || '(chưa làm)'}${scoreTag ? ` và điểm ${scoreTag}` : ''}, em nên ưu tiên nhóm ngành nào để vừa hợp sở thích vừa có cơ hội tốt ạ?`,
      },
      {
        id: 'tuition',
        label: 'Học phí & Miễn/Giảm HP',
        template: 'Em muốn hỏi thêm về học phí dự kiến và điều kiện miễn/giảm học phí (NĐ 238/2025 hoặc Sư phạm NĐ 116/2020) cho các trường trong danh sách nguyện vọng của em ạ.',
      },
      {
        id: 'methods',
        label: 'Phương thức ĐGNL / Tổng hợp',
        template: `${scoreTag ? `Hiện em có ${scoreTag}. ` : ''}Em nên tập trung phương thức xét ĐGNL, xét tuyển tổng hợp hay điểm thi TN THPT cho các trường mục tiêu ạ?`,
      },
    ];
  }, [profileSummary]);

  const threadStatus = useMemo(() => {
    if (!messages.length) return { label: 'Sẵn sàng hỏi đáp', tone: 'neutral', icon: 'idle' };
    const last = messages[messages.length - 1];
    if (last.senderRole === 'counselor') {
      return { label: 'Đã phản hồi', tone: 'good', icon: 'replied' };
    }
    return { label: 'Đang chờ cố vấn', tone: 'warn', icon: 'waiting' };
  }, [messages]);

  const latestNote = counselorNotes?.[0] || null;

  const filteredExams = useMemo(() => {
    const q = normalize(examQuery);
    return examMaterials
      .filter((e) => !examSubject || e.subject === examSubject)
      .filter((e) => examType === 'all' || e.examType === examType)
      .filter((e) => !examYear || String(e.year) === String(examYear))
      .filter((e) => !q || normalize(`${e.title} ${e.description || ''} ${EXAM_SUBJECTS[e.subject] || ''}`).includes(q));
  }, [examMaterials, examQuery, examSubject, examType, examYear]);

  const examYears = useMemo(
    () => [...new Set(examMaterials.map((e) => Number(e.year)).filter(Boolean))].sort((a, b) => b - a),
    [examMaterials],
  );

  function applyQuickTopic(topic) {
    setActiveTopic(topic.id);
    setMsgText(topic.template);
    requestAnimationFrame(() => composerRef.current?.focus());
  }

  async function handleJoin(e, presetCode) {
    e?.preventDefault();
    const code = (presetCode ?? joinCode).trim();
    if (!code) return;
    setBusy(true);
    try {
      if (demoMode) {
        const cls = joinDemoClassroomByCode(code);
        notify(`Đã tham gia ${cls.name} (${cls.joinCode})!`);
      } else {
        await api('/student/classroom/join', 'POST', { joinCode: code });
        const res = await api('/student/classroom');
        setClassroom(res.classroom || null);
        setMessages(res.messages || []);
        setAppointments(res.appointments || []);
        setAnnouncements(res.announcements || []);
        setExamMaterials(Array.isArray(res.examMaterials) ? res.examMaterials : CURATED_EXAM_MATERIALS);
        notify('Đã tham gia lớp học thành công!');
      }
      setJoinCode('');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  async function handleLeave() {
    try {
      if (demoMode) leaveDemoClassroom();
      else {
        await api('/student/classroom/leave', 'POST');
        setClassroom(null);
        setMessages([]);
        setAppointments([]);
        setAnnouncements([]);
        setExamMaterials(CURATED_EXAM_MATERIALS);
      }
      notify('Đã rời khỏi lớp hiện tại.');
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handleSendMessage(e) {
    e.preventDefault();
    if (!classroom || !msgText.trim()) return;
    try {
      if (demoMode) {
        sendDemoMessage({
          classroomId: classroom.id,
          studentId: 'demo',
          senderRole: 'student',
          senderName: user.name,
          content: msgText.trim(),
        });
      } else {
        const created = await api('/student/messages', 'POST', { content: msgText.trim() });
        setMessages((prev) => [...prev, created]);
      }
      setMsgText('');
      setActiveTopic('');
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handleBookAppointment(e) {
    e.preventDefault();
    if (!classroom || !apptTopic.trim()) return;
    try {
      if (demoMode) {
        bookDemoAppointment({
          classroomId: classroom.id,
          className: classroom.name,
          studentId: 'demo',
          studentName: user.name,
          scheduledAt: apptDate.trim(),
          mode: apptMode,
          topic: apptTopic.trim(),
        });
      } else {
        const created = await api('/student/appointments', 'POST', {
          scheduledAt: apptDate.trim(),
          mode: apptMode,
          topic: apptTopic.trim(),
        });
        setAppointments((prev) => [created, ...prev]);
      }
      setApptTopic('');
      notify('Đã gửi yêu cầu đặt lịch hẹn tư vấn 1-1 tới cố vấn.');
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  return (
    <div className="portal-page student-counselor-page">
      <PageTitle title="Cố vấn & Lớp học" />

      {!classroom ? (
        <section className="panel join-class-panel">
          <div className="join-class-icon"><KeyRound size={24} /></div>
          <h2>Tham gia lớp bằng mã lớp</h2>
          <form onSubmit={(e) => handleJoin(e)} className="join-class-form">
            <input
              aria-label="Nhập mã lớp để tham gia"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              placeholder="Mã lớp (VD: UG-12A1)"
              required
            />
            <Button className="primary" type="submit" busy={busy}>Tham gia</Button>
          </form>
          {demoMode && (
            <div className="co-demo-codes">
              <span className="co-quick-label">Vào nhanh lớp mẫu:</span>
              {['UG-12A1', 'UG-12A2'].map((code) => (
                <button key={code} type="button" className="co-quick-chip" onClick={() => handleJoin(null, code)}>
                  {code}
                </button>
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Compact Class Identity Bar */}
          <section className="co-class-bar">
            <div className="co-class-bar-main">
              <span className="co-code-chip"><Users size={12} /> {classroom.joinCode}</span>
              <h2 className="co-class-bar-title">{classroom.name}</h2>
              <span className="co-class-bar-meta">
                Cố vấn: <strong>{classroom.counselorName}</strong> · {classroom.schoolName}
              </span>
            </div>
            <Button onClick={handleLeave}><LogOut size={14} /> Rời lớp</Button>
          </section>

          {/* PART 1: Compact 1-Row Auto-Attached Profile Summary Strip */}
          <section className="co-profile-strip" aria-label="Tóm tắt hồ sơ gửi cố vấn">
            <span className="co-profile-strip-head">
              <Paperclip size={13} /> Hồ sơ gửi cố vấn
            </span>
            <div className="co-pill-row">
              {profileSummary.hollandCode ? (
                <Link to="results" className="co-stat-pill tone-accent">
                  <Compass size={12} /> Holland: <strong>{profileSummary.hollandCode}</strong>
                </Link>
              ) : (
                <Link to="holland" className="co-stat-pill tone-warn">
                  <Compass size={12} /> Chưa làm Holland
                </Link>
              )}

              {profileSummary.topCombo ? (
                <Link to="admission-scores" className="co-stat-pill">
                  <Award size={12} /> THPT: <strong>{profileSummary.topCombo.total.toLocaleString('vi-VN', { maximumFractionDigits: 2 })}</strong> ({profileSummary.topCombo.code})
                </Link>
              ) : (
                <Link to="admission-scores" className="co-stat-pill tone-warn">
                  <Award size={12} /> Chưa nhập THPT
                </Link>
              )}

              {profileSummary.dgnl != null && (
                <Link to="admission-scores" className="co-stat-pill">
                  ĐGNL: <strong>{profileSummary.dgnl}/1200</strong>
                </Link>
              )}

              {profileSummary.totalWishes > 0 ? (
                <Link to="wishes" className={`co-stat-pill ${profileSummary.missingSafe ? 'tone-warn' : ''}`}>
                  <Bookmark size={12} /> <strong>{profileSummary.totalWishes} NV</strong>
                  {profileSummary.compared > 0 && (
                    <span className="co-tier-split">
                      {profileSummary.reach > 0 && <span className="co-tier-dot reach">{profileSummary.reach} Vươn tới</span>}
                      {profileSummary.match > 0 && <span className="co-tier-dot match">{profileSummary.match} Vừa sức</span>}
                      <span className="co-tier-dot safe">{profileSummary.safe} An toàn</span>
                    </span>
                  )}
                </Link>
              ) : (
                <Link to="wishes" className="co-stat-pill tone-warn">
                  <Bookmark size={12} /> Chưa lưu NV
                </Link>
              )}
            </div>
            <span className="co-stat-pill tone-good" title="Cố vấn tự động xem được mã Holland, điểm và danh sách nguyện vọng của bạn">
              <CheckCircle2 size={12} /> Tự động đính kèm
            </span>
          </section>

          {/* Compact Tabs */}
          <div className="segmented-tabs" role="tablist" aria-label="Mục trao đổi với cố vấn">
            <button type="button" role="tab" aria-selected={tab === 'chat'} className={tab === 'chat' ? 'active' : ''} onClick={() => setTab('chat')}>
              <MessageSquareText size={15} /> Hỏi đáp ({messages.length})
            </button>
            <button type="button" role="tab" aria-selected={tab === 'appointments'} className={tab === 'appointments' ? 'active' : ''} onClick={() => setTab('appointments')}>
              <CalendarClock size={15} /> Lịch hẹn ({appointments.length})
            </button>
            <button type="button" role="tab" aria-selected={tab === 'announcements'} className={tab === 'announcements' ? 'active' : ''} onClick={() => setTab('announcements')}>
              <Bell size={15} /> Thông báo ({announcements.length})
            </button>
            <button type="button" role="tab" aria-selected={tab === 'exams'} className={tab === 'exams' ? 'active' : ''} onClick={() => setTab('exams')}>
              <FileText size={15} /> Kho đề thi ({examMaterials.length})
            </button>
          </div>

          {/* PART 2: Ask Questions & Consultation Thread */}
          {tab === 'chat' && (
            <section className="panel chat-panel">
              <div className="co-chat-head">
                <div className="co-chat-head-left">
                  <h2>Trao đổi với {classroom.counselorName}</h2>
                  <span className={`status-pill tone-${threadStatus.tone}`}>
                    {threadStatus.icon === 'replied' && <CheckCircle2 size={12} style={{ marginRight: 4 }} />}
                    {threadStatus.icon === 'waiting' && <Clock size={12} style={{ marginRight: 4 }} />}
                    {threadStatus.label}
                  </span>
                </div>
                <span className="caption">{messages.length} tin nhắn</span>
              </div>

              {latestNote && (
                <div className="co-latest-note">
                  <strong>Nhận xét kế hoạch ({(COUNSELOR_STATUS_META[latestNote.status] || COUNSELOR_STATUS_META.reviewed).label}):</strong>
                  <span>{latestNote.content}</span>
                </div>
              )}

              <div className="co-chat-thread" aria-label="Hội thoại với cố vấn">
                {messages.length ? messages.map((msg) => (
                  <div key={msg.id} className={`co-bubble ${msg.senderRole === 'student' ? 'mine' : 'theirs'}`}>
                    <div className="co-bubble-meta">
                      <strong>{msg.senderName}</strong>
                      <span>{formatTime(msg.createdAt)}</span>
                    </div>
                    <p>{msg.content}</p>
                  </div>
                )) : (
                  <div className="co-chat-empty">
                    Chọn 1 chủ đề gợi ý bên dưới hoặc nhập câu hỏi trực tiếp cho {classroom.counselorName}.
                  </div>
                )}
                <div ref={threadEndRef} />
              </div>

              <div className="co-quick-bar" aria-label="Chủ đề hỏi nhanh">
                <span className="co-quick-label"><Sparkles size={12} style={{ verticalAlign: '-2px', marginRight: 3 }} />Chủ đề nhanh:</span>
                {quickTopics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    className={`co-quick-chip ${activeTopic === topic.id ? 'active' : ''}`}
                    onClick={() => applyQuickTopic(topic)}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="co-composer">
                <textarea
                  ref={composerRef}
                  rows={2}
                  aria-label="Nhập câu hỏi gửi cố vấn"
                  value={msgText}
                  onChange={(e) => setMsgText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage(e);
                    }
                  }}
                  placeholder={`Nhắn câu hỏi cho ${classroom.counselorName}… (Enter để gửi)`}
                  required
                />
                <Button className="primary" type="submit"><Send size={15} /> Gửi</Button>
              </form>
            </section>
          )}

          {tab === 'appointments' && (
            <div className="portal-stack">
              <section className="panel">
                <h2>Đặt lịch hẹn tư vấn 1-1</h2>
                <form onSubmit={handleBookAppointment} className="admin-inline-form">
                  <div className="admin-cutoff-grid">
                    <label>Ngày & giờ mong muốn
                      <input required value={apptDate} onChange={(e) => setApptDate(e.target.value)} placeholder="VD: 2026-12-26 15:00" />
                    </label>
                    <label>Hình thức
                      <select value={apptMode} onChange={(e) => setApptMode(e.target.value)}>
                        <option value="online">Trực tuyến (Meet / Zoom)</option>
                        <option value="in-person">Trực tiếp tại phòng hướng nghiệp</option>
                      </select>
                    </label>
                  </div>
                  <label>Nội dung trao đổi
                    <textarea required rows={2} value={apptTopic} onChange={(e) => setApptTopic(e.target.value)} placeholder="VD: Rà soát thứ tự 5 nguyện vọng và so sánh học phí…" />
                  </label>
                  <div><Button className="primary" type="submit"><CalendarClock size={15} /> Đặt lịch hẹn</Button></div>
                </form>
              </section>

              {appointments.map((appt) => {
                const meta = APPOINTMENT_STATUS_META[appt.status] || APPOINTMENT_STATUS_META.pending;
                return (
                  <article key={appt.id} className="panel">
                    <div className="audit-head">
                      <strong>{appt.scheduledAt} · {appt.mode === 'online' ? 'Trực tuyến' : 'Trực tiếp'}</strong>
                      <span className={`status-pill tone-${meta.tone}`}>{meta.label}</span>
                    </div>
                    <p style={{ margin: '6px 0 0' }}>{appt.topic}</p>
                    {appt.counselorNote && <p className="caption" style={{ marginTop: 6 }}><strong>Cố vấn:</strong> {appt.counselorNote}</p>}
                  </article>
                );
              })}
            </div>
          )}

          {tab === 'announcements' && (
            <div className="portal-stack">
              {announcements.length ? announcements.map((ann) => (
                <article key={ann.id} className="panel">
                  <div className="audit-head">
                    <span className="pill">{ann.className || classroom.name}</span>
                    <small className="caption">{ann.counselorName}</small>
                  </div>
                  <h3 style={{ margin: '8px 0 4px' }}>{ann.title}</h3>
                  <p style={{ margin: 0 }}>{ann.content}</p>
                </article>
              )) : <p className="caption">Lớp chưa có thông báo mới.</p>}
            </div>
          )}

          {tab === 'exams' && (
            <section className="panel">
              <div className="exam-filter-bar">
                <div className="search-input">
                  <Search size={16} />
                  <input aria-label="Tìm đề thi lớp" placeholder="Tìm đề thi Toán, Văn, Anh, ĐGNL…" value={examQuery} onChange={(e) => setExamQuery(e.target.value)} />
                </div>
                <select aria-label="Chọn môn thi" value={examSubject} onChange={(e) => setExamSubject(e.target.value)}>
                  <option value="">Tất cả môn</option>
                  {Object.entries(EXAM_SUBJECTS).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
                </select>
                <select aria-label="Chọn năm thi" value={examYear} onChange={(e) => setExamYear(e.target.value)}>
                  <option value="">Tất cả năm</option>
                  {examYears.map((y) => <option key={y} value={y}>Năm {y}</option>)}
                </select>
              </div>
              <div className="status-filter-pills" style={{ marginBottom: 14 }}>
                {[['all', 'Tất cả'], ...Object.entries(EXAM_TYPES).map(([k, m]) => [k, m.label])].map(([val, label]) => (
                  <button key={val} type="button" className={examType === val ? 'active' : ''} onClick={() => setExamType(val)}>{label}</button>
                ))}
              </div>
              <div className="exam-card-grid">
                {filteredExams.map((item) => {
                  const typeMeta = EXAM_TYPES[item.examType] || EXAM_TYPES.guide;
                  return (
                    <article key={item.id} className="exam-material-card">
                      <div className="exam-card-badges">
                        <span className={`status-pill tone-${typeMeta.tone}`}>{typeMeta.label}</span>
                        <span className="pill">{EXAM_SUBJECTS[item.subject] || item.subject}</span>
                        <span className="status-pill tone-neutral">{item.year}</span>
                      </div>
                      <h3>{item.title}</h3>
                      {item.description && <p className="exam-card-desc">{item.description}</p>}
                      <div className="exam-card-footer">
                        <span className="caption">{item.sourceLabel} · {item.isSystem ? 'Kho chuẩn' : `Cố vấn ${item.createdBy}`}</span>
                        {item.url && <a href={item.url} target="_blank" rel="noreferrer" className="button">Mở đề <ExternalLink size={14} /></a>}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
