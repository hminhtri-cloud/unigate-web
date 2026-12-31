import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from './api';
import { combinationScores, fields, normalizeSelectedMajorKeys } from '../shared/domain.mjs';
import { CURATED_EXAM_MATERIALS } from '../data/exam-materials.mjs';
import {
  applyCutoffPatchToMajor,
  buildDemoCohort,
  buildInitialDemoAnnouncements,
  buildInitialDemoAppointments,
  buildInitialDemoAuditLogs,
  buildInitialDemoClassrooms,
  buildInitialDemoCustomNews,
  buildInitialDemoMessages,
  buildInitialDemoNotes,
  buildInitialDemoUsers,
  DEMO_ANNOUNCEMENTS_KEY,
  DEMO_APPOINTMENTS_KEY,
  DEMO_AUDIT_KEY,
  DEMO_CATALOG_OVERRIDES_KEY,
  DEMO_CLASSROOMS_KEY,
  DEMO_CUSTOM_NEWS_KEY,
  DEMO_MESSAGES_KEY,
  DEMO_NOTES_KEY,
  DEMO_UNI_OVERRIDES_KEY,
  DEMO_USERS_KEY,
  generateJoinCode,
  normalizeCombinationsInput,
  ROLE_LABELS,
} from '../shared/roles-demo.mjs';

const Context = createContext(null);
export const useApp = () => useContext(Context);

const DEMO_STORAGE_KEY = 'unigate-demo-state-v1';

const DEMO_PROFILES = {
  student: { id: 'demo', name: 'Nguyễn Minh Khôi', email: 'demo@unigate.local', school: 'THPT Mẫu UniGate', grade: '12', role: 'student', isDemo: true },
  counselor: { id: 'counselor-1', name: 'Cô Trần Thảo Vy', email: 'covan@thpt-mau.edu.vn', school: 'THPT Mẫu UniGate', grade: 'other', role: 'counselor', isDemo: true },
  admin: { id: 'admin-1', name: 'Quản trị UniGate', email: 'admin@unigate.vn', school: 'Hệ thống UniGate', grade: 'other', role: 'admin', isDemo: true },
};

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function applyOverridesToCatalog(baseCatalog, majorOverrides, uniOverrides) {
  if (!baseCatalog) return baseCatalog;
  const deletedMajors = new Set(Object.entries(majorOverrides || {}).filter(([, v]) => v?.__deleted).map(([k]) => k));
  const deletedUnis = new Set(Object.entries(uniOverrides || {}).filter(([, v]) => v?.__deleted).map(([k]) => k));

  const baseUnis = baseCatalog.universities
    .filter((u) => !deletedUnis.has(u.id))
    .map((u) => (uniOverrides?.[u.id] ? { ...u, ...uniOverrides[u.id] } : u));
  const existingUniIds = new Set(baseUnis.map((u) => u.id));
  const addedUnis = Object.values(uniOverrides || {}).filter((u) => u && !u.__deleted && !existingUniIds.has(u.id));

  const baseMajors = baseCatalog.majors
    .filter((m) => !deletedMajors.has(m.id))
    .map((m) => (majorOverrides?.[m.id] ? { ...m, ...majorOverrides[m.id] } : m));
  const existingMajorIds = new Set(baseMajors.map((m) => m.id));
  const addedMajors = Object.values(majorOverrides || {}).filter((m) => m && !m.__deleted && !existingMajorIds.has(m.id));

  return {
    ...baseCatalog,
    universities: [...addedUnis, ...baseUnis],
    majors: [...addedMajors, ...baseMajors],
  };
}

function buildDemoState(catalog, role = 'student') {
  const majors = catalog?.majors || [];
  const findMajor = (uniId, field) => majors.find((m) => m.universityId === uniId && (!field || m.field === field)) || majors.find((m) => m.universityId === uniId);
  const findWithDirectScore = (uniId, field) =>
    majors.find((m) => m.universityId === uniId && (!field || m.field === field) && (m.admissionScores || []).some((s) => (s.method === 'thpt' && s.scale === 30) || (s.method === 'dgnl' && s.scale === 1200))) ||
    findMajor(uniId, field);
  const picks = [
    findMajor('UIT', '48'),
    findWithDirectScore('UTC2', '48'),
    findWithDirectScore('CTU', '48'),
    findMajor('UEH', '34'),
  ].filter(Boolean);
  const uniquePicks = [];
  for (const m of picks) if (!uniquePicks.some((x) => x.id === m.id)) uniquePicks.push(m);
  if (uniquePicks.length < 3) {
    for (const m of majors) {
      if (!uniquePicks.some((x) => x.id === m.id)) uniquePicks.push(m);
      if (uniquePicks.length >= 4) break;
    }
  }
  const demoSubjects = { math: 8.6, literature: 7.5, physics: 8.2, english: 8.5 };
  const selectedKeys = normalizeSelectedMajorKeys(
    uniquePicks.slice(0, 3).map((m) => `${m.field}|${m.name}`),
    majors,
  );
  return {
    user: DEMO_PROFILES[role] || DEMO_PROFILES.student,
    results: [{
      id: 'demo-result-1',
      code: 'IRA',
      scores: { R: 39, I: 44, A: 36, S: 30, E: 28, C: 31 },
      createdAt: '2026-12-10T09:00:00Z',
    }],
    scores: {
      subjects: demoSubjects,
      dgnl: 935,
      combinations: combinationScores(demoSubjects),
      admissionProfile: {
        confirmed: true,
        examSubjects: ['math', 'literature', 'physics', 'english'],
        otherScores: {},
        extras: {
          priority: { area: 'KV2', group: 'none', description: '' },
          school: { name: 'THPT Mẫu UniGate', province: 'TP. Hồ Chí Minh', code: '', priorityList: 'unknown', listName: '', listYear: 2026 },
          certificates: [{ type: 'ielts-academic', name: '', score: '7.0', issuedOn: '2026-05-15' }],
          awards: [],
          notes: 'Hồ sơ mẫu để trải nghiệm nhanh UniGate.',
        },
      },
    },
    wishes: uniquePicks.map((m, i) => ({
      majorId: m.id,
      position: i,
      note: i === 0 ? 'Nguyện vọng mục tiêu yêu thích nhất' : i === 1 ? 'Phương án cân bằng điểm chuẩn' : '',
    })),
    compare: uniquePicks.slice(0, 2).map((m) => m.id),
    selectedMajors: selectedKeys,
  };
}

function readDemoState(catalog) {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) return buildDemoState(catalog);
    const parsed = JSON.parse(raw);
    if (!parsed?.user?.isDemo) return buildDemoState(catalog);
    const normalizedMajors = catalog?.majors?.length
      ? normalizeSelectedMajorKeys(Array.isArray(parsed.selectedMajors) ? parsed.selectedMajors : [], catalog.majors)
      : (parsed.selectedMajors || []);
    return { ...parsed, selectedMajors: normalizedMajors, user: { role: 'student', ...parsed.user } };
  } catch {
    return buildDemoState(catalog);
  }
}

export function Provider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [rawCatalog, setRawCatalog] = useState(null);
  const [demoMajorOverrides, setDemoMajorOverrides] = useState(() => readJsonStorage(DEMO_CATALOG_OVERRIDES_KEY, {}));
  const [demoUniOverrides, setDemoUniOverrides] = useState(() => readJsonStorage(DEMO_UNI_OVERRIDES_KEY, {}));
  const [results, setResults] = useState([]);
  const [wishes, setWishes] = useState([]);
  const [scores, setScores] = useState({ subjects: {}, dgnl: null, combinations: [] });
  const [toast, setToast] = useState(null);
  const [compare, setCompare] = useState([]);
  const [selectedMajors, setSelectedMajors] = useState([]);
  const [serverCounselorNotes, setServerCounselorNotes] = useState([]);

  // Demo role stores
  const [demoClassrooms, setDemoClassrooms] = useState(() => readJsonStorage(DEMO_CLASSROOMS_KEY, buildInitialDemoClassrooms()));
  const [demoNotesMap, setDemoNotesMap] = useState(() => readJsonStorage(DEMO_NOTES_KEY, buildInitialDemoNotes()));
  const [demoMessages, setDemoMessages] = useState(() => readJsonStorage(DEMO_MESSAGES_KEY, buildInitialDemoMessages()));
  const [demoAppointments, setDemoAppointments] = useState(() => readJsonStorage(DEMO_APPOINTMENTS_KEY, buildInitialDemoAppointments()));
  const [demoAnnouncements, setDemoAnnouncements] = useState(() => readJsonStorage(DEMO_ANNOUNCEMENTS_KEY, buildInitialDemoAnnouncements()));
  const [demoCustomExams, setDemoCustomExams] = useState(() => readJsonStorage('unigate-demo-exam-materials-v1', []));
  const [demoUsers, setDemoUsers] = useState(() => readJsonStorage(DEMO_USERS_KEY, buildInitialDemoUsers()));
  const [demoAuditLogs, setDemoAuditLogs] = useState(() => readJsonStorage(DEMO_AUDIT_KEY, buildInitialDemoAuditLogs()));
  const [demoCustomNews, setDemoCustomNews] = useState(() => readJsonStorage(DEMO_CUSTOM_NEWS_KEY, buildInitialDemoCustomNews()));

  const demoMode = Boolean(user?.isDemo);

  const catalog = useMemo(
    () => (demoMode ? applyOverridesToCatalog(rawCatalog, demoMajorOverrides, demoUniOverrides) : rawCatalog),
    [rawCatalog, demoMode, demoMajorOverrides, demoUniOverrides],
  );

  const demoExamMaterials = useMemo(
    () => [...demoCustomExams, ...CURATED_EXAM_MATERIALS],
    [demoCustomExams],
  );

  const demoCohort = useMemo(
    () => buildDemoCohort(catalog, { user: DEMO_PROFILES.student, results, scores, wishes }, demoNotesMap, demoClassrooms),
    [catalog, results, scores, wishes, demoNotesMap, demoClassrooms],
  );

  const counselorNotes = useMemo(
    () => (demoMode ? demoNotesMap.demo || [] : serverCounselorNotes),
    [demoMode, demoNotesMap, serverCounselorNotes],
  );

  useEffect(() => {
    if (!user?.id || !catalog || user.isDemo) return;
    try {
      const storageKey = `unigate-major-choices-${user.id}`;
      const raw = localStorage.getItem(storageKey) ?? sessionStorage.getItem(storageKey);
      const saved = JSON.parse(raw || '[]');
      const normalized = normalizeSelectedMajorKeys(Array.isArray(saved) ? saved : [], catalog.majors);
      setSelectedMajors(normalized);
      localStorage.setItem(storageKey, JSON.stringify(normalized));
      sessionStorage.setItem(storageKey, JSON.stringify(normalized));
    } catch {
      setSelectedMajors([]);
    }
  }, [user?.id, user?.isDemo, catalog]);

  useEffect(() => {
    if (!demoMode) return;
    writeJsonStorage(DEMO_STORAGE_KEY, { user, results, wishes, scores, compare, selectedMajors });
  }, [demoMode, user, results, wishes, scores, compare, selectedMajors]);

  function updateSelectedMajors(next) {
    setSelectedMajors(next);
    if (user?.id && !user.isDemo) {
      const key = `unigate-major-choices-${user.id}`;
      try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
      try { sessionStorage.setItem(key, JSON.stringify(next)); } catch {}
    }
  }

  const notify = (message, type = 'success') => setToast({ message, type, id: Date.now() });

  async function refreshCatalog() {
    try {
      const c = await api('/catalog');
      setRawCatalog(c);
    } catch {}
  }

  async function refresh() {
    const [r, w, s] = await Promise.all([api('/results'), api('/wishes'), api('/scores')]);
    setResults(r);
    setWishes(w);
    setScores(s);
  }

  async function loadCounselorNotesForStudent() {
    if (demoMode || !user || user.role !== 'student') return;
    try {
      const notes = await api('/me/counselor-notes');
      if (Array.isArray(notes)) setServerCounselorNotes(notes);
    } catch {}
  }

  async function initialize() {
    setError('');
    setReady(false);
    try {
      let c;
      let offline = false;
      try {
        c = await api('/catalog');
      } catch {
        const localCatalog = await import('../data/catalog.mjs');
        c = {
          universities: localCatalog.universities,
          majors: localCatalog.majors,
          fields,
          updatedAt: '2026-12-27',
        };
        offline = true;
      }
      setRawCatalog(c);
      if (offline) {
        if (sessionStorage.getItem('unigate-demo-active') === '1') {
          const demo = readDemoState(c);
          setUser(demo.user);
          setResults(demo.results);
          setWishes(demo.wishes);
          setScores(demo.scores);
          setCompare(demo.compare || []);
          setSelectedMajors(demo.selectedMajors || []);
        }
        return;
      }
      try {
        const u = await api('/me');
        await refresh();
        setUser({ role: 'student', ...u });
      } catch (e) {
        if (e.status !== 401) throw e;
        if (sessionStorage.getItem('unigate-demo-active') === '1') {
          const demo = readDemoState(c);
          setUser(demo.user);
          setResults(demo.results);
          setWishes(demo.wishes);
          setScores(demo.scores);
          setCompare(demo.compare || []);
          setSelectedMajors(demo.selectedMajors || []);
        }
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setReady(true);
    }
  }

  useEffect(() => {
    initialize();
    const expired = () => {
      setUser((current) => {
        if (current?.isDemo) return current;
        setResults([]); setWishes([]); setCompare([]); setSelectedMajors([]); setServerCounselorNotes([]);
        notify('Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.', 'error');
        return null;
      });
    };
    window.addEventListener('session-expired', expired);
    return () => window.removeEventListener('session-expired', expired);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(timer);
  }, [toast]);

  function startDemo(role = 'student') {
    if (!rawCatalog) return;
    const safeRole = DEMO_PROFILES[role] ? role : 'student';
    const demo = buildDemoState(rawCatalog, safeRole);
    sessionStorage.setItem('unigate-demo-active', '1');
    writeJsonStorage('unigate-composite-extra-demo', {
      hb30: '26.1',
      hbSubjects: { math: '8.9', literature: '8.0', physics: '8.5', english: '8.7' },
      dgnlMath: '235',
    });
    setUser(demo.user);
    setResults(demo.results);
    setWishes(demo.wishes);
    setScores(demo.scores);
    setCompare(demo.compare);
    setSelectedMajors(demo.selectedMajors);
    window.location.hash = safeRole === 'admin' ? '#/admin' : safeRole === 'counselor' ? '#/counselor' : '#/';
    notify(`Đang trải nghiệm chế độ ${ROLE_LABELS[safeRole]} mẫu.`);
  }

  function switchDemoRole(nextRole) {
    if (!demoMode || !DEMO_PROFILES[nextRole]) return;
    setUser(DEMO_PROFILES[nextRole]);
    window.location.hash = nextRole === 'admin' ? '#/admin' : nextRole === 'counselor' ? '#/counselor' : '#/';
    notify(`Đã chuyển sang góc nhìn ${ROLE_LABELS[nextRole]}.`);
  }

  // ── Demo Counselor & Classroom Mutations ──
  function createDemoClassroom({ name, schoolName, academicYear }) {
    const cls = {
      id: `cls-${Date.now()}`,
      name,
      schoolName: schoolName || 'THPT Mẫu UniGate',
      academicYear: academicYear || '2026-2027',
      joinCode: generateJoinCode('UG'),
      isOpen: true,
      counselorName: user?.name || 'Cô Trần Thảo Vy',
      counselorEmail: user?.email || 'covan@thpt-mau.edu.vn',
      memberIds: [],
      createdAt: new Date().toISOString(),
    };
    setDemoClassrooms((prev) => {
      const next = [cls, ...prev];
      writeJsonStorage(DEMO_CLASSROOMS_KEY, next);
      return next;
    });
    return cls;
  }

  function toggleDemoClassroomOpen(classId) {
    setDemoClassrooms((prev) => {
      const next = prev.map((c) => (c.id === classId ? { ...c, isOpen: !c.isOpen } : c));
      writeJsonStorage(DEMO_CLASSROOMS_KEY, next);
      return next;
    });
  }

  function removeDemoMember(classId, studentId) {
    setDemoClassrooms((prev) => {
      const next = prev.map((c) => (c.id === classId ? { ...c, memberIds: (c.memberIds || []).filter((id) => id !== studentId) } : c));
      writeJsonStorage(DEMO_CLASSROOMS_KEY, next);
      return next;
    });
  }

  function joinDemoClassroomByCode(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    const target = demoClassrooms.find((c) => c.joinCode.toUpperCase() === code);
    if (!target) throw new Error(`Không tìm thấy lớp nào có mã "${code}".`);
    if (!target.isOpen) throw new Error('Lớp này hiện đã khóa mã mời. Hãy báo cô mở lại mã lớp.');
    setDemoClassrooms((prev) => {
      const next = prev.map((c) => {
        const cleaned = (c.memberIds || []).filter((id) => id !== 'demo');
        return c.id === target.id ? { ...c, memberIds: ['demo', ...cleaned] } : { ...c, memberIds: cleaned };
      });
      writeJsonStorage(DEMO_CLASSROOMS_KEY, next);
      return next;
    });
    return target;
  }

  function leaveDemoClassroom() {
    setDemoClassrooms((prev) => {
      const next = prev.map((c) => ({ ...c, memberIds: (c.memberIds || []).filter((id) => id !== 'demo') }));
      writeJsonStorage(DEMO_CLASSROOMS_KEY, next);
      return next;
    });
  }

  function addDemoCounselorNote(studentId, { status, content, counselorName, counselorSchool }) {
    const newNote = {
      id: `note-${Date.now()}`,
      studentId,
      status,
      content,
      counselorName: counselorName || 'Cô Trần Thảo Vy',
      counselorSchool: counselorSchool || 'THPT Mẫu UniGate',
      createdAt: new Date().toISOString(),
    };
    setDemoNotesMap((prev) => {
      const next = { ...prev, [studentId]: [newNote, ...(prev[studentId] || [])] };
      writeJsonStorage(DEMO_NOTES_KEY, next);
      return next;
    });
  }

  function sendDemoMessage({ classroomId, studentId, senderRole, senderName, content }) {
    const msg = {
      id: `msg-${Date.now()}`,
      classroomId,
      studentId,
      senderRole,
      senderName,
      content,
      isRead: senderRole === 'counselor',
      createdAt: new Date().toISOString(),
    };
    setDemoMessages((prev) => {
      const marked = senderRole === 'counselor'
        ? prev.map((m) => (m.studentId === studentId && m.senderRole === 'student' ? { ...m, isRead: true } : m))
        : prev;
      const next = [...marked, msg];
      writeJsonStorage(DEMO_MESSAGES_KEY, next);
      return next;
    });
  }

  function markDemoThreadRead(studentId) {
    setDemoMessages((prev) => {
      let changed = false;
      const next = prev.map((m) => {
        if (m.studentId === studentId && m.senderRole === 'student' && !m.isRead) {
          changed = true;
          return { ...m, isRead: true };
        }
        return m;
      });
      if (changed) writeJsonStorage(DEMO_MESSAGES_KEY, next);
      return changed ? next : prev;
    });
  }

  function bookDemoAppointment({ classroomId, className, studentId, studentName, scheduledAt, mode, topic }) {
    const appt = {
      id: `appt-${Date.now()}`,
      classroomId,
      className,
      studentId,
      studentName,
      scheduledAt,
      mode,
      topic,
      status: 'pending',
      counselorNote: '',
      createdAt: new Date().toISOString(),
    };
    setDemoAppointments((prev) => {
      const next = [appt, ...prev];
      writeJsonStorage(DEMO_APPOINTMENTS_KEY, next);
      return next;
    });
  }

  function updateDemoAppointment(id, { status, counselorNote }) {
    setDemoAppointments((prev) => {
      const next = prev.map((a) => (a.id === id ? { ...a, status, counselorNote: counselorNote ?? a.counselorNote } : a));
      writeJsonStorage(DEMO_APPOINTMENTS_KEY, next);
      return next;
    });
  }

  function postDemoAnnouncement({ classroomId, className, title, content }) {
    const ann = {
      id: `ann-${Date.now()}`,
      classroomId,
      className,
      counselorName: user?.name || 'Cô Trần Thảo Vy',
      title,
      content,
      createdAt: new Date().toISOString(),
    };
    setDemoAnnouncements((prev) => {
      const next = [ann, ...prev];
      writeJsonStorage(DEMO_ANNOUNCEMENTS_KEY, next);
      return next;
    });
  }

  function deleteDemoAnnouncement(id) {
    setDemoAnnouncements((prev) => {
      const next = prev.filter((a) => a.id !== id);
      writeJsonStorage(DEMO_ANNOUNCEMENTS_KEY, next);
      return next;
    });
  }

  function addDemoExamMaterial(item) {
    const entry = {
      id: `exam-${Date.now()}`,
      ...item,
      createdBy: user?.name || 'Cô Trần Thảo Vy',
      isSystem: false,
      createdAt: new Date().toISOString(),
    };
    setDemoCustomExams((prev) => {
      const next = [entry, ...prev];
      writeJsonStorage('unigate-demo-exam-materials-v1', next);
      return next;
    });
    return entry;
  }

  function deleteDemoExamMaterial(id) {
    setDemoCustomExams((prev) => {
      const next = prev.filter((e) => e.id !== id);
      writeJsonStorage('unigate-demo-exam-materials-v1', next);
      return next;
    });
  }

  // ── Demo Admin CRUD Mutations ──
  function appendDemoAudit(action, target, summary) {
    const entry = {
      id: `log-${Date.now()}`,
      actorName: user?.name || 'Quản trị UniGate',
      action,
      target,
      summary,
      createdAt: new Date().toISOString(),
    };
    setDemoAuditLogs((prev) => {
      const next = [entry, ...prev].slice(0, 50);
      writeJsonStorage(DEMO_AUDIT_KEY, next);
      return next;
    });
  }

  function saveDemoUniversity(uni, isNew = false) {
    const id = uni.id.toUpperCase();
    const record = { ...uni, id, code: uni.code || id };
    setDemoUniOverrides((prev) => {
      const next = { ...prev, [id]: record };
      writeJsonStorage(DEMO_UNI_OVERRIDES_KEY, next);
      return next;
    });
    appendDemoAudit(isNew ? 'CREATE_UNIVERSITY' : 'UPDATE_UNIVERSITY', id, `${isNew ? 'Thêm' : 'Cập nhật'} trường ${record.name}.`);
  }

  function deleteDemoUniversity(id) {
    setDemoUniOverrides((prev) => {
      const next = { ...prev, [id]: { id, __deleted: true } };
      writeJsonStorage(DEMO_UNI_OVERRIDES_KEY, next);
      return next;
    });
    appendDemoAudit('DELETE_UNIVERSITY', id, `Xóa trường ${id} khỏi danh mục.`);
  }

  function createDemoMajor(payload) {
    const id = payload.id.toUpperCase();
    const uniId = payload.universityId.toUpperCase();
    let record = {
      id,
      universityId: uniId,
      name: payload.name,
      code: payload.code || '',
      field: payload.field,
      holland: fields[payload.field]?.holland || 'IRC',
      combinations: normalizeCombinationsInput(payload.combinations),
      ...(payload.tuition ? { tuition: payload.tuition } : {}),
      ...(payload.source ? { source: payload.source } : {}),
      admissionScores: [],
    };
    if (payload.cutoffPatch) record = applyCutoffPatchToMajor(record, payload.cutoffPatch);
    setDemoMajorOverrides((prev) => {
      const next = { ...prev, [id]: record };
      writeJsonStorage(DEMO_CATALOG_OVERRIDES_KEY, next);
      return next;
    });
    appendDemoAudit('CREATE_MAJOR', id, `Thêm ngành ${record.name} (${uniId}).`);
  }

  function applyDemoMajorPatch(majorId, payload) {
    const current = (catalog?.majors || []).find((m) => m.id === majorId);
    if (!current) return;
    let updated = { ...current };
    if (payload.name) updated.name = payload.name;
    if (payload.code !== undefined) updated.code = payload.code;
    if (payload.field) updated.field = payload.field;
    if (payload.combinations !== undefined) updated.combinations = normalizeCombinationsInput(payload.combinations);
    if (payload.tuition) updated.tuition = { ...(updated.tuition || {}), ...payload.tuition };
    if (payload.source) updated.source = payload.source;
    if (payload.removeCutoffIndex !== undefined && Array.isArray(updated.admissionScores)) {
      updated.admissionScores = updated.admissionScores.filter((_, i) => i !== payload.removeCutoffIndex);
    }
    if (payload.cutoffPatch) updated = applyCutoffPatchToMajor(updated, payload.cutoffPatch);
    setDemoMajorOverrides((prev) => {
      const next = { ...prev, [majorId]: updated };
      writeJsonStorage(DEMO_CATALOG_OVERRIDES_KEY, next);
      return next;
    });
    appendDemoAudit('UPDATE_MAJOR', majorId, `Cập nhật ngành ${updated.name}.`);
  }

  function deleteDemoMajor(majorId) {
    setDemoMajorOverrides((prev) => {
      const next = { ...prev, [majorId]: { id: majorId, __deleted: true } };
      writeJsonStorage(DEMO_CATALOG_OVERRIDES_KEY, next);
      return next;
    });
    appendDemoAudit('DELETE_MAJOR', majorId, `Xóa chương trình ${majorId}.`);
  }

  function applyDemoBatchCutoffs(validRows) {
    if (!validRows?.length) return;
    setDemoMajorOverrides((prev) => {
      const next = { ...prev };
      const byId = new Map((catalog?.majors || []).map((m) => [m.id, next[m.id] || m]));
      const touched = new Set();
      for (const row of validRows) {
        const cur = byId.get(row.majorId);
        if (!cur) continue;
        const patched = applyCutoffPatchToMajor(cur, row);
        byId.set(row.majorId, patched);
        next[row.majorId] = patched;
        touched.add(row.majorId);
      }
      writeJsonStorage(DEMO_CATALOG_OVERRIDES_KEY, next);
      appendDemoAudit('IMPORT_CUTOFFS', `${touched.size} chương trình`, `Nhập hàng loạt ${validRows.length} bản ghi điểm chuẩn.`);
      return next;
    });
  }

  function createDemoUser({ name, email, role, school }) {
    const newUser = {
      id: `usr-${Date.now()}`,
      name,
      email,
      role,
      school: school || '',
      grade: role === 'student' ? '12' : 'other',
      isActive: true,
      wishesCount: 0,
      hasHolland: false,
      createdAt: new Date().toISOString(),
    };
    setDemoUsers((prev) => {
      const next = [newUser, ...prev];
      writeJsonStorage(DEMO_USERS_KEY, next);
      return next;
    });
    appendDemoAudit('CREATE_USER', email, `Tạo tài khoản ${ROLE_LABELS[role]} cho ${name}.`);
  }

  function updateDemoUserRole(targetId, nextRole, school, isActive) {
    setDemoUsers((prev) => {
      const target = prev.find((u) => u.id === targetId);
      const next = prev.map((u) => (u.id === targetId ? { ...u, role: nextRole ?? u.role, school: school ?? u.school, isActive: isActive ?? u.isActive } : u));
      writeJsonStorage(DEMO_USERS_KEY, next);
      if (target) appendDemoAudit('UPDATE_USER', target.email, `Quyền: ${ROLE_LABELS[nextRole ?? target.role]} · ${(isActive ?? target.isActive) ? 'Hoạt động' : 'Đã khóa'}.`);
      return next;
    });
  }

  function saveDemoCustomNews(items) {
    setDemoCustomNews(items);
    writeJsonStorage(DEMO_CUSTOM_NEWS_KEY, items);
    appendDemoAudit('UPDATE_NEWS', `${items.length} tin`, 'Cập nhật tin tuyển sinh quản trị.');
  }

  async function authenticated(u) {
    sessionStorage.removeItem('unigate-demo-active');
    const normalized = { role: 'student', ...u };
    await refresh();
    setUser(normalized);
    setCompare([]);
    window.location.hash = normalized.role === 'admin' ? '#/admin' : normalized.role === 'counselor' ? '#/counselor' : '#/';
  }

  async function logout() {
    if (demoMode) {
      sessionStorage.removeItem('unigate-demo-active');
      localStorage.removeItem(DEMO_STORAGE_KEY);
      setUser(null); setResults([]); setWishes([]); setCompare([]); setSelectedMajors([]);
      setScores({ subjects: {}, dgnl: null, combinations: [] });
      window.location.hash = '#/';
      return;
    }
    await api('/auth/logout', 'POST');
    setUser(null); setResults([]); setWishes([]); setCompare([]); setSelectedMajors([]); setServerCounselorNotes([]);
    setScores({ subjects: {}, dgnl: null, combinations: [] });
    window.location.hash = '#/';
  }

  function isPoliceMilitaryId(majorId) {
    const major = (catalog?.majors || []).find((m) => m.id === majorId);
    if (!major) return false;
    if (major.field === '86') return true;
    const uni = (catalog?.universities || []).find((u) => u.id === major.universityId);
    return uni?.system === 'Công an & Quân đội' || ['ANND', 'TDNU'].includes(uni?.id);
  }

  async function toggleWish(id) {
    const saved = wishes.some((w) => w.majorId === id);
    const mustBeFirst = !saved && isPoliceMilitaryId(id);
    if (demoMode) {
      setWishes((current) => {
        if (saved) return current.filter((w) => w.majorId !== id).map((w, i) => ({ ...w, position: i }));
        const item = { majorId: id, position: 0, note: '' };
        const next = mustBeFirst ? [item, ...current] : [...current, item];
        return next.map((w, i) => ({ ...w, position: i }));
      });
      notify(
        saved
          ? 'Đã bỏ khỏi nguyện vọng.'
          : mustBeFirst
            ? 'Đã tự động lưu vào NV1 theo quy định bắt buộc của Bộ Công an & Bộ Quốc phòng.'
            : 'Đã lưu vào nguyện vọng của bạn.',
      );
      return;
    }
    await api(saved ? `/wishes/${encodeURIComponent(id)}` : '/wishes', saved ? 'DELETE' : 'POST', { majorId: id });
    let nextWishes = await api('/wishes');
    if (mustBeFirst && nextWishes.length > 1 && nextWishes[0]?.majorId !== id) {
      const orderedIds = [id, ...nextWishes.filter((w) => w.majorId !== id).map((w) => w.majorId)];
      await api('/wishes/order', 'PUT', { ids: orderedIds });
      nextWishes = await api('/wishes');
    }
    setWishes(nextWishes);
    notify(
      saved
        ? 'Đã bỏ khỏi nguyện vọng.'
        : mustBeFirst
          ? 'Đã tự động lưu vào NV1 theo quy định bắt buộc của Bộ Công an & Bộ Quốc phòng.'
          : 'Đã lưu vào nguyện vọng của bạn.',
    );
  }

  async function addWishesInOrder(majorIds) {
    const unique = [...new Set(majorIds)].filter(Boolean);
    if (!unique.length) return;
    const existing = new Set(wishes.map((w) => w.majorId));
    const toAdd = unique.filter((id) => !existing.has(id));
    if (!toAdd.length) {
      notify('Các ngành đã chọn đều đã có trong danh sách nguyện vọng.');
      return;
    }
    const pmNew = toAdd.filter((id) => isPoliceMilitaryId(id));
    const civNew = toAdd.filter((id) => !isPoliceMilitaryId(id));

    if (demoMode) {
      setWishes((current) => {
        const next = [
          ...pmNew.map((id) => ({ majorId: id, position: 0, note: '' })),
          ...current,
          ...civNew.map((id) => ({ majorId: id, position: 0, note: '' })),
        ]
          .slice(0, 50)
          .map((w, i) => ({ ...w, position: i }));
        return next;
      });
      notify(
        pmNew.length
          ? `Đã lưu ${toAdd.length} nguyện vọng (tự đưa ngành Công an / Quân đội lên NV1).`
          : `Đã lưu ${toAdd.length} nguyện vọng theo đúng thứ tự gợi ý.`,
      );
      return;
    }
    for (const id of toAdd) {
      await api('/wishes', 'POST', { majorId: id });
    }
    let nextWishes = await api('/wishes');
    if (pmNew.length) {
      const pmSet = new Set(pmNew);
      const orderedIds = [
        ...pmNew,
        ...nextWishes.filter((w) => !pmSet.has(w.majorId)).map((w) => w.majorId),
      ];
      await api('/wishes/order', 'PUT', { ids: orderedIds });
      nextWishes = await api('/wishes');
    }
    setWishes(nextWishes);
    notify(
      pmNew.length
        ? `Đã lưu ${toAdd.length} nguyện vọng (tự đưa ngành Công an / Quân đội lên NV1).`
        : `Đã lưu ${toAdd.length} nguyện vọng theo đúng thứ tự gợi ý.`,
    );
  }

  async function saveWishNote(majorId, note) {
    if (demoMode) {
      setWishes((current) => current.map((w) => (w.majorId === majorId ? { ...w, note } : w)));
      notify('Đã lưu ghi chú.');
      return;
    }
    await api(`/wishes/${encodeURIComponent(majorId)}`, 'PUT', { note });
    setWishes((current) => current.map((w) => (w.majorId === majorId ? { ...w, note } : w)));
    notify('Đã lưu ghi chú.');
  }

  async function reorderWishes(ids) {
    if (demoMode) {
      const byId = new Map(wishes.map((w) => [w.majorId, w]));
      setWishes(ids.map((id, position) => ({ ...byId.get(id), position })).filter(Boolean));
      return;
    }
    await api('/wishes/order', 'PUT', { ids });
    setWishes(await api('/wishes'));
  }

  async function removeWish(majorId) {
    if (demoMode) {
      setWishes((current) => current.filter((w) => w.majorId !== majorId));
      notify('Đã bỏ nguyện vọng.');
      return;
    }
    await api(`/wishes/${encodeURIComponent(majorId)}`, 'DELETE');
    setWishes(await api('/wishes'));
    notify('Đã bỏ nguyện vọng.');
  }

  function toggleCompare(id) {
    setCompare((current) => {
      if (current.includes(id)) return current.filter((x) => x !== id);
      if (current.length >= 3) {
        queueMicrotask(() => notify('Bạn có thể so sánh tối đa 3 ngành cùng lúc.', 'error'));
        return current;
      }
      return [...current, id];
    });
  }

  return (
    <Context.Provider
      value={{
        user, setUser, ready, error, catalog, refreshCatalog, results, setResults, wishes, scores, setScores, setWishes,
        refresh, initialize, authenticated, logout, notify, toast, compare, toggleCompare, toggleWish, addWishesInOrder,
        saveWishNote, reorderWishes, removeWish, selectedMajors, updateSelectedMajors,
        demoMode, startDemo, switchDemoRole,
        counselorNotes, loadCounselorNotesForStudent,
        // Demo Counselor & Classroom stores
        demoClassrooms, demoCohort, demoMessages, demoAppointments, demoAnnouncements, demoExamMaterials,
        createDemoClassroom, toggleDemoClassroomOpen, removeDemoMember, joinDemoClassroomByCode, leaveDemoClassroom,
        addDemoCounselorNote, sendDemoMessage, markDemoThreadRead, bookDemoAppointment, updateDemoAppointment,
        postDemoAnnouncement, deleteDemoAnnouncement, addDemoExamMaterial, deleteDemoExamMaterial,
        // Demo Admin stores
        demoUsers, demoAuditLogs, demoCustomNews,
        saveDemoUniversity, deleteDemoUniversity, createDemoMajor, applyDemoMajorPatch, deleteDemoMajor,
        applyDemoBatchCutoffs, createDemoUser, updateDemoUserRole, saveDemoCustomNews,
      }}
    >
      {children}
    </Context.Provider>
  );
}
