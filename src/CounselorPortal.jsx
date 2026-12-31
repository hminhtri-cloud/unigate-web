import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Bell,
  Bookmark,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  KeyRound,
  Link2,
  Lock,
  MessageSquareText,
  Plus,
  Search,
  Send,
  ShieldAlert,
  Sparkles,
  Trash2,
  Unlock,
  UserMinus,
  Users,
} from 'lucide-react';
import { useApp } from './context';
import { api, normalize } from './api';
import { Button, Empty, Link, PageTitle } from './components';
import { describeHollandProfile, fields, groups } from '../shared/domain.mjs';
import { compareMajorWithStudentScores } from '../shared/admission-tools.mjs';
import {
  APPOINTMENT_STATUS_META,
  COUNSELOR_STATUS_META,
  exportCohortToCsv,
  ROLE_LABELS,
} from '../shared/roles-demo.mjs';
import { CURATED_EXAM_MATERIALS, EXAM_SUBJECTS, EXAM_TYPES } from '../data/exam-materials.mjs';
import './counselor-opt.css';

const SS_SELECTED_STUDENT = 'ug-counselor-selected-student';
const SS_CHAT_STUDENT = 'ug-counselor-chat-student';
const SS_KPI_FILTER = 'ug-counselor-kpi-filter';

function readSession(key, fallback = '') {
  try { return sessionStorage.getItem(key) || fallback; } catch { return fallback; }
}

function writeSession(key, value) {
  try {
    if (value) sessionStorage.setItem(key, String(value));
    else sessionStorage.removeItem(key);
  } catch {}
}

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function formatTime(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
}

async function copyClip(text, notify, okMsg) {
  try {
    await navigator.clipboard.writeText(text);
    notify(okMsg);
  } catch {
    window.prompt('Sao chép:', text);
  }
}

function classifyWishTier(cmp) {
  if (!cmp || cmp.status !== 'compared') return 'unknown';
  const diff30 = cmp.diff * (30 / (cmp.scale || 30));
  if (diff30 < -0.5) return 'reach';
  if (diff30 <= 0.5) return 'match';
  return 'safe';
}

const TIER_LABEL = {
  reach: 'Vươn tới',
  match: 'Vừa sức',
  safe: 'An toàn',
};

function shortName(fullName) {
  const parts = String(fullName || '').trim().split(/\s+/).filter(Boolean);
  return parts.length ? parts[parts.length - 1] : 'em';
}

function buildCounselorTemplates(student) {
  const name = student ? shortName(student.name) : 'em';
  return [
    {
      id: 'add-safe',
      label: 'Bổ sung 2 NV an toàn',
      suggestedStatus: 'need_attention',
      text: `${name} nên bổ sung thêm 2 nguyện vọng ở mức An toàn (điểm chuẩn thấp hơn điểm hiện tại khoảng 1,5–2 điểm) ở cuối danh sách để đảm bảo không trượt toàn bộ nguyện vọng nhé.`,
    },
    {
      id: 'dgnl-composite',
      label: 'Cân nhắc khối ĐGNL / Tổng hợp',
      suggestedStatus: 'reviewed',
      text: `Với kết quả hiện tại, ${name} nên tận dụng thêm phương thức ĐGNL ĐHQG-HCM hoặc xét tuyển tổng hợp (nhớ nhập đủ học bạ 3 năm & chứng chỉ ngoại ngữ) để tăng cơ hội trúng tuyển.`,
    },
    {
      id: 'confirm-meeting',
      label: 'Xác nhận lịch trao đổi',
      suggestedStatus: 'reviewed',
      text: `Cô/Thầy đã xem hồ sơ của ${name}. Em đặt lịch trao đổi 1-1 tuần này (có thể mời thêm phụ huynh) để rà soát thứ tự nguyện vọng trước khi chốt nhé.`,
    },
    {
      id: 'complete-profile',
      label: 'Nhắc nhập điểm & Holland',
      suggestedStatus: 'need_attention',
      text: `${name} hoàn thành bài trắc nghiệm Holland và cập nhật điểm thi thử gần nhất trên UniGate để cô/thầy hỗ trợ phân tầng nguyện vọng chính xác hơn nhé.`,
    },
  ];
}

function evaluateStudentTriage(student, majorsById, messages, appointments) {
  const hasHolland = Boolean(student.hollandCode);
  const hasScores = student.bestThpt != null || student.dgnl != null;
  const wishes = student.wishes || [];

  const studentScores = hasScores
    ? {
      combinations: student.bestThpt != null && student.bestCombo
        ? [{ code: student.bestCombo, total: Number(student.bestThpt) }]
        : [],
      dgnl: student.dgnl,
    }
    : null;

  let reach = 0;
  let match = 0;
  let safe = 0;
  let compared = 0;
  const evaluatedWishes = wishes.map((w) => {
    const major = majorsById.get(w.majorId);
    const cmp = hasScores && major ? compareMajorWithStudentScores(major, studentScores) : null;
    const tier = classifyWishTier(cmp);
    if (tier === 'reach') { reach += 1; compared += 1; }
    else if (tier === 'match') { match += 1; compared += 1; }
    else if (tier === 'safe') { safe += 1; compared += 1; }
    return { wish: w, major, cmp, tier };
  });

  const missingSafe = wishes.length === 0 || (compared > 0 && safe === 0);

  const thread = messages.filter((m) => String(m.studentId) === String(student.id));
  const unreadCount = thread.filter((m) => m.senderRole === 'student' && !m.isRead).length;
  const lastMsg = thread[thread.length - 1] || null;
  const awaitingReply = unreadCount > 0 || (lastMsg && lastMsg.senderRole === 'student');
  const pendingAppts = appointments.filter((a) => String(a.studentId) === String(student.id) && a.status === 'pending').length;
  const needsReply = Boolean(awaitingReply || pendingAppts > 0);
  const isComplete = hasHolland && hasScores && wishes.length > 0 && !missingSafe;

  const flags = [];
  if (awaitingReply) flags.push({ key: 'awaiting_reply', label: 'Chờ phản hồi', tone: 'info' });
  if (!hasScores) flags.push({ key: 'no_scores', label: 'Chưa nhập điểm', tone: 'danger' });
  if (missingSafe) flags.push({ key: 'no_safe', label: 'Chưa có NV an toàn', tone: 'warn' });
  if (!hasHolland && hasScores) flags.push({ key: 'no_holland', label: 'Chưa làm Holland', tone: 'neutral' });

  const urgency = (awaitingReply ? 4 : 0) + (pendingAppts > 0 ? 3 : 0) + (!hasScores ? 2 : 0) + (missingSafe ? 2 : 0) + (student.reviewStatus === 'need_attention' ? 1 : 0);

  return {
    hasHolland,
    hasScores,
    wishesCount: wishes.length,
    reach,
    match,
    safe,
    compared,
    evaluatedWishes,
    missingSafe,
    thread,
    lastMsg,
    unreadCount,
    awaitingReply: Boolean(awaitingReply),
    pendingAppts,
    needsReply,
    isComplete,
    flags,
    urgency,
  };
}

function KpiFilterStrip({ summary, classroomsCount, activeFilter, onSelect }) {
  const tiles = [
    {
      id: 'all',
      label: 'Tổng HS theo dõi',
      value: summary.total,
      sub: `${classroomsCount} lớp đang quản lý`,
      icon: Users,
      tone: 'neutral',
    },
    {
      id: 'needs_reply',
      label: 'Cần phản hồi',
      value: summary.needsReplyCount,
      sub: `${summary.awaitingMsgCount} hội thoại · ${summary.pendingAppts} lịch hẹn`,
      icon: MessageSquareText,
      tone: summary.needsReplyCount > 0 ? 'info' : 'neutral',
    },
    {
      id: 'no_safe',
      label: 'Thiếu NV an toàn',
      value: summary.missingSafeCount,
      sub: summary.noScoreCount ? `${summary.noScoreCount} em chưa nhập điểm` : 'Cần rà soát tầng an toàn',
      icon: ShieldAlert,
      tone: summary.missingSafeCount > 0 ? 'warn' : 'neutral',
    },
    {
      id: 'complete',
      label: 'Đã hoàn thiện hồ sơ',
      value: summary.completeCount,
      sub: `Đủ Holland, điểm & NV an toàn`,
      icon: CheckCircle2,
      tone: 'good',
    },
  ];

  return (
    <section className="co-kpi-strip" role="group" aria-label="Bộ lọc nhanh chỉ số học sinh">
      {tiles.map((t) => {
        const Icon = t.icon;
        const isActive = activeFilter === t.id;
        return (
          <button
            key={t.id}
            type="button"
            className={`co-kpi-btn tone-${t.tone} ${isActive ? 'active' : ''}`}
            aria-pressed={isActive}
            onClick={() => onSelect(isActive && t.id !== 'all' ? 'all' : t.id)}
          >
            <div className="co-kpi-top">
              <span className="co-kpi-label">{t.label}</span>
              <Icon size={15} className="co-kpi-icon" />
            </div>
            <strong className="co-kpi-value">{t.value}</strong>
            <span className="co-kpi-sub">{t.sub}</span>
          </button>
        );
      })}
    </section>
  );
}

export default function CounselorPortal({ section = 'overview' }) {
  const {
    user,
    catalog,
    demoMode,
    notify,
    demoClassrooms,
    demoCohort,
    demoMessages,
    demoAppointments,
    demoAnnouncements,
    demoExamMaterials,
    createDemoClassroom,
    toggleDemoClassroomOpen,
    removeDemoMember,
    addDemoCounselorNote,
    sendDemoMessage,
    markDemoThreadRead,
    updateDemoAppointment,
    postDemoAnnouncement,
    deleteDemoAnnouncement,
    addDemoExamMaterial,
    deleteDemoExamMaterial,
  } = useApp();

  const [classrooms, setClassrooms] = useState([]);
  const [students, setStudents] = useState([]);
  const [messages, setMessages] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [examMaterials, setExamMaterials] = useState([]);

  // Exam library filters & add form
  const [examQuery, setExamQuery] = useState('');
  const [examSubject, setExamSubject] = useState('');
  const [examType, setExamType] = useState('all');
  const [examYear, setExamYear] = useState('');
  const [showAddExam, setShowAddExam] = useState(false);
  const [examDraft, setExamDraft] = useState({
    title: '',
    subject: 'math',
    examType: 'mock',
    year: '2026',
    classroomId: 'all',
    sourceLabel: '',
    url: '',
    description: '',
  });

  // Classes state
  const [newClassName, setNewClassName] = useState('');
  const [newClassYear, setNewClassYear] = useState('2026-2027');

  // Students roster & filter state (synced with sessionStorage across tabs)
  const [classFilter, setClassFilter] = useState('');
  const [query, setQuery] = useState('');
  const [kpiFilter, setKpiFilterState] = useState(() => readSession(SS_KPI_FILTER, 'all'));
  const [selectedStudentId, setSelectedStudentIdState] = useState(() => readSession(SS_SELECTED_STUDENT, '') || null);
  const [noteStatus, setNoteStatus] = useState('reviewed');
  const [noteContent, setNoteContent] = useState('');
  const [savingNote, setSavingNote] = useState(false);

  // Messaging state
  const [activeChatStudentId, setActiveChatStudentIdState] = useState(() => readSession(SS_CHAT_STUDENT, '') || null);
  const [replyText, setReplyText] = useState('');

  // Announcements state
  const [annClassId, setAnnClassId] = useState('all');
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');

  // Appointment inline notes
  const [apptNotes, setApptNotes] = useState({});

  const noteInputRef = useRef(null);
  const replyInputRef = useRef(null);

  const setKpiFilter = (val) => {
    setKpiFilterState(val);
    writeSession(SS_KPI_FILTER, val === 'all' ? '' : val);
  };

  const setSelectedStudentId = (id) => {
    setSelectedStudentIdState(id);
    writeSession(SS_SELECTED_STUDENT, id);
  };

  const setActiveChatStudentId = (id) => {
    setActiveChatStudentIdState(id);
    writeSession(SS_CHAT_STUDENT, id);
  };

  const canAccess = user?.role === 'counselor' || user?.role === 'admin';

  useEffect(() => {
    if (!canAccess) return;
    if (demoMode) {
      setClassrooms(demoClassrooms);
      setStudents(demoCohort);
      setMessages(demoMessages);
      setAppointments(demoAppointments);
      setAnnouncements(demoAnnouncements);
      setExamMaterials(demoExamMaterials);
      if (!selectedStudentId && demoCohort[0]) setSelectedStudentId(demoCohort[0].id);
      if (!activeChatStudentId && demoCohort[0]) setActiveChatStudentId(demoCohort[0].id);
      return;
    }
    let active = true;
    Promise.all([
      api('/counselor/overview'),
      api('/counselor/exam-materials').catch(() => CURATED_EXAM_MATERIALS),
    ])
      .then(([res, exams]) => {
        if (!active) return;
        setClassrooms(res.classrooms || []);
        setStudents(res.students || []);
        setMessages(res.messages || []);
        setAppointments(res.appointments || []);
        setAnnouncements(res.announcements || []);
        setExamMaterials(Array.isArray(exams) ? exams : CURATED_EXAM_MATERIALS);
        if (res.students?.[0]) {
          setSelectedStudentIdState((p) => p || res.students[0].id);
          setActiveChatStudentIdState((p) => p || res.students[0].id);
        }
      })
      .catch((err) => active && notify(err.message, 'error'));
    return () => { active = false; };
  }, [canAccess, demoMode, demoClassrooms, demoCohort, demoMessages, demoAppointments, demoAnnouncements, demoExamMaterials]);

  const majorsById = useMemo(
    () => new Map((catalog?.majors || []).map((m) => [m.id, m])),
    [catalog?.majors],
  );

  const triageMap = useMemo(() => {
    const map = new Map();
    for (const st of students) {
      map.set(st.id, evaluateStudentTriage(st, majorsById, messages, appointments));
    }
    return map;
  }, [students, majorsById, messages, appointments]);

  const summary = useMemo(() => {
    const total = students.length;
    let needsReplyCount = 0;
    let awaitingMsgCount = 0;
    let missingSafeCount = 0;
    let noScoreCount = 0;
    let completeCount = 0;

    for (const st of students) {
      const t = triageMap.get(st.id);
      if (!t) continue;
      if (t.needsReply) needsReplyCount += 1;
      if (t.awaitingReply) awaitingMsgCount += 1;
      if (t.missingSafe) missingSafeCount += 1;
      if (!t.hasScores) noScoreCount += 1;
      if (t.isComplete) completeCount += 1;
    }
    const pendingAppts = appointments.filter((a) => a.status === 'pending').length;
    return {
      total,
      needsReplyCount,
      awaitingMsgCount,
      pendingAppts,
      missingSafeCount,
      noScoreCount,
      completeCount,
    };
  }, [students, triageMap, appointments]);

  const hollandDistribution = useMemo(() => {
    const counts = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    for (const s of students) {
      const lead = s.hollandCode?.[0];
      if (lead && counts[lead] !== undefined) counts[lead] += 1;
    }
    const max = Math.max(1, ...Object.values(counts));
    return Object.entries(counts).map(([code, count]) => ({ code, name: groups[code]?.name || code, count, pct: Math.round((count / max) * 100) }));
  }, [students]);

  const topFields = useMemo(() => {
    const map = new Map();
    for (const s of students) {
      for (const w of s.wishes || []) {
        if (!w.field) continue;
        map.set(w.field, (map.get(w.field) || 0) + 1);
      }
    }
    return [...map.entries()].map(([key, count]) => ({ key, name: fields[key]?.name || key, count })).sort((a, b) => b.count - a.count).slice(0, 5);
  }, [students]);

  const matchesKpiFilter = (st, filterKey) => {
    const t = triageMap.get(st.id);
    if (!t || filterKey === 'all') return true;
    if (filterKey === 'needs_reply') return t.needsReply;
    if (filterKey === 'no_safe') return t.missingSafe;
    if (filterKey === 'no_scores') return !t.hasScores;
    if (filterKey === 'complete') return t.isComplete;
    return true;
  };

  const overviewTriageList = useMemo(() => {
    const base = students.filter((st) => matchesKpiFilter(st, kpiFilter));
    const list = kpiFilter === 'all'
      ? base.filter((st) => (triageMap.get(st.id)?.flags.length || 0) > 0 || triageMap.get(st.id)?.pendingAppts > 0)
      : base;
    return [...list].sort((a, b) => (triageMap.get(b.id)?.urgency || 0) - (triageMap.get(a.id)?.urgency || 0));
  }, [students, triageMap, kpiFilter]);

  const filteredStudents = useMemo(() => {
    const q = normalize(query);
    return students
      .filter((s) => !classFilter || String(s.classroomId) === String(classFilter))
      .filter((s) => matchesKpiFilter(s, kpiFilter))
      .filter((s) => !q || normalize(`${s.name} ${s.email} ${s.className || ''} ${s.hollandCode || ''}`).includes(q))
      .sort((a, b) => (triageMap.get(b.id)?.urgency || 0) - (triageMap.get(a.id)?.urgency || 0));
  }, [students, classFilter, kpiFilter, query, triageMap]);

  const activeStudent = useMemo(
    () => filteredStudents.find((s) => s.id === selectedStudentId) || filteredStudents[0] || students.find((s) => s.id === selectedStudentId) || null,
    [students, filteredStudents, selectedStudentId],
  );

  const activeTriage = activeStudent ? triageMap.get(activeStudent.id) : null;

  const sortedChatStudents = useMemo(
    () => [...students].sort((a, b) => {
      const ta = triageMap.get(a.id);
      const tb = triageMap.get(b.id);
      const scoreA = (ta?.awaitingReply ? 10 : 0) + (ta?.thread.length ? 1 : 0);
      const scoreB = (tb?.awaitingReply ? 10 : 0) + (tb?.thread.length ? 1 : 0);
      return scoreB - scoreA;
    }),
    [students, triageMap],
  );

  const chatStudent = useMemo(
    () => students.find((s) => s.id === activeChatStudentId) || sortedChatStudents[0] || null,
    [students, sortedChatStudents, activeChatStudentId],
  );

  const chatTriage = chatStudent ? triageMap.get(chatStudent.id) : null;

  const activeThreadMessages = useMemo(
    () => messages.filter((m) => chatStudent && String(m.studentId) === String(chatStudent.id)),
    [messages, chatStudent],
  );

  const filteredExams = useMemo(() => {
    const q = normalize(examQuery);
    return examMaterials
      .filter((e) => !examSubject || e.subject === examSubject)
      .filter((e) => examType === 'all' || e.examType === examType)
      .filter((e) => !examYear || String(e.year) === String(examYear))
      .filter((e) => !q || normalize(`${e.title} ${e.description || ''} ${e.sourceLabel || ''} ${EXAM_SUBJECTS[e.subject] || ''}`).includes(q));
  }, [examMaterials, examQuery, examSubject, examType, examYear]);

  const examYears = useMemo(
    () => [...new Set(examMaterials.map((e) => Number(e.year)).filter(Boolean))].sort((a, b) => b - a),
    [examMaterials],
  );

  const noteTemplates = useMemo(() => buildCounselorTemplates(activeStudent), [activeStudent]);
  const chatTemplates = useMemo(() => buildCounselorTemplates(chatStudent), [chatStudent]);

  useEffect(() => {
    if (section === 'messages' && demoMode && chatStudent) {
      markDemoThreadRead(chatStudent.id);
    }
  }, [section, demoMode, chatStudent?.id]);

  if (!canAccess) {
    return (
      <Empty title="Khu vực dành cho Cố vấn THPT">
        Tài khoản hiện tại có vai trò <strong>{ROLE_LABELS[user?.role || 'student']}</strong>.
      </Empty>
    );
  }

  function handleExportCsv() {
    const csv = '\uFEFF' + exportCohortToCsv(students);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bao-cao-huong-nghiep-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Đã xuất báo cáo danh sách học sinh & nguyện vọng (CSV).');
  }

  async function handleCreateClass(e) {
    e.preventDefault();
    if (!newClassName.trim()) return;
    try {
      if (demoMode) {
        const cls = createDemoClassroom({ name: newClassName.trim(), schoolName: user?.school, academicYear: newClassYear });
        notify(`Đã tạo lớp "${cls.name}" với mã mời ${cls.joinCode}.`);
      } else {
        const cls = await api('/counselor/classrooms', 'POST', { name: newClassName.trim(), schoolName: user?.school, academicYear: newClassYear });
        setClassrooms((prev) => [cls, ...prev]);
        notify(`Đã tạo lớp "${cls.name}" với mã mời ${cls.joinCode}.`);
      }
      setNewClassName('');
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handleToggleClassOpen(cls) {
    try {
      if (demoMode) {
        toggleDemoClassroomOpen(cls.id);
      } else {
        await api(`/counselor/classrooms/${cls.id}`, 'PUT', { isOpen: !cls.isOpen });
        setClassrooms((list) => list.map((c) => (c.id === cls.id ? { ...c, isOpen: !c.isOpen } : c)));
      }
      notify(cls.isOpen ? `Đã khóa mã tham gia lớp ${cls.name}.` : `Đã mở lại mã tham gia lớp ${cls.name}.`);
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handleRemoveMember(classId, st) {
    try {
      if (demoMode) {
        removeDemoMember(classId, st.id);
      } else {
        await api(`/counselor/classrooms/${classId}/members/${st.id}`, 'DELETE');
        setStudents((list) => list.filter((s) => !(s.id === st.id && s.classroomId === classId)));
      }
      notify(`Đã gỡ ${st.name} khỏi lớp.`);
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function submitPlanNote(e) {
    e.preventDefault();
    if (!activeStudent || !noteContent.trim()) return;
    setSavingNote(true);
    try {
      if (demoMode) {
        addDemoCounselorNote(activeStudent.id, { status: noteStatus, content: noteContent.trim(), counselorName: user.name, counselorSchool: user.school });
      } else {
        const created = await api(`/counselor/students/${activeStudent.id}/notes`, 'POST', { status: noteStatus, content: noteContent.trim() });
        setStudents((list) => list.map((s) => (s.id === activeStudent.id ? { ...s, reviewStatus: created.status, notes: [created, ...(s.notes || [])] } : s)));
      }
      setNoteContent('');
      notify(`Đã gửi góp ý kế hoạch nguyện vọng cho ${activeStudent.name}.`);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSavingNote(false);
    }
  }

  async function submitReply(e) {
    e.preventDefault();
    if (!chatStudent || !replyText.trim()) return;
    try {
      if (demoMode) {
        sendDemoMessage({
          classroomId: chatStudent.classroomId || classrooms[0]?.id,
          studentId: chatStudent.id,
          senderRole: 'counselor',
          senderName: user.name,
          content: replyText.trim(),
        });
      } else {
        const sent = await api('/counselor/messages', 'POST', {
          classroomId: chatStudent.classroomId,
          studentId: chatStudent.id,
          content: replyText.trim(),
        });
        setMessages((prev) => [
          ...prev.map((m) => (
            String(m.studentId) === String(chatStudent.id) && m.senderRole === 'student'
              ? { ...m, isRead: true }
              : m
          )),
          sent,
        ]);
      }
      setReplyText('');
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handleAppointmentStatus(appt, status) {
    const counselorNote = apptNotes[appt.id] ?? appt.counselorNote ?? '';
    try {
      if (demoMode) {
        updateDemoAppointment(appt.id, { status, counselorNote });
      } else {
        await api(`/counselor/appointments/${appt.id}`, 'PUT', { status, counselorNote });
        setAppointments((list) => list.map((a) => (a.id === appt.id ? { ...a, status, counselorNote } : a)));
      }
      notify(`Đã cập nhật lịch hẹn của ${appt.studentName} sang "${APPOINTMENT_STATUS_META[status].label}".`);
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handlePostAnnouncement(e) {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim()) return;
    const targetCls = classrooms.find((c) => String(c.id) === String(annClassId));
    try {
      if (demoMode) {
        postDemoAnnouncement({
          classroomId: annClassId,
          className: targetCls ? targetCls.name : 'Toàn khối 12',
          title: annTitle.trim(),
          content: annContent.trim(),
        });
      } else {
        const cid = targetCls ? targetCls.id : classrooms[0]?.id;
        if (!cid) { notify('Hãy tạo ít nhất 1 lớp học trước khi gửi thông báo.', 'error'); return; }
        const created = await api('/counselor/announcements', 'POST', { classroomId: cid, title: annTitle.trim(), content: annContent.trim() });
        setAnnouncements((prev) => [created, ...prev]);
      }
      setAnnTitle('');
      setAnnContent('');
      notify('Đã gửi thông báo tới học sinh trong lớp.');
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handleDeleteAnnouncement(id) {
    try {
      if (demoMode) deleteDemoAnnouncement(id);
      else {
        await api(`/counselor/announcements/${id}`, 'DELETE');
        setAnnouncements((prev) => prev.filter((a) => a.id !== id));
      }
      notify('Đã xóa thông báo.');
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handleAddExam(e) {
    e.preventDefault();
    if (!examDraft.title.trim()) return;
    const targetCls = classrooms.find((c) => String(c.id) === String(examDraft.classroomId));
    const payload = {
      title: examDraft.title.trim(),
      subject: examDraft.subject,
      examType: examDraft.examType,
      year: Number(examDraft.year) || 2026,
      classroomId: targetCls ? targetCls.id : null,
      className: targetCls ? targetCls.name : 'Toàn khối 12',
      sourceLabel: examDraft.sourceLabel.trim() || `Tài liệu · ${user?.school || 'Cố vấn THPT'}`,
      url: examDraft.url.trim(),
      description: examDraft.description.trim(),
    };
    try {
      if (demoMode) {
        addDemoExamMaterial({ ...payload, classroomId: examDraft.classroomId });
      } else {
        const created = await api('/counselor/exam-materials', 'POST', payload);
        setExamMaterials((prev) => [created, ...prev]);
      }
      setExamDraft({ title: '', subject: 'math', examType: 'mock', year: '2026', classroomId: 'all', sourceLabel: '', url: '', description: '' });
      setShowAddExam(false);
      notify('Đã lưu đề thi / tài liệu vào kho lớp.');
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handleDeleteExam(id) {
    try {
      if (demoMode) deleteDemoExamMaterial(id);
      else {
        await api(`/counselor/exam-materials/${id}`, 'DELETE');
        setExamMaterials((prev) => prev.filter((item) => item.id !== id));
      }
      notify('Đã xóa tài liệu khỏi kho.');
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  const hollandNarrative = activeStudent?.hollandCode ? describeHollandProfile([...activeStudent.hollandCode]) : null;

  const overviewListTitle = {
    all: `Cần ưu tiên xử lý (${overviewTriageList.length})`,
    needs_reply: `Học sinh cần phản hồi (${overviewTriageList.length})`,
    no_safe: `Học sinh thiếu NV an toàn (${overviewTriageList.length})`,
    complete: `Học sinh đã hoàn thiện hồ sơ (${overviewTriageList.length})`,
  }[kpiFilter] || `Danh sách lọc (${overviewTriageList.length})`;

  return (
    <div className="portal-page counselor-portal">
      {/* ==================== 1. OVERVIEW ==================== */}
      {section === 'overview' && (
        <>
          <PageTitle
            title={user?.school || 'Cố vấn THPT'}
            action={
              <div className="button-row">
                <Button onClick={handleExportCsv}><Download size={15} /> CSV</Button>
                <Link to="counselor-classes" className="button primary"><KeyRound size={15} /> Lớp học</Link>
              </div>
            }
          />

          <KpiFilterStrip
            summary={summary}
            classroomsCount={classrooms.length}
            activeFilter={kpiFilter}
            onSelect={setKpiFilter}
          />

          <section className="panel">
            <div className="panel-head-row">
              <h2>
                {kpiFilter === 'complete' ? <CheckCircle2 size={17} /> : <AlertTriangle size={17} />}
                {overviewListTitle}
              </h2>
              <Link to="counselor-students" className="text-link">Mở danh sách đầy đủ</Link>
            </div>
            {overviewTriageList.length > 0 ? (
              <div className="co-triage-list">
                {overviewTriageList.map((st) => {
                  const t = triageMap.get(st.id);
                  return (
                    <div key={st.id} className="co-triage-row">
                      <div className="co-triage-info">
                        <div className="co-triage-name-line">
                          <strong>{st.name}</strong>
                          <span className="caption">
                            {st.className} · {st.hollandCode || 'Chưa Holland'} · {st.bestThpt != null ? `${st.bestThpt.toLocaleString('vi-VN')}đ (${st.bestCombo})` : 'Chưa điểm'} · {st.wishes.length} NV
                          </span>
                        </div>
                        <div className="co-flags-row">
                          {t?.flags.length ? t.flags.map((f) => (
                            <span key={f.key} className={`co-flag ${f.tone}`}>{f.label}</span>
                          )) : <span className="co-flag good">Hồ sơ đầy đủ</span>}
                        </div>
                      </div>
                      <div className="co-triage-actions">
                        {t?.awaitingReply && (
                          <Link
                            to="counselor-messages"
                            onClick={() => setActiveChatStudentId(st.id)}
                            className="button primary"
                          >
                            <MessageSquareText size={14} /> Trả lời
                          </Link>
                        )}
                        <Link
                          to="counselor-students"
                          onClick={() => setSelectedStudentId(st.id)}
                          className="button"
                        >
                          Xem hồ sơ
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="caption">Không có học sinh nào trong nhóm lọc này.</p>
            )}
          </section>

          <div className="portal-two-col">
            <section className="panel">
              <h2>Phổ sở thích Holland khối 12</h2>
              <div className="cohort-bars">
                {hollandDistribution.map((item) => (
                  <div key={item.code} className="cohort-bar-row">
                    <span className="cohort-code">{item.code}</span>
                    <span className="cohort-name">{item.name}</span>
                    <div className="progress-track"><div className="progress-fill" style={{ width: `${item.count ? Math.max(12, item.pct) : 0}%` }} /></div>
                    <strong>{item.count}</strong>
                  </div>
                ))}
              </div>
            </section>
            <section className="panel">
              <h2>Nhóm ngành học sinh chọn nhiều nhất</h2>
              {topFields.length ? (
                <ul className="top-field-list">
                  {topFields.map((item, idx) => (
                    <li key={item.key}><span className="rank-dot">{idx + 1}</span><span>{item.name}</span><strong>{item.count} NV</strong></li>
                  ))}
                </ul>
              ) : <p className="caption">Chưa có dữ liệu nguyện vọng.</p>}
            </section>
          </div>
        </>
      )}

      {/* ==================== 2. CLASSROOMS & JOIN CODES ==================== */}
      {section === 'classes' && (
        <>
          <PageTitle title="Lớp học & Mã mời" />

          <section className="panel">
            <h2><Plus size={18} /> Tạo lớp học mới</h2>
            <form onSubmit={handleCreateClass} className="class-create-form">
              <label>Tên lớp / Nhóm hướng nghiệp
                <input required value={newClassName} onChange={(e) => setNewClassName(e.target.value)} placeholder="VD: Lớp 12A3 · Ban Xã hội" />
              </label>
              <label>Niên khóa
                <input value={newClassYear} onChange={(e) => setNewClassYear(e.target.value)} placeholder="2026-2027" />
              </label>
              <Button className="primary" type="submit"><KeyRound size={15} /> Tạo lớp & Sinh mã mời</Button>
            </form>
          </section>

          <div className="classroom-grid">
            {classrooms.map((cls) => {
              const members = students.filter((s) => String(s.classroomId) === String(cls.id));
              const inviteUrl = `${window.location.origin}${window.location.pathname}#/student-counselor?join=${encodeURIComponent(cls.joinCode)}`;
              return (
                <article key={cls.id} className="panel classroom-card">
                  <div className="classroom-card-head">
                    <div>
                      <span className="caption">{cls.schoolName} · {cls.academicYear}</span>
                      <h2>{cls.name}</h2>
                    </div>
                    <span className={`status-pill tone-${cls.isOpen ? 'good' : 'warn'}`}>
                      {cls.isOpen ? 'Đang mở mã' : 'Đã khóa mã'}
                    </span>
                  </div>

                  <div className="join-code-box">
                    <div>
                      <small className="caption">MÃ THAM GIA LỚP</small>
                      <strong className="join-code-value">{cls.joinCode}</strong>
                    </div>
                    <div className="button-row">
                      <Button onClick={() => copyClip(cls.joinCode, notify, `Đã sao chép mã lớp ${cls.joinCode}`)}><Copy size={14} /> Mã lớp</Button>
                      <Button onClick={() => copyClip(inviteUrl, notify, 'Đã sao chép link mời vào lớp!')}><Link2 size={14} /> Link mời</Button>
                    </div>
                  </div>

                  <div className="classroom-meta-bar">
                    <span><Users size={15} /> <strong>{members.length}</strong> học sinh</span>
                    <Button onClick={() => handleToggleClassOpen(cls)}>
                      {cls.isOpen ? <><Lock size={14} /> Khóa mã</> : <><Unlock size={14} /> Mở lại mã</>}
                    </Button>
                  </div>

                  {members.length > 0 ? (
                    <ul className="class-member-list">
                      {members.map((st) => (
                        <li key={st.id}>
                          <div>
                            <strong>{st.name}</strong>
                            <small className="caption"> · {st.hollandCode || 'Chưa Holland'} · {st.wishes?.length || 0} NV</small>
                          </div>
                          <button type="button" className="icon-button danger" aria-label={`Gỡ ${st.name} khỏi lớp`} title="Gỡ học sinh khỏi lớp" onClick={() => handleRemoveMember(cls.id, st)}>
                            <UserMinus size={15} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="caption">Chưa có học sinh nào nhập mã <strong>{cls.joinCode}</strong>.</p>
                  )}
                </article>
              );
            })}
          </div>
        </>
      )}

      {/* ==================== 3. STUDENTS & DOSSIERS ==================== */}
      {section === 'students' && (
        <>
          <PageTitle
            title="Học sinh"
            action={<Button onClick={handleExportCsv}><Download size={15} /> Xuất CSV</Button>}
          />

          <KpiFilterStrip
            summary={summary}
            classroomsCount={classrooms.length}
            activeFilter={kpiFilter}
            onSelect={setKpiFilter}
          />

          <div className="counselor-workspace">
            <aside className="panel student-roster-panel" aria-label="Danh sách học sinh">
              <div className="roster-head">
                <h2><Users size={17} /> Danh sách ({filteredStudents.length}/{students.length})</h2>
                {classrooms.length > 1 && (
                  <select aria-label="Lọc theo lớp" value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
                    <option value="">Tất cả {classrooms.length} lớp</option>
                    {classrooms.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                )}
                <div className="search-input">
                  <Search size={15} />
                  <input aria-label="Tìm học sinh" placeholder="Tìm tên, lớp, mã Holland…" value={query} onChange={(e) => setQuery(e.target.value)} />
                </div>
                <div className="status-filter-pills">
                  {[
                    ['all', 'Tất cả'],
                    ['needs_reply', 'Chờ phản hồi'],
                    ['no_safe', 'Thiếu NV an toàn'],
                    ['no_scores', 'Chưa nhập điểm'],
                    ['complete', 'Hoàn thiện'],
                  ].map(([val, label]) => (
                    <button key={val} type="button" className={kpiFilter === val ? 'active' : ''} onClick={() => setKpiFilter(val)}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="co-roster-scroll">
                {filteredStudents.map((st) => {
                  const t = triageMap.get(st.id);
                  const meta = COUNSELOR_STATUS_META[st.reviewStatus] || COUNSELOR_STATUS_META.pending;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      className={`co-roster-card ${activeStudent?.id === st.id ? 'active' : ''}`}
                      onClick={() => setSelectedStudentId(st.id)}
                    >
                      <div className="co-roster-top">
                        <strong>{st.name}</strong>
                        <span className={`status-pill tone-${meta.tone}`}>{meta.label}</span>
                      </div>
                      <div className="co-roster-meta">
                        <span>{st.className}</span><span>·</span>
                        <span>{st.hollandCode || '—'}</span><span>·</span>
                        <span>{st.bestThpt != null ? `${st.bestThpt.toLocaleString('vi-VN')}đ` : 'Chưa điểm'}</span><span>·</span>
                        <span>{st.wishes.length} NV</span>
                      </div>
                      {t?.flags.length > 0 && (
                        <div className="co-flags-row">
                          {t.flags.map((f) => (
                            <span key={f.key} className={`co-flag ${f.tone}`}>{f.label}</span>
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
                {!filteredStudents.length && <p className="caption">Không có học sinh khớp bộ lọc.</p>}
              </div>
            </aside>

            <section className="panel student-dossier-panel" aria-label="Hồ sơ tư vấn học sinh">
              {activeStudent ? (
                <>
                  <div className="dossier-header">
                    <div>
                      <span className="pill">{activeStudent.className} · {activeStudent.school}</span>
                      <h2>{activeStudent.name}</h2>
                      <p className="caption">{activeStudent.email}</p>
                    </div>
                    <div className="button-row">
                      <Link to="counselor-messages" onClick={() => setActiveChatStudentId(activeStudent.id)} className="button">
                        <MessageSquareText size={15} /> Nhắn tin
                      </Link>
                      <span className={`status-pill large tone-${(COUNSELOR_STATUS_META[activeStudent.reviewStatus] || COUNSELOR_STATUS_META.pending).tone}`}>
                        {(COUNSELOR_STATUS_META[activeStudent.reviewStatus] || COUNSELOR_STATUS_META.pending).label}
                      </span>
                    </div>
                  </div>

                  {activeTriage?.flags.length > 0 && (
                    <div className="co-dossier-alert">
                      <div className="co-flags-row">
                        <AlertTriangle size={15} />
                        <strong>Cần chú ý:</strong>
                        {activeTriage.flags.map((f) => (
                          <span key={f.key} className={`co-flag ${f.tone}`}>{f.label}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="dossier-metrics">
                    <div>
                      <span><Compass size={14} /> Holland</span>
                      <strong>{activeStudent.hollandCode || 'Chưa làm'}</strong>
                    </div>
                    <div>
                      <span><Award size={14} /> THPT cao nhất</span>
                      <strong>{activeStudent.bestThpt != null ? `${activeStudent.bestThpt.toLocaleString('vi-VN')}/30 (${activeStudent.bestCombo})` : 'Chưa nhập'}</strong>
                    </div>
                    <div>
                      <span><GraduationCap size={14} /> ĐGNL ĐHQG-HCM</span>
                      <strong>{activeStudent.dgnl != null ? `${activeStudent.dgnl}/1200` : 'Chưa có'}</strong>
                    </div>
                    <div>
                      <span><Bookmark size={14} /> Phân bổ NV</span>
                      <strong>
                        {activeStudent.wishes.length} NV
                        {activeTriage?.compared > 0 && (
                          <small style={{ display: 'block', fontSize: 11, fontWeight: 550, color: 'var(--ug-text-2)' }}>
                            {activeTriage.reach} Vươn · {activeTriage.match} Vừa · {activeTriage.safe} An toàn
                          </small>
                        )}
                      </strong>
                    </div>
                  </div>

                  {hollandNarrative && (
                    <div className="dossier-holland-box">
                      <strong>Nhận định Holland ({activeStudent.hollandCode}):</strong>
                      <p>{hollandNarrative.headline.replace(/\.+$/, '')}. {hollandNarrative.summary}</p>
                    </div>
                  )}

                  <div className="dossier-section">
                    <h3>Danh sách nguyện vọng dự kiến</h3>
                    {activeTriage?.evaluatedWishes.length ? (
                      <ol className="dossier-wishes">
                        {activeTriage.evaluatedWishes.map(({ wish: w, tier, cmp }, idx) => (
                          <li key={`${w.majorId}-${idx}`} className="co-wish-row">
                            <div className="co-wish-row-main">
                              <span className="wish-index-chip">NV{idx + 1}</span>
                              <div>
                                <strong>{w.name}</strong>
                                <span className="caption"> · {w.universityId} ({fields[w.field]?.name || w.field})</span>
                                {w.note && <p className="caption" style={{ margin: '3px 0 0' }}>Ghi chú HS: “{w.note}”</p>}
                              </div>
                            </div>
                            {tier !== 'unknown' && (
                              <span className={`co-tier-dot ${tier}`}>
                                {TIER_LABEL[tier]}{cmp?.diff != null ? ` (${cmp.diff >= 0 ? '+' : ''}${cmp.diff.toLocaleString('vi-VN', { maximumFractionDigits: 2 })})` : ''}
                              </span>
                            )}
                          </li>
                        ))}
                      </ol>
                    ) : <p className="dossier-empty-warn"><AlertTriangle size={15} /> Học sinh chưa lưu nguyện vọng nào.</p>}
                  </div>

                  <div className="dossier-section">
                    <h3><MessageSquareText size={16} /> Gửi nhận xét vào kế hoạch nguyện vọng</h3>

                    <div className="co-quick-bar" style={{ marginBottom: 10 }}>
                      <span className="co-quick-label"><Sparkles size={12} style={{ verticalAlign: '-2px', marginRight: 3 }} />Mẫu góp ý nhanh:</span>
                      {noteTemplates.map((tpl) => (
                        <button
                          key={tpl.id}
                          type="button"
                          className="co-quick-chip"
                          onClick={() => {
                            setNoteStatus(tpl.suggestedStatus);
                            setNoteContent(tpl.text);
                            requestAnimationFrame(() => noteInputRef.current?.focus());
                          }}
                        >
                          {tpl.label}
                        </button>
                      ))}
                    </div>

                    <form onSubmit={submitPlanNote} className="counselor-note-form">
                      <div className="note-status-row">
                        {[['need_attention', 'Cần bổ sung'], ['reviewed', 'Đã góp ý'], ['approved', 'Kế hoạch ổn định']].map(([val, label]) => (
                          <label key={val} className={`status-radio ${noteStatus === val ? 'selected' : ''}`}>
                            <input type="radio" name="counselorStatus" value={val} checked={noteStatus === val} onChange={() => setNoteStatus(val)} />
                            {label}
                          </label>
                        ))}
                      </div>
                      <textarea
                        ref={noteInputRef}
                        aria-label="Nội dung góp ý tư vấn cho học sinh"
                        rows={3}
                        value={noteContent}
                        onChange={(e) => setNoteContent(e.target.value)}
                        placeholder={`Ghi nhận xét về tổ hợp, chiến lược nguyện vọng cho ${activeStudent.name}…`}
                        required
                      />
                      <div><Button className="primary" type="submit" busy={savingNote}><Send size={15} /> Gửi góp ý tới học sinh</Button></div>
                    </form>
                    {(activeStudent.notes || []).length > 0 && (
                      <div className="note-history">
                        <h4>Lịch sử góp ý ({activeStudent.notes.length})</h4>
                        {activeStudent.notes.map((n) => (
                          <article key={n.id} className="note-history-card">
                            <div className="note-history-head">
                              <strong>{n.counselorName || 'Cố vấn'}</strong>
                              <span className={`status-pill tone-${(COUNSELOR_STATUS_META[n.status] || COUNSELOR_STATUS_META.reviewed).tone}`}>
                                {(COUNSELOR_STATUS_META[n.status] || COUNSELOR_STATUS_META.reviewed).label}
                              </span>
                              <span className="caption">{formatDate(n.createdAt)}</span>
                            </div>
                            <p>{n.content}</p>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              ) : <Empty title="Chưa có học sinh">Hãy tạo lớp và gửi mã lớp cho học sinh tham gia.</Empty>}
            </section>
          </div>
        </>
      )}

      {/* ==================== 4. 2-WAY MESSAGING & Q&A ==================== */}
      {section === 'messages' && (
        <>
          <PageTitle title="Hỏi đáp" />

          <div className="counselor-workspace chat-workspace">
            <aside className="panel student-roster-panel">
              <div className="roster-head"><h2>Hộp thư lớp ({students.length})</h2></div>
              <div className="co-roster-scroll">
                {sortedChatStudents.map((st) => {
                  const t = triageMap.get(st.id);
                  const lastMsg = t?.lastMsg;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      className={`co-roster-card ${chatStudent?.id === st.id ? 'active' : ''}`}
                      onClick={() => setActiveChatStudentId(st.id)}
                    >
                      <div className="co-roster-top">
                        <strong>{st.name}</strong>
                        {t?.awaitingReply ? (
                          <span className="status-pill tone-warn"><Clock size={11} style={{ marginRight: 3 }} /> Chờ phản hồi</span>
                        ) : t?.thread.length ? (
                          <span className="status-pill tone-good">Đã phản hồi</span>
                        ) : (
                          <span className="caption">{st.className}</span>
                        )}
                      </div>
                      <p className="chat-preview" style={{ margin: 0 }}>{lastMsg ? lastMsg.content : 'Chưa có tin nhắn'}</p>
                    </button>
                  );
                })}
              </div>
            </aside>

            <section className="panel chat-panel">
              {chatStudent ? (
                <>
                  <div className="co-chat-head">
                    <div>
                      <div className="co-chat-head-left">
                        <h2>{chatStudent.name}</h2>
                        {chatTriage?.awaitingReply ? (
                          <span className="status-pill tone-warn">Chờ phản hồi</span>
                        ) : activeThreadMessages.length > 0 ? (
                          <span className="status-pill tone-good">Đã phản hồi</span>
                        ) : null}
                      </div>
                      <p className="caption" style={{ margin: '4px 0 0' }}>
                        {chatStudent.className} · Holland {chatStudent.hollandCode || '—'} · {chatStudent.bestThpt != null ? `${chatStudent.bestThpt.toLocaleString('vi-VN')}đ` : 'Chưa điểm'} · {chatStudent.wishes.length} NV
                      </p>
                      {chatTriage?.flags.length > 0 && (
                        <div className="co-flags-row" style={{ marginTop: 6 }}>
                          {chatTriage.flags.filter((f) => f.key !== 'awaiting_reply').map((f) => (
                            <span key={f.key} className={`co-flag ${f.tone}`}>{f.label}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    <Link to="counselor-students" onClick={() => setSelectedStudentId(chatStudent.id)} className="button">Xem hồ sơ</Link>
                  </div>

                  <div className="co-chat-thread" aria-label="Lịch sử tin nhắn">
                    {activeThreadMessages.length ? activeThreadMessages.map((msg) => (
                      <div key={msg.id} className={`co-bubble ${msg.senderRole === 'counselor' ? 'mine' : 'theirs'}`}>
                        <div className="co-bubble-meta">
                          <strong>{msg.senderName}</strong>
                          <span>{formatTime(msg.createdAt)}</span>
                        </div>
                        <p>{msg.content}</p>
                      </div>
                    )) : (
                      <div className="co-chat-empty">
                        Chưa có tin nhắn nào với {chatStudent.name}. Chọn mẫu trả lời nhanh hoặc nhắn tin bên dưới.
                      </div>
                    )}
                  </div>

                  <div className="co-quick-bar" aria-label="Mẫu trả lời nhanh">
                    <span className="co-quick-label"><Sparkles size={12} style={{ verticalAlign: '-2px', marginRight: 3 }} />Trả lời nhanh:</span>
                    {chatTemplates.map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        className="co-quick-chip"
                        onClick={() => {
                          setReplyText(tpl.text);
                          requestAnimationFrame(() => replyInputRef.current?.focus());
                        }}
                      >
                        {tpl.label}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={submitReply} className="co-composer">
                    <textarea
                      ref={replyInputRef}
                      rows={2}
                      aria-label="Nhập tin nhắn trả lời học sinh"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          submitReply(e);
                        }
                      }}
                      placeholder={`Trả lời ${chatStudent.name}… (Enter để gửi)`}
                      required
                    />
                    <Button className="primary" type="submit"><Send size={15} /> Gửi</Button>
                  </form>
                </>
              ) : <Empty title="Chọn học sinh để nhắn tin">Chưa có học sinh nào trong lớp.</Empty>}
            </section>
          </div>
        </>
      )}

      {/* ==================== 5. 1-1 APPOINTMENTS ==================== */}
      {section === 'appointments' && (
        <>
          <PageTitle title="Lịch hẹn 1-1" />

          <div className="portal-stack">
            {appointments.length ? appointments.map((appt) => {
              const meta = APPOINTMENT_STATUS_META[appt.status] || APPOINTMENT_STATUS_META.pending;
              return (
                <article key={appt.id} className="panel appointment-card">
                  <div className="dossier-header">
                    <div>
                      <span className="pill">{appt.className} · {appt.mode === 'online' ? 'Trực tuyến (Meet/Zoom)' : 'Trực tiếp tại trường'}</span>
                      <h2>{appt.studentName}</h2>
                      <p className="caption"><CalendarClock size={13} /> Thời gian: <strong>{appt.scheduledAt}</strong></p>
                    </div>
                    <span className={`status-pill large tone-${meta.tone}`}>{meta.label}</span>
                  </div>
                  <p className="appt-topic"><strong>Nội dung:</strong> {appt.topic}</p>
                  <div className="appt-counselor-box">
                    <input
                      aria-label={`Ghi chú lịch hẹn của ${appt.studentName}`}
                      value={apptNotes[appt.id] ?? appt.counselorNote ?? ''}
                      onChange={(e) => setApptNotes((m) => ({ ...m, [appt.id]: e.target.value }))}
                      placeholder="Ghi chú gửi học sinh (link Meet, phòng tư vấn hoặc tóm tắt buổi gặp)…"
                    />
                    <div className="button-row">
                      <Button className="primary" onClick={() => handleAppointmentStatus(appt, 'confirmed')}><Check size={14} /> Xác nhận</Button>
                      <Button onClick={() => handleAppointmentStatus(appt, 'completed')}>Hoàn thành</Button>
                      <Button className="danger-outline" onClick={() => handleAppointmentStatus(appt, 'cancelled')}>Hủy</Button>
                    </div>
                  </div>
                </article>
              );
            }) : <Empty title="Chưa có lịch hẹn tư vấn nào">Khi học sinh đặt lịch từ mục Cố vấn & Lớp học, yêu cầu sẽ hiện ở đây.</Empty>}
          </div>
        </>
      )}

      {/* ==================== 6. EXAM MATERIALS ARCHIVE ==================== */}
      {section === 'exams' && (
        <>
          <PageTitle
            title="Kho đề thi"
            action={
              <Button className="primary" onClick={() => setShowAddExam((v) => !v)}>
                <Plus size={15} /> Thêm tài liệu
              </Button>
            }
          />

          <section className="kpi-grid-4" aria-label="Thống kê kho đề thi">
            <article className="panel kpi-tile">
              <span className="kpi-label">Tổng tài liệu & đề thi</span>
              <strong className="kpi-value">{examMaterials.length}</strong>
              <small>THPT & ĐGNL / TSA</small>
            </article>
            <article className="panel kpi-tile">
              <span className="kpi-label">Đề chính thức</span>
              <strong className="kpi-value">{examMaterials.filter((e) => e.examType === 'official').length}</strong>
              <small>TN THPT & ĐGNL các năm</small>
            </article>
            <article className="panel kpi-tile">
              <span className="kpi-label">Đề tham khảo / Minh họa</span>
              <strong className="kpi-value">{examMaterials.filter((e) => e.examType === 'reference').length}</strong>
              <small>Cấu trúc GDPT 2018 & ĐHQG</small>
            </article>
            <article className="panel kpi-tile">
              <span className="kpi-label">Đề thi thử & Cố vấn thêm</span>
              <strong className="kpi-value">{examMaterials.filter((e) => e.examType === 'mock' || !e.isSystem).length}</strong>
              <small>{examMaterials.filter((e) => !e.isSystem).length} tài liệu lớp</small>
            </article>
          </section>

          {showAddExam && (
            <section className="panel">
              <h2><FileText size={18} /> Thêm đề thi / tài liệu cho lớp</h2>
              <form onSubmit={handleAddExam} className="admin-inline-form">
                <div className="admin-cutoff-grid">
                  <label>Tiêu đề đề thi / tài liệu
                    <input required value={examDraft.title} onChange={(e) => setExamDraft((d) => ({ ...d, title: e.target.value }))} placeholder="VD: Đề thi thử Toán lần 2" />
                  </label>
                  <label>Môn học / Kỳ thi
                    <select value={examDraft.subject} onChange={(e) => setExamDraft((d) => ({ ...d, subject: e.target.value }))}>
                      {Object.entries(EXAM_SUBJECTS).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
                    </select>
                  </label>
                  <label>Loại đề
                    <select value={examDraft.examType} onChange={(e) => setExamDraft((d) => ({ ...d, examType: e.target.value }))}>
                      {Object.entries(EXAM_TYPES).map(([k, meta]) => <option key={k} value={k}>{meta.label}</option>)}
                    </select>
                  </label>
                  <label>Năm thi
                    <input type="number" min="2018" max="2030" required value={examDraft.year} onChange={(e) => setExamDraft((d) => ({ ...d, year: e.target.value }))} />
                  </label>
                  <label>Chia sẻ tới lớp
                    <select value={examDraft.classroomId} onChange={(e) => setExamDraft((d) => ({ ...d, classroomId: e.target.value }))}>
                      <option value="all">Tất cả lớp của tôi (Toàn khối 12)</option>
                      {classrooms.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.joinCode})</option>)}
                    </select>
                  </label>
                  <label>Nguồn đề
                    <input value={examDraft.sourceLabel} onChange={(e) => setExamDraft((d) => ({ ...d, sourceLabel: e.target.value }))} placeholder="VD: Sở GD&ĐT TP.HCM hoặc Tổ Toán 12" />
                  </label>
                </div>
                <label>Link file PDF / Google Drive / Trang chứa đề
                  <input type="url" value={examDraft.url} onChange={(e) => setExamDraft((d) => ({ ...d, url: e.target.value }))} placeholder="https://..." />
                </label>
                <label>Ghi chú / Dặn dò học sinh
                  <textarea rows={2} value={examDraft.description} onChange={(e) => setExamDraft((d) => ({ ...d, description: e.target.value }))} placeholder="VD: Làm trong 90 phút, chú ý phần Đúng/Sai…" />
                </label>
                <div className="portal-actions-row">
                  <Button className="primary" type="submit"><Plus size={15} /> Lưu vào kho đề</Button>
                  <Button type="button" onClick={() => setShowAddExam(false)}>Hủy</Button>
                </div>
              </form>
            </section>
          )}

          <section className="panel">
            <div className="exam-filter-bar">
              <div className="search-input">
                <Search size={16} />
                <input aria-label="Tìm đề thi hoặc tài liệu" placeholder="Tìm theo tên đề, môn học, nguồn đề…" value={examQuery} onChange={(e) => setExamQuery(e.target.value)} />
              </div>
              <select aria-label="Lọc theo môn học" value={examSubject} onChange={(e) => setExamSubject(e.target.value)}>
                <option value="">Tất cả môn</option>
                {Object.entries(EXAM_SUBJECTS).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
              </select>
              <select aria-label="Lọc theo năm" value={examYear} onChange={(e) => setExamYear(e.target.value)}>
                <option value="">Tất cả năm</option>
                {examYears.map((y) => <option key={y} value={y}>Năm {y}</option>)}
              </select>
            </div>
            <div className="status-filter-pills" style={{ marginBottom: 16 }}>
              {[['all', `Tất cả (${examMaterials.length})`], ...Object.entries(EXAM_TYPES).map(([k, m]) => [k, m.label])].map(([val, label]) => (
                <button key={val} type="button" className={examType === val ? 'active' : ''} onClick={() => setExamType(val)}>{label}</button>
              ))}
            </div>

            {filteredExams.length ? (
              <div className="exam-card-grid">
                {filteredExams.map((item) => {
                  const typeMeta = EXAM_TYPES[item.examType] || EXAM_TYPES.guide;
                  return (
                    <article key={item.id} className="exam-material-card">
                      <div className="exam-card-top">
                        <div className="exam-card-badges">
                          <span className={`status-pill tone-${typeMeta.tone}`}>{typeMeta.label}</span>
                          <span className="pill">{EXAM_SUBJECTS[item.subject] || item.subject}</span>
                          <span className="status-pill tone-neutral">{item.year}</span>
                        </div>
                        {!item.isSystem && (
                          <button type="button" className="icon-button danger" aria-label={`Xóa tài liệu ${item.title}`} onClick={() => handleDeleteExam(item.id)}>
                            <Trash2 size={15} />
                          </button>
                        )}
                      </div>
                      <h3>{item.title}</h3>
                      {item.description && <p className="exam-card-desc">{item.description}</p>}
                      <div className="exam-card-footer">
                        <span className="caption">
                          {item.sourceLabel} · {item.isSystem ? 'Kho chuẩn UniGate' : item.className || 'Toàn khối 12'}
                        </span>
                        {item.url && (
                          <a href={item.url} target="_blank" rel="noreferrer" className="button">
                            Mở đề <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <Empty title="Chưa có đề thi khớp bộ lọc">Thử chọn môn khác hoặc bấm "Thêm tài liệu".</Empty>
            )}
          </section>
        </>
      )}

      {/* ==================== 7. CLASS ANNOUNCEMENTS ==================== */}
      {section === 'announcements' && (
        <>
          <PageTitle title="Thông báo lớp" />

          <section className="panel">
            <h2><Bell size={18} /> Tạo thông báo mới</h2>
            <form onSubmit={handlePostAnnouncement} className="admin-inline-form">
              <div className="admin-cutoff-grid">
                <label>Gửi tới lớp
                  <select value={annClassId} onChange={(e) => setAnnClassId(e.target.value)}>
                    <option value="all">Tất cả lớp của tôi (Toàn khối 12)</option>
                    {classrooms.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.joinCode})</option>)}
                  </select>
                </label>
                <label>Tiêu đề thông báo
                  <input required value={annTitle} onChange={(e) => setAnnTitle(e.target.value)} placeholder="VD: Hạn chốt hồ sơ nguyện vọng thử nghiệm" />
                </label>
              </div>
              <label>Nội dung chi tiết
                <textarea required rows={3} value={annContent} onChange={(e) => setAnnContent(e.target.value)} placeholder="Nhập hướng dẫn hoặc nhắc việc cho học sinh…" />
              </label>
              <div><Button className="primary" type="submit"><Send size={15} /> Đăng thông báo</Button></div>
            </form>
          </section>

          <div className="portal-stack">
            {announcements.map((ann) => (
              <article key={ann.id} className="panel">
                <div className="audit-head">
                  <div>
                    <span className="pill">{ann.className}</span>
                    <h3 style={{ margin: '8px 0 4px' }}>{ann.title}</h3>
                  </div>
                  <Button className="danger-outline" onClick={() => handleDeleteAnnouncement(ann.id)} aria-label={`Xóa thông báo ${ann.title}`}><Trash2 size={14} /></Button>
                </div>
                <p style={{ margin: '0 0 6px' }}>{ann.content}</p>
                <small className="caption">Đăng bởi {ann.counselorName} · {formatDate(ann.createdAt)}</small>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
