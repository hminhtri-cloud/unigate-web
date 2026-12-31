import React, { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  CalendarClock,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  Lock,
  Newspaper,
  Pencil,
  Plus,
  Save,
  Search,
  Trash2,
  Unlock,
  Upload,
  UserPlus,
  X,
} from 'lucide-react';
import { useApp } from './context';
import { api, normalize } from './api';
import { Button, Empty, Link, PageTitle, TuitionSummary } from './components';
import { DraggableKpiGrid } from './MotionPrimitives';
import { fields } from '../shared/domain.mjs';
import { computeCatalogCoverage } from '../shared/admission-tools.mjs';
import { DEFAULT_MILESTONES, normalizeMilestones } from '../shared/dashboard-tracker.mjs';
import {
  BATCH_CUTOFF_SAMPLE_CSV,
  normalizeCombinationsInput,
  parseBatchCutoffInput,
  ROLE_LABELS,
} from '../shared/roles-demo.mjs';
import './tools-opt.css';

const METHOD_OPTIONS = [
  ['thpt', 'THPT /30'],
  ['thpt-equivalent', 'THPT quy đổi /30'],
  ['dgnl', 'ĐGNL ĐHQG-HCM /1200'],
  ['composite', 'Tổng hợp /100'],
  ['hoc-ba', 'Học bạ /30'],
  ['tsa', 'ĐGTD BKHN /100'],
];

function formatDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function AdminPortal({ section = 'overview' }) {
  const {
    user,
    catalog,
    refreshCatalog,
    demoMode,
    notify,
    demoUsers,
    demoAuditLogs,
    demoCustomNews,
    demoClassrooms,
    saveDemoUniversity,
    deleteDemoUniversity,
    createDemoMajor,
    applyDemoMajorPatch,
    deleteDemoMajor,
    applyDemoBatchCutoffs,
    createDemoUser,
    updateDemoUserRole,
    saveDemoCustomNews,
  } = useApp();

  const [overview, setOverview] = useState(null);
  const [usersList, setUsersList] = useState([]);
  const [customNews, setCustomNews] = useState([]);

  // University CRUD
  const [uniQuery, setUniQuery] = useState('');
  const [uniFilter, setUniFilter] = useState('all'); // all | public | private | university | college
  const [uniModal, setUniModal] = useState(null); // { isNew, data }
  const [savingUni, setSavingUni] = useState(false);

  // Major CRUD & Batch Import
  const [majorQuery, setMajorQuery] = useState('');
  const [schoolFilter, setSchoolFilter] = useState('');
  const [fieldFilter, setFieldFilter] = useState('');
  const [majorAuditFilter, setMajorAuditFilter] = useState('all'); // all | has-score | missing-score | missing-tuition
  const [majorModal, setMajorModal] = useState(null); // { isNew, major }
  const [savingMajor, setSavingMajor] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState(BATCH_CUTOFF_SAMPLE_CSV);
  const [preview, setPreview] = useState(null);
  const [importing, setImporting] = useState(false);

  // Content: Milestones & Custom News
  const [milestones, setMilestones] = useState(() => {
    try {
      const raw = localStorage.getItem('unigate-global-milestones-v1');
      if (raw) return normalizeMilestones(JSON.parse(raw));
    } catch {}
    return DEFAULT_MILESTONES;
  });
  const [savingMilestones, setSavingMilestones] = useState(false);
  const [newsDraft, setNewsDraft] = useState({ title: '', schoolId: '', summary: '', url: '' });

  // Users CRUD & Audit Logs Filters
  const [userQuery, setUserQuery] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('all');
  const [showNewUser, setShowNewUser] = useState(false);
  const [newUserForm, setNewUserForm] = useState({ name: '', email: '', password: '', role: 'counselor', school: '' });
  const [logQuery, setLogQuery] = useState('');
  const [logActionFilter, setLogActionFilter] = useState('all');

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    if (!isAdmin) return;
    if (demoMode) {
      setUsersList(demoUsers);
      setCustomNews(demoCustomNews);
      const roleMap = { student: 0, counselor: 0, admin: 0 };
      for (const u of demoUsers) roleMap[u.role || 'student'] = (roleMap[u.role || 'student'] || 0) + 1;
      setOverview({
        usersByRole: roleMap,
        totalUsers: demoUsers.length,
        totalUniversities: catalog.universities.length,
        totalMajors: catalog.majors.length,
        totalClassrooms: demoClassrooms.length,
        totalWishes: demoUsers.reduce((sum, u) => sum + (u.wishesCount || 0), 0),
        totalResults: demoUsers.filter((u) => u.hasHolland).length,
        auditLogs: demoAuditLogs,
      });
      return;
    }
    let active = true;
    Promise.all([
      api('/admin/overview'),
      api('/admin/users'),
      api('/settings/custom-news').catch(() => []),
    ])
      .then(([ov, us, cn]) => {
        if (!active) return;
        setOverview(ov);
        setUsersList(us);
        setCustomNews(Array.isArray(cn) ? cn : []);
      })
      .catch((e) => active && notify(e.message, 'error'));
    return () => { active = false; };
  }, [isAdmin, demoMode, demoUsers, demoAuditLogs, demoCustomNews, demoClassrooms.length, catalog.majors.length, catalog.universities.length]);

  const coverageStats = useMemo(() => {
    const cov = computeCatalogCoverage(catalog?.universities || [], catalog?.majors || []);
    return cov.metrics.map((m) => ({ label: m.label, count: m.count, total: m.total, pct: m.percent }));
  }, [catalog]);

  const uniCounts = useMemo(() => {
    const list = catalog?.universities || [];
    return {
      all: list.length,
      public: list.filter((u) => u.institutionType !== 'private').length,
      private: list.filter((u) => u.institutionType === 'private').length,
      university: list.filter((u) => (u.educationLevel || 'university') !== 'college').length,
      college: list.filter((u) => u.educationLevel === 'college').length,
    };
  }, [catalog]);

  const filteredUnis = useMemo(() => {
    const q = normalize(uniQuery);
    const counts = new Map();
    for (const m of catalog?.majors || []) counts.set(m.universityId, (counts.get(m.universityId) || 0) + 1);
    return (catalog?.universities || [])
      .filter((u) => {
        if (uniFilter === 'public' && u.institutionType === 'private') return false;
        if (uniFilter === 'private' && u.institutionType !== 'private') return false;
        if (uniFilter === 'university' && (u.educationLevel || 'university') === 'college') return false;
        if (uniFilter === 'college' && u.educationLevel !== 'college') return false;
        return !q || normalize(`${u.id} ${u.name} ${u.province || ''}`).includes(q);
      })
      .map((u) => ({ ...u, majorCount: counts.get(u.id) || 0 }));
  }, [catalog, uniQuery, uniFilter]);

  const majorAuditCounts = useMemo(() => {
    const list = catalog?.majors || [];
    return {
      all: list.length,
      hasScore: list.filter((m) => (m.admissionScores || []).length > 0).length,
      missingScore: list.filter((m) => (m.admissionScores || []).length === 0).length,
      missingTuition: list.filter((m) => !m.tuition).length,
    };
  }, [catalog]);

  const matchedMajorsAll = useMemo(() => {
    const q = normalize(majorQuery);
    return (catalog?.majors || [])
      .filter((m) => (!schoolFilter || m.universityId === schoolFilter))
      .filter((m) => (!fieldFilter || m.field === fieldFilter))
      .filter((m) => {
        if (majorAuditFilter === 'has-score') return (m.admissionScores || []).length > 0;
        if (majorAuditFilter === 'missing-score') return (m.admissionScores || []).length === 0;
        if (majorAuditFilter === 'missing-tuition') return !m.tuition;
        return true;
      })
      .filter((m) => !q || normalize(`${m.id} ${m.name} ${m.code || ''} ${m.universityId} ${fields[m.field]?.name || ''}`).includes(q));
  }, [catalog, majorQuery, schoolFilter, fieldFilter, majorAuditFilter]);

  const filteredMajors = useMemo(() => matchedMajorsAll.slice(0, 50), [matchedMajorsAll]);

  const userRoleCounts = useMemo(() => {
    const map = { all: usersList.length, student: 0, counselor: 0, admin: 0 };
    for (const u of usersList) {
      const r = u.role || 'student';
      map[r] = (map[r] || 0) + 1;
    }
    return map;
  }, [usersList]);

  const filteredUsers = useMemo(() => {
    const q = normalize(userQuery);
    return usersList.filter((u) => {
      if (userRoleFilter !== 'all' && (u.role || 'student') !== userRoleFilter) return false;
      return !q || normalize(`${u.name} ${u.email} ${u.school || ''} ${ROLE_LABELS[u.role] || u.role}`).includes(q);
    });
  }, [usersList, userQuery, userRoleFilter]);

  const allAuditLogs = overview?.auditLogs || [];
  const logActions = useMemo(
    () => ['all', ...new Set(allAuditLogs.map((l) => l.action).filter(Boolean))],
    [allAuditLogs],
  );
  const filteredAuditLogs = useMemo(() => {
    const q = normalize(logQuery);
    return allAuditLogs.filter((log) => {
      if (logActionFilter !== 'all' && log.action !== logActionFilter) return false;
      return !q || normalize(`${log.action} ${log.target} ${log.summary} ${log.actorName || ''}`).includes(q);
    });
  }, [allAuditLogs, logQuery, logActionFilter]);

  if (!isAdmin) {
    return (
      <Empty title="Khu vực dành cho Quản trị viên">
        Tài khoản hiện tại có vai trò <strong>{ROLE_LABELS[user?.role || 'student']}</strong>.
      </Empty>
    );
  }

  // ── University Handlers ──
  function openNewUni() {
    setUniModal({
      isNew: true,
      id: '', name: '', province: 'TP. Hồ Chí Minh', institutionType: 'public', educationLevel: 'university', description: '', website: '',
    });
  }
  function openEditUni(u) {
    setUniModal({
      isNew: false,
      id: u.id, name: u.name, province: u.province || 'TP. Hồ Chí Minh',
      institutionType: u.institutionType || 'public', educationLevel: u.educationLevel || 'university',
      description: u.description || '', website: u.website || '',
    });
  }
  async function submitUni(e) {
    e.preventDefault();
    if (!uniModal) return;
    setSavingUni(true);
    try {
      if (demoMode) {
        saveDemoUniversity(uniModal, uniModal.isNew);
      } else if (uniModal.isNew) {
        await api('/admin/universities', 'POST', uniModal);
        await refreshCatalog();
      } else {
        await api(`/admin/universities/${encodeURIComponent(uniModal.id)}`, 'PUT', uniModal);
        await refreshCatalog();
      }
      notify(uniModal.isNew ? `Đã thêm trường ${uniModal.id.toUpperCase()}.` : `Đã cập nhật trường ${uniModal.id}.`);
      setUniModal(null);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSavingUni(false);
    }
  }
  async function handleDeleteUni(u) {
    if (u.majorCount > 0) {
      notify(`Trường ${u.id} đang có ${u.majorCount} ngành. Hãy xóa các ngành của trường trước.`, 'error');
      return;
    }
    try {
      if (demoMode) deleteDemoUniversity(u.id);
      else {
        await api(`/admin/universities/${encodeURIComponent(u.id)}`, 'DELETE');
        await refreshCatalog();
      }
      notify(`Đã xóa trường ${u.id}.`);
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  // ── Major Handlers ──
  function openNewMajor() {
    const defaultUni = schoolFilter || catalog.universities[0]?.id || 'UIT';
    setMajorModal({
      isNew: true,
      id: `${defaultUni}-NEW1`,
      universityId: defaultUni,
      name: '',
      code: '',
      field: '48',
      combinationsText: 'A00, A01, D01',
      tuitionMin: '',
      tuitionMax: '',
      source: '',
      addCutoff: true,
      cutoffYear: '2027',
      cutoffMethod: 'thpt',
      cutoffValue: '',
      cutoffScale: '30',
      cutoffCombos: 'A00, A01',
      existingScores: [],
    });
  }
  function openEditMajor(major) {
    const t = major.tuition;
    const allCombos = normalizeCombinationsInput([
      ...(major.combinations || []),
      ...(major.admissionScores || []).flatMap((s) => s.combinations || []),
    ]);
    setMajorModal({
      isNew: false,
      id: major.id,
      universityId: major.universityId,
      name: major.name,
      code: major.code || '',
      field: major.field || '48',
      combinationsText: allCombos.join(', '),
      tuitionMin: t?.value ? String(Math.round((t.value / 1_000_000) * 10) / 10) : '',
      tuitionMax: t?.maxValue ? String(Math.round((t.maxValue / 1_000_000) * 10) / 10) : '',
      source: major.source || '',
      addCutoff: false,
      cutoffYear: '2027',
      cutoffMethod: 'thpt',
      cutoffValue: '',
      cutoffScale: '30',
      cutoffCombos: allCombos.slice(0, 4).join(', '),
      existingScores: major.admissionScores || [],
    });
  }
  async function submitMajor(e) {
    e.preventDefault();
    if (!majorModal) return;
    const payload = {
      id: majorModal.id.trim().toUpperCase(),
      universityId: majorModal.universityId.trim().toUpperCase(),
      name: majorModal.name.trim(),
      code: majorModal.code.trim(),
      field: majorModal.field,
      combinations: normalizeCombinationsInput(majorModal.combinationsText),
      source: majorModal.source.trim(),
    };
    if (majorModal.tuitionMin.trim() !== '') {
      const minM = Number(majorModal.tuitionMin);
      const maxM = majorModal.tuitionMax.trim() !== '' ? Number(majorModal.tuitionMax) : minM;
      if (!Number.isFinite(minM) || minM <= 0 || !Number.isFinite(maxM) || maxM < minM) {
        notify('Học phí (triệu/năm) chưa hợp lệ.', 'error');
        return;
      }
      payload.tuition = {
        value: Math.round(minM * 1_000_000),
        ...(maxM > minM ? { maxValue: Math.round(maxM * 1_000_000) } : {}),
        period: 'năm',
      };
    }
    if (majorModal.addCutoff && majorModal.cutoffValue.trim() !== '') {
      const val = Number(majorModal.cutoffValue);
      const scl = Number(majorModal.cutoffScale);
      if (!Number.isFinite(val) || val <= 0 || val > scl) {
        notify(`Điểm chuẩn phải lớn hơn 0 và ≤ ${scl}.`, 'error');
        return;
      }
      payload.cutoffPatch = {
        year: Number(majorModal.cutoffYear),
        method: majorModal.cutoffMethod,
        value: val,
        scale: scl,
        combinations: normalizeCombinationsInput(majorModal.cutoffCombos),
        source: payload.source,
      };
    }

    setSavingMajor(true);
    try {
      if (demoMode) {
        if (majorModal.isNew) createDemoMajor(payload);
        else applyDemoMajorPatch(majorModal.id, payload);
      } else if (majorModal.isNew) {
        await api('/admin/majors', 'POST', payload);
        await refreshCatalog();
      } else {
        await api(`/admin/majors/${encodeURIComponent(majorModal.id)}`, 'PUT', payload);
        await refreshCatalog();
      }
      notify(majorModal.isNew ? `Đã thêm ngành ${payload.name}.` : `Đã lưu thay đổi cho ${payload.name}.`);
      setMajorModal(null);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSavingMajor(false);
    }
  }
  async function handleRemoveCutoff(index) {
    if (!majorModal || majorModal.isNew) return;
    try {
      if (demoMode) {
        applyDemoMajorPatch(majorModal.id, { removeCutoffIndex: index });
      } else {
        await api(`/admin/majors/${encodeURIComponent(majorModal.id)}`, 'PUT', { removeCutoffIndex: index });
        await refreshCatalog();
      }
      setMajorModal((m) => ({ ...m, existingScores: m.existingScores.filter((_, i) => i !== index) }));
      notify('Đã xóa bản ghi điểm chuẩn.');
    } catch (err) {
      notify(err.message, 'error');
    }
  }
  async function handleDeleteMajor(major) {
    try {
      if (demoMode) deleteDemoMajor(major.id);
      else {
        await api(`/admin/majors/${encodeURIComponent(major.id)}`, 'DELETE');
        await refreshCatalog();
      }
      notify(`Đã xóa chương trình ${major.id}.`);
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  // ── Batch Import Handlers ──
  function runPreviewImport() {
    setPreview(parseBatchCutoffInput(importText, catalog.majors));
  }
  async function commitImport() {
    if (!preview?.validRows?.length) return;
    setImporting(true);
    try {
      if (demoMode) {
        applyDemoBatchCutoffs(preview.validRows);
        notify(`Đã nhập ${preview.validRows.length} bản ghi điểm chuẩn.`);
      } else {
        const res = await api('/admin/majors/import', 'POST', { rawText: importText, dryRun: false });
        await refreshCatalog();
        notify(`Đã nhập ${res.applied} bản ghi (${res.updatedMajors} ngành) vào MySQL.`);
      }
      setPreview(null);
      setShowImport(false);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setImporting(false);
    }
  }

  // ── Content Handlers (Milestones + Custom News) ──
  async function handleSaveMilestones(e) {
    e.preventDefault();
    setSavingMilestones(true);
    try {
      if (!demoMode) await api('/admin/settings/milestones', 'PUT', { milestones });
      try { localStorage.setItem('unigate-global-milestones-v1', JSON.stringify(milestones)); } catch {}
      notify('Đã lưu mốc mùa tuyển sinh mặc định cho toàn hệ thống.');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSavingMilestones(false);
    }
  }
  async function handleAddNews(e) {
    e.preventDefault();
    if (!newsDraft.title.trim()) return;
    const item = {
      id: `admin-news-${Date.now()}`,
      title: newsDraft.title.trim(),
      category: 'tuyen-sinh',
      schoolId: newsDraft.schoolId.trim().toUpperCase(),
      summary: newsDraft.summary.trim(),
      url: newsDraft.url.trim(),
      publishedAt: new Date().toISOString().slice(0, 10),
    };
    const next = [item, ...customNews];
    try {
      if (demoMode) saveDemoCustomNews(next);
      else await api('/admin/settings/custom-news', 'PUT', { items: next });
      setCustomNews(next);
      setNewsDraft({ title: '', schoolId: '', summary: '', url: '' });
      notify('Đã đăng tin tuyển sinh mới.');
    } catch (err) {
      notify(err.message, 'error');
    }
  }
  async function handleDeleteNews(id) {
    const next = customNews.filter((n) => n.id !== id);
    try {
      if (demoMode) saveDemoCustomNews(next);
      else await api('/admin/settings/custom-news', 'PUT', { items: next });
      setCustomNews(next);
      notify('Đã xóa bài tin.');
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  // ── Users Handlers ──
  async function handleCreateUser(e) {
    e.preventDefault();
    try {
      if (demoMode) {
        createDemoUser(newUserForm);
      } else {
        const created = await api('/admin/users', 'POST', newUserForm);
        setUsersList((prev) => [created, ...prev]);
      }
      setNewUserForm({ name: '', email: '', password: '', role: 'counselor', school: '' });
      setShowNewUser(false);
      notify('Đã tạo tài khoản mới.');
    } catch (err) {
      notify(err.message, 'error');
    }
  }
  async function handleUserUpdate(targetUser, patch) {
    try {
      const nextRole = patch.role ?? targetUser.role;
      const nextActive = patch.isActive ?? targetUser.isActive ?? true;
      if (demoMode) {
        updateDemoUserRole(targetUser.id, nextRole, targetUser.school, nextActive);
      } else {
        await api(`/admin/users/${targetUser.id}/role`, 'PUT', { role: nextRole, school: targetUser.school, isActive: nextActive });
        setUsersList((list) => list.map((u) => (u.id === targetUser.id ? { ...u, role: nextRole, isActive: nextActive } : u)));
      }
      notify(`Đã cập nhật tài khoản ${targetUser.name}.`);
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  return (
    <div className="portal-page admin-portal">
      {/* ==================== 1. OVERVIEW ==================== */}
      {section === 'overview' && (
        <>
          <PageTitle
            title="Tổng quan"
            action={
              <Link to="admin-majors" className="button primary">
                <Database size={15} /> Ngành & Điểm chuẩn
              </Link>
            }
          />

          <DraggableKpiGrid
            storageKey="unigate-admin-kpi-order"
            ariaLabel="Chỉ số hệ thống"
            items={[
              { id: 'unis', label: 'Trường đại học', value: overview?.totalUniversities ?? catalog.universities.length, sub: `${(overview?.totalMajors ?? catalog.majors.length).toLocaleString('vi-VN')} ngành / chương trình` },
              { id: 'users', label: 'Tài khoản hệ thống', value: overview?.totalUsers ?? usersList.length, sub: `${overview?.usersByRole?.student || 0} HS · ${overview?.usersByRole?.counselor || 0} Cố vấn · ${overview?.usersByRole?.admin || 0} Admin` },
              { id: 'classes', label: 'Lớp hướng nghiệp THPT', value: overview?.totalClassrooms ?? demoClassrooms.length, sub: 'Kết nối học sinh & cố vấn bằng mã lớp' },
              { id: 'wishes', label: 'Nguyện vọng đã lưu', value: overview?.totalWishes ?? 0, sub: `${overview?.totalResults ?? 0} lượt làm trắc nghiệm sở thích` },
            ]}
          />

          <div className="portal-two-col">
            <section className="panel">
              <div className="panel-head-row">
                <h2>Độ phủ dữ liệu</h2>
                <Building2 size={18} className="muted-icon" />
              </div>
              <div className="admin-progress-list">
                {coverageStats.map((item) => (
                  <div key={item.label} className="admin-progress-row">
                    <div className="admin-progress-top">
                      <span>{item.label}</span>
                      <strong>{item.count.toLocaleString('vi-VN')} ({item.pct}%)</strong>
                    </div>
                    <div className="progress-track"><div className="progress-fill" style={{ width: `${item.pct}%` }} /></div>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel">
              <div className="panel-head-row">
                <h2>Hoạt động gần đây</h2>
                <Link to="admin-logs" className="text-link">Tất cả</Link>
              </div>
              <ul className="audit-list">
                {(overview?.auditLogs || []).slice(0, 5).map((log) => (
                  <li key={log.id} className="audit-item">
                    <div className="audit-head">
                      <span className="audit-badge">{log.action}</span>
                      <span className="caption">{formatDateTime(log.createdAt)}</span>
                    </div>
                    <p><strong>{log.target}</strong> — {log.summary}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </>
      )}

      {/* ==================== 2. UNIVERSITIES CRUD ==================== */}
      {section === 'universities' && (
        <>
          <PageTitle
            title="Trường ĐH & CĐ"
            action={<Button className="primary" onClick={openNewUni}><Plus size={15} /> Thêm trường</Button>}
          />

          <section className="panel">
            <div className="admin-toolbar">
              <div className="to-search-wrap">
                <div className="search-input" style={{ width: '100%' }}>
                  <Search size={18} />
                  <input aria-label="Tìm trường đại học" placeholder="Tìm mã trường (UIT, HCMUT…), tên trường hoặc tỉnh thành…" value={uniQuery} onChange={(e) => setUniQuery(e.target.value)} />
                </div>
                {uniQuery && (
                  <button type="button" className="to-search-clear" aria-label="Xóa từ khóa tìm trường" onClick={() => setUniQuery('')}><X size={15} /></button>
                )}
              </div>
              <span className="caption">{filteredUnis.length} / {uniCounts.all} trường</span>
            </div>
            <div className="to-admin-filters">
              <div className="to-pill-row" role="group" aria-label="Lọc loại hình và bậc đào tạo">
                {[
                  ['all', 'Tất cả', uniCounts.all],
                  ['public', 'Công lập', uniCounts.public],
                  ['private', 'Tư thục', uniCounts.private],
                  ['university', 'Đại học', uniCounts.university],
                  ['college', 'Cao đẳng', uniCounts.college],
                ].map(([key, label, count]) => (
                  <button key={key} type="button" className={`to-pill ${uniFilter === key ? 'active' : ''}`} onClick={() => setUniFilter(key)}>
                    <span>{label}</span>
                    <span className="to-pill-count">{count}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="table-scroll">
              <table className="clean-table">
                <thead>
                  <tr>
                    <th>Mã trường</th>
                    <th>Tên trường đại học</th>
                    <th>Loại hình</th>
                    <th>Tỉnh / Thành</th>
                    <th>Số ngành</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUnis.slice(0, 60).map((u) => (
                    <tr key={u.id}>
                      <td><code>{u.id}</code></td>
                      <td><strong>{u.name}</strong></td>
                      <td>{u.institutionType === 'private' ? 'Tư thục' : 'Công lập'}</td>
                      <td>{u.province || '—'}</td>
                      <td>{u.majorCount}</td>
                      <td>
                        <div className="table-actions">
                          <Button onClick={() => openEditUni(u)}><Pencil size={14} /> Sửa</Button>
                          <Button className="danger-outline" onClick={() => handleDeleteUni(u)} aria-label={`Xóa trường ${u.id}`}><Trash2 size={14} /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {/* ==================== 3. MAJORS / CUTOFFS / COMBINATIONS CRUD ==================== */}
      {section === 'majors' && (
        <>
          <PageTitle
            title="Ngành & Điểm chuẩn"
            action={
              <div className="button-row">
                <Button onClick={() => setShowImport((v) => !v)}><Upload size={15} /> Nhập CSV</Button>
                <Button className="primary" onClick={openNewMajor}><Plus size={15} /> Thêm ngành</Button>
              </div>
            }
          />

          {showImport && (
            <section className="panel import-panel">
              <div className="panel-head-row">
                <div>
                  <h2><FileSpreadsheet size={18} /> Nhập điểm chuẩn & tổ hợp hàng loạt (CSV / JSON)</h2>
                  <p className="caption">Cột hỗ trợ: <code>majorId, year, method, value, scale, combinations, source</code> (tổ hợp ngăn cách bởi <code>|</code>).</p>
                </div>
                <button type="button" className="icon-button" aria-label="Đóng khung nhập hàng loạt" onClick={() => setShowImport(false)}><X size={18} /></button>
              </div>
              <textarea aria-label="Dữ liệu nhập điểm chuẩn CSV hoặc JSON" rows={6} value={importText} onChange={(e) => { setImportText(e.target.value); setPreview(null); }} spellCheck={false} />
              <div className="portal-actions-row">
                <Button onClick={runPreviewImport}>Kiểm tra & Xem trước</Button>
                <Button onClick={() => { setImportText(BATCH_CUTOFF_SAMPLE_CSV); setPreview(null); }}>Dùng dữ liệu mẫu 2027</Button>
                {preview?.validRows?.length > 0 && (
                  <Button className="primary" busy={importing} onClick={commitImport}><CheckCircle2 size={16} /> Xác nhận lưu {preview.validRows.length} bản ghi</Button>
                )}
              </div>
              {preview && (
                <div className="import-preview-box">
                  <p><strong>Kết quả kiểm tra:</strong> {preview.validRows.length} dòng hợp lệ · {preview.errors.length} lỗi</p>
                  {preview.errors.length > 0 && <ul className="import-errors">{preview.errors.map((err, i) => <li key={i}>{err}</li>)}</ul>}
                  {preview.validRows.length > 0 && (
                    <div className="table-scroll">
                      <table className="clean-table">
                        <thead><tr><th>Mã CT</th><th>Trường</th><th>Ngành</th><th>Năm</th><th>Phương thức</th><th>Điểm</th><th>Tổ hợp</th></tr></thead>
                        <tbody>
                          {preview.validRows.map((row, idx) => (
                            <tr key={`${row.majorId}-${idx}`}>
                              <td><code>{row.majorId}</code></td>
                              <td>{row.universityId}</td>
                              <td>{row.majorName}</td>
                              <td><strong>{row.year}</strong></td>
                              <td>{row.method}</td>
                              <td><strong>{row.value}/{row.scale}</strong></td>
                              <td>{row.combinations?.join(', ') || '—'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          <section className="panel">
            <div className="admin-toolbar">
              <div className="to-search-wrap">
                <div className="search-input" style={{ width: '100%' }}>
                  <Search size={18} />
                  <input aria-label="Tìm ngành để quản trị" placeholder="Tìm theo mã CT (UIT-001), tên ngành, mã trường…" value={majorQuery} onChange={(e) => setMajorQuery(e.target.value)} />
                </div>
                {majorQuery && (
                  <button type="button" className="to-search-clear" aria-label="Xóa từ khóa tìm ngành" onClick={() => setMajorQuery('')}><X size={15} /></button>
                )}
              </div>
              <select aria-label="Lọc theo trường" value={schoolFilter} onChange={(e) => setSchoolFilter(e.target.value)}>
                <option value="">Tất cả {catalog.universities.length} trường</option>
                {catalog.universities.map((u) => <option key={u.id} value={u.id}>{u.id} — {u.name}</option>)}
              </select>
              <select aria-label="Lọc theo lĩnh vực Bộ GD&ĐT" value={fieldFilter} onChange={(e) => setFieldFilter(e.target.value)}>
                <option value="">Tất cả 23 lĩnh vực Bộ GD&ĐT</option>
                {Object.entries(fields).map(([k, f]) => <option key={k} value={k}>{k} · {f.name}</option>)}
              </select>
            </div>
            <div className="to-admin-filters">
              <div className="to-pill-row" role="group" aria-label="Lọc trạng thái dữ liệu ngành">
                {[
                  ['all', 'Tất cả', majorAuditCounts.all],
                  ['has-score', 'Có điểm chuẩn', majorAuditCounts.hasScore],
                  ['missing-score', 'Thiếu điểm chuẩn', majorAuditCounts.missingScore],
                  ['missing-tuition', 'Thiếu học phí', majorAuditCounts.missingTuition],
                ].map(([key, label, count]) => (
                  <button key={key} type="button" className={`to-pill ${majorAuditFilter === key ? 'active' : ''}`} onClick={() => setMajorAuditFilter(key)}>
                    <span>{label}</span>
                    <span className="to-pill-count">{count}</span>
                  </button>
                ))}
              </div>
              {(majorQuery || schoolFilter || fieldFilter || majorAuditFilter !== 'all') && (
                <button
                  type="button"
                  className="text-link"
                  style={{ fontSize: 12 }}
                  onClick={() => {
                    setMajorQuery('');
                    setSchoolFilter('');
                    setFieldFilter('');
                    setMajorAuditFilter('all');
                  }}
                >
                  Đặt lại bộ lọc
                </button>
              )}
            </div>
            <div className="table-scroll">
              <table className="clean-table">
                <thead>
                  <tr>
                    <th>Mã CT</th>
                    <th>Trường</th>
                    <th>Ngành & Tổ hợp</th>
                    <th>Điểm chuẩn mới nhất</th>
                    <th>Học phí</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMajors.map((major) => {
                    const latestScore = [...(major.admissionScores || [])].sort((a, b) => (b.year || 0) - (a.year || 0))[0];
                    const combos = normalizeCombinationsInput([
                      ...(major.combinations || []),
                      ...(major.admissionScores || []).flatMap((s) => s.combinations || []),
                    ]);
                    return (
                      <tr key={major.id}>
                        <td><code>{major.id}</code></td>
                        <td><strong>{major.universityId}</strong></td>
                        <td>
                          <div><strong>{major.name}</strong></div>
                          <small className="caption">
                            {fields[major.field]?.name || major.field}
                            {combos.length ? ` · Tổ hợp: ${combos.slice(0, 5).join(', ')}` : ''}
                          </small>
                        </td>
                        <td>
                          {latestScore ? (
                            <span className="score-pill-mini">{latestScore.year}: <strong>{latestScore.value}/{latestScore.scale}</strong> ({latestScore.method})</span>
                          ) : <span className="caption">Chưa có</span>}
                        </td>
                        <td><TuitionSummary major={major} /></td>
                        <td>
                          <div className="table-actions">
                            <Button onClick={() => openEditMajor(major)} aria-label={`Chỉnh sửa ${major.id}`}><Pencil size={14} /> Sửa</Button>
                            <Button className="danger-outline" onClick={() => handleDeleteMajor(major)} aria-label={`Xóa ${major.id}`}><Trash2 size={14} /></Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="caption table-footnote">
              Hiển thị {filteredMajors.length} / {matchedMajorsAll.length.toLocaleString('vi-VN')} chương trình khớp bộ lọc.
            </p>
          </section>
        </>
      )}

      {/* ==================== 4. CONTENT: NEWS & MILESTONES ==================== */}
      {section === 'content' && (
        <>
          <PageTitle title="Tin & Mốc thi" />

          <section className="panel">
            <h2><Newspaper size={18} /> Tin tuyển sinh do Quản trị viên đăng</h2>
            <form onSubmit={handleAddNews} className="admin-inline-form">
              <div className="admin-cutoff-grid">
                <label>Tiêu đề tin<input required value={newsDraft.title} onChange={(e) => setNewsDraft((d) => ({ ...d, title: e.target.value }))} placeholder="VD: Thông báo mở cổng ĐGNL ĐHQG-HCM đợt 1" /></label>
                <label>Mã trường (nếu có)<input value={newsDraft.schoolId} onChange={(e) => setNewsDraft((d) => ({ ...d, schoolId: e.target.value }))} placeholder="VD: UIT, HCMUT hoặc để trống" /></label>
              </div>
              <label>Tóm tắt nội dung<textarea rows={2} value={newsDraft.summary} onChange={(e) => setNewsDraft((d) => ({ ...d, summary: e.target.value }))} placeholder="Nội dung ngắn gọn gửi tới thí sinh…" /></label>
              <label>Liên kết nguồn gốc<input value={newsDraft.url} onChange={(e) => setNewsDraft((d) => ({ ...d, url: e.target.value }))} placeholder="https://..." /></label>
              <div><Button className="primary" type="submit"><Plus size={15} /> Đăng tin tuyển sinh</Button></div>
            </form>
            {customNews.length > 0 && (
              <ul className="audit-list" style={{ marginTop: 16 }}>
                {customNews.map((item) => (
                  <li key={item.id} className="audit-item">
                    <div className="audit-head">
                      <strong>{item.title} {item.schoolId ? `(${item.schoolId})` : ''}</strong>
                      <Button className="danger-outline" onClick={() => handleDeleteNews(item.id)}><Trash2 size={14} /> Xóa</Button>
                    </div>
                    <p>{item.summary}</p>
                    <small className="caption">Ngày đăng: {item.publishedAt}</small>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="panel">
            <h2><CalendarClock size={18} /> Mốc mùa tuyển sinh toàn hệ thống</h2>
            <p className="caption">Đồng bộ trực tiếp với đồng hồ đếm ngược trên trang Tổng quan của học sinh.</p>
            <form onSubmit={handleSaveMilestones} className="milestone-admin-form">
              {milestones.map((ms, index) => (
                <div key={ms.id} className="milestone-admin-row">
                  <label>Tên mốc #{index + 1}<input value={ms.title} onChange={(e) => setMilestones((l) => l.map((it, i) => (i === index ? { ...it, title: e.target.value } : it)))} required /></label>
                  <label>Nhãn ngắn<input value={ms.shortLabel || ms.title} onChange={(e) => setMilestones((l) => l.map((it, i) => (i === index ? { ...it, shortLabel: e.target.value } : it)))} required /></label>
                  <label>Ngày diễn ra<input type="date" value={ms.date} onChange={(e) => setMilestones((l) => l.map((it, i) => (i === index ? { ...it, date: e.target.value } : it)))} required /></label>
                  <label>Trạng thái
                    <select value={ms.tentative ? 'estimated' : 'official'} onChange={(e) => setMilestones((l) => l.map((it, i) => (i === index ? { ...it, tentative: e.target.value === 'estimated' } : it)))}>
                      <option value="estimated">Dự kiến</option>
                      <option value="official">Chính thức</option>
                    </select>
                  </label>
                </div>
              ))}
              <div className="portal-actions-row">
                <Button className="primary" busy={savingMilestones} type="submit"><Save size={16} /> Lưu mốc mùa thi</Button>
                <Button type="button" onClick={() => setMilestones(DEFAULT_MILESTONES)}>Khôi phục mặc định</Button>
              </div>
            </form>
          </section>
        </>
      )}

      {/* ==================== 5. USERS & RBAC ==================== */}
      {section === 'users' && (
        <>
          <PageTitle
            title="Tài khoản"
            action={<Button className="primary" onClick={() => setShowNewUser((v) => !v)}><UserPlus size={15} /> Tạo tài khoản</Button>}
          />

          {showNewUser && (
            <section className="panel">
              <h2>Tạo tài khoản mới</h2>
              <form onSubmit={handleCreateUser} className="admin-inline-form">
                <div className="admin-cutoff-grid">
                  <label>Họ và tên<input required value={newUserForm.name} onChange={(e) => setNewUserForm((f) => ({ ...f, name: e.target.value }))} placeholder="Thầy Nguyễn Văn Nam" /></label>
                  <label>Email<input type="email" required value={newUserForm.email} onChange={(e) => setNewUserForm((f) => ({ ...f, email: e.target.value }))} placeholder="nam@thpt.edu.vn" /></label>
                  <label>Mật khẩu (tối thiểu 8 ký tự)<input type="password" required minLength={8} value={newUserForm.password} onChange={(e) => setNewUserForm((f) => ({ ...f, password: e.target.value }))} /></label>
                  <label>Vai trò
                    <select value={newUserForm.role} onChange={(e) => setNewUserForm((f) => ({ ...f, role: e.target.value }))}>
                      <option value="counselor">Cố vấn THPT</option>
                      <option value="admin">Quản trị viên</option>
                      <option value="student">Học sinh</option>
                    </select>
                  </label>
                </div>
                <label>Trường THPT / Đơn vị công tác<input value={newUserForm.school} onChange={(e) => setNewUserForm((f) => ({ ...f, school: e.target.value }))} placeholder="THPT Chuyên Lê Hồng Phong" /></label>
                <div className="portal-actions-row">
                  <Button className="primary" type="submit"><Save size={15} /> Tạo tài khoản</Button>
                  <Button type="button" onClick={() => setShowNewUser(false)}>Đóng</Button>
                </div>
              </form>
            </section>
          )}

          <section className="panel">
            <div className="admin-toolbar">
              <div className="to-search-wrap">
                <div className="search-input" style={{ width: '100%' }}>
                  <Search size={18} />
                  <input aria-label="Tìm người dùng" placeholder="Tìm theo tên, email, trường THPT hoặc vai trò…" value={userQuery} onChange={(e) => setUserQuery(e.target.value)} />
                </div>
                {userQuery && (
                  <button type="button" className="to-search-clear" aria-label="Xóa từ khóa tìm tài khoản" onClick={() => setUserQuery('')}><X size={15} /></button>
                )}
              </div>
              <span className="caption">{filteredUsers.length} / {usersList.length} tài khoản</span>
            </div>
            <div className="to-admin-filters">
              <div className="to-pill-row" role="group" aria-label="Lọc theo vai trò tài khoản">
                {[
                  ['all', 'Tất cả', userRoleCounts.all],
                  ['student', 'Học sinh', userRoleCounts.student],
                  ['counselor', 'Cố vấn THPT', userRoleCounts.counselor],
                  ['admin', 'Quản trị viên', userRoleCounts.admin],
                ].map(([key, label, count]) => (
                  <button key={key} type="button" className={`to-pill ${userRoleFilter === key ? 'active' : ''}`} onClick={() => setUserRoleFilter(key)}>
                    <span>{label}</span>
                    <span className="to-pill-count">{count}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="table-scroll">
              <table className="clean-table">
                <thead>
                  <tr><th>Tài khoản</th><th>Trường THPT</th><th>Trạng thái</th><th>Vai trò</th><th>Thao tác</th></tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => {
                    const active = u.isActive !== false;
                    return (
                      <tr key={u.id}>
                        <td><div><strong>{u.name}</strong></div><small className="caption">{u.email}</small></td>
                        <td>{u.school || <span className="caption">—</span>}</td>
                        <td><span className={`status-pill tone-${active ? 'good' : 'warn'}`}>{active ? 'Hoạt động' : 'Đã khóa'}</span></td>
                        <td>
                          <select aria-label={`Vai trò của ${u.name}`} value={u.role || 'student'} onChange={(e) => handleUserUpdate(u, { role: e.target.value })}>
                            <option value="student">Học sinh</option>
                            <option value="counselor">Cố vấn THPT</option>
                            <option value="admin">Quản trị viên</option>
                          </select>
                        </td>
                        <td>
                          <Button onClick={() => handleUserUpdate(u, { isActive: !active })}>
                            {active ? <><Lock size={14} /> Khóa</> : <><Unlock size={14} /> Mở khóa</>}
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {/* ==================== 6. AUDIT LOGS ==================== */}
      {section === 'logs' && (
        <>
          <PageTitle title="Nhật ký quản trị" />
          <section className="panel">
            <div className="admin-toolbar">
              <div className="to-search-wrap">
                <div className="search-input" style={{ width: '100%' }}>
                  <Search size={18} />
                  <input
                    aria-label="Tìm trong nhật ký quản trị"
                    placeholder="Tìm theo hành động, đối tượng, mô tả hoặc người thực hiện…"
                    value={logQuery}
                    onChange={(e) => setLogQuery(e.target.value)}
                  />
                </div>
                {logQuery && (
                  <button type="button" className="to-search-clear" aria-label="Xóa từ khóa nhật ký" onClick={() => setLogQuery('')}><X size={15} /></button>
                )}
              </div>
              <span className="caption">{filteredAuditLogs.length} / {allAuditLogs.length} bản ghi</span>
            </div>
            {logActions.length > 1 && (
              <div className="to-admin-filters">
                <div className="to-pill-row" role="group" aria-label="Lọc loại hành động quản trị">
                  {logActions.map((act) => (
                    <button
                      key={act}
                      type="button"
                      className={`to-pill ${logActionFilter === act ? 'active' : ''}`}
                      onClick={() => setLogActionFilter(act)}
                    >
                      {act === 'all' ? 'Tất cả hành động' : act}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <ul className="audit-list">
              {filteredAuditLogs.map((log) => (
                <li key={log.id} className="audit-item">
                  <div className="audit-head">
                    <span className="audit-badge">{log.action}</span>
                    <span className="caption">{formatDateTime(log.createdAt)}</span>
                  </div>
                  <p><strong>{log.target}</strong> — {log.summary}</p>
                  <small className="caption">Thực hiện bởi {log.actorName || 'Quản trị viên'}</small>
                </li>
              ))}
            </ul>
            {!filteredAuditLogs.length && (
              <p className="muted" style={{ marginTop: 8 }}>Không có bản ghi nhật ký nào khớp bộ lọc hiện tại.</p>
            )}
          </section>
        </>
      )}

      {/* ==================== UNIVERSITY MODAL ==================== */}
      {uniModal && (
        <div className="modal-backdrop" role="presentation" onClick={() => setUniModal(null)}>
          <div className="modal admin-edit-modal" role="dialog" aria-modal="true" aria-label={uniModal.isNew ? 'Thêm trường đại học' : `Sửa trường ${uniModal.id}`} onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h2>{uniModal.isNew ? 'Thêm trường đại học mới' : `Chỉnh sửa trường ${uniModal.id}`}</h2>
              <button type="button" className="icon-button" aria-label="Đóng" onClick={() => setUniModal(null)}><X size={19} /></button>
            </div>
            <form onSubmit={submitUni} className="admin-edit-form">
              <div className="admin-cutoff-grid">
                <label>Mã trường (VD: UIT, HCMUT)<input required disabled={!uniModal.isNew} value={uniModal.id} onChange={(e) => setUniModal((m) => ({ ...m, id: e.target.value.toUpperCase() }))} /></label>
                <label>Tỉnh / Thành phố<input required value={uniModal.province} onChange={(e) => setUniModal((m) => ({ ...m, province: e.target.value }))} /></label>
              </div>
              <label>Tên đầy đủ của trường<input required value={uniModal.name} onChange={(e) => setUniModal((m) => ({ ...m, name: e.target.value }))} /></label>
              <div className="admin-cutoff-grid">
                <label>Loại hình
                  <select value={uniModal.institutionType} onChange={(e) => setUniModal((m) => ({ ...m, institutionType: e.target.value }))}>
                    <option value="public">Công lập</option>
                    <option value="private">Tư thục</option>
                  </select>
                </label>
                <label>Bậc đào tạo
                  <select value={uniModal.educationLevel} onChange={(e) => setUniModal((m) => ({ ...m, educationLevel: e.target.value }))}>
                    <option value="university">Đại học / Học viện</option>
                    <option value="college">Cao đẳng</option>
                  </select>
                </label>
              </div>
              <label>Mô tả ngắn<textarea rows={2} value={uniModal.description} onChange={(e) => setUniModal((m) => ({ ...m, description: e.target.value }))} /></label>
              <div className="portal-actions-row">
                <Button type="button" onClick={() => setUniModal(null)}>Hủy</Button>
                <Button className="primary" busy={savingUni} type="submit"><Save size={15} /> Lưu trường</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MAJOR MODAL ==================== */}
      {majorModal && (
        <div className="modal-backdrop" role="presentation" onClick={() => setMajorModal(null)}>
          <div className="modal admin-edit-modal" role="dialog" aria-modal="true" aria-label={majorModal.isNew ? 'Thêm ngành mới' : `Sửa ngành ${majorModal.name}`} onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="pill">{majorModal.isNew ? 'TẠO MỚI' : `${majorModal.universityId} · ${majorModal.id}`}</span>
                <h2>{majorModal.isNew ? 'Thêm ngành / chương trình mới' : majorModal.name}</h2>
              </div>
              <button type="button" className="icon-button" aria-label="Đóng" onClick={() => setMajorModal(null)}><X size={19} /></button>
            </div>
            <form onSubmit={submitMajor} className="admin-edit-form">
              {majorModal.isNew && (
                <div className="admin-cutoff-grid">
                  <label>Mã chương trình<input required value={majorModal.id} onChange={(e) => setMajorModal((m) => ({ ...m, id: e.target.value.toUpperCase() }))} /></label>
                  <label>Trường đại học
                    <select value={majorModal.universityId} onChange={(e) => setMajorModal((m) => ({ ...m, universityId: e.target.value }))}>
                      {catalog.universities.map((u) => <option key={u.id} value={u.id}>{u.id} — {u.name}</option>)}
                    </select>
                  </label>
                </div>
              )}
              <label>Tên ngành / chương trình<input required value={majorModal.name} onChange={(e) => setMajorModal((m) => ({ ...m, name: e.target.value }))} /></label>
              <div className="admin-cutoff-grid">
                <label>Mã ngành (Bộ GD&ĐT)<input value={majorModal.code} onChange={(e) => setMajorModal((m) => ({ ...m, code: e.target.value }))} placeholder="7480201" /></label>
                <label>Nhóm ngành
                  <select value={majorModal.field} onChange={(e) => setMajorModal((m) => ({ ...m, field: e.target.value }))}>
                    {Object.entries(fields).map(([k, f]) => <option key={k} value={k}>{f.name}</option>)}
                  </select>
                </label>
              </div>
              <label>Tổ hợp môn xét tuyển (ngăn cách bằng dấu phẩy)<input value={majorModal.combinationsText} onChange={(e) => setMajorModal((m) => ({ ...m, combinationsText: e.target.value }))} placeholder="A00, A01, D01, D07" /></label>
              <div className="admin-cutoff-grid">
                <label>Học phí tối thiểu (triệu/năm)<input type="number" step="0.1" min="0" value={majorModal.tuitionMin} onChange={(e) => setMajorModal((m) => ({ ...m, tuitionMin: e.target.value }))} placeholder="35" /></label>
                <label>Học phí tối đa (triệu/năm)<input type="number" step="0.1" min="0" value={majorModal.tuitionMax} onChange={(e) => setMajorModal((m) => ({ ...m, tuitionMax: e.target.value }))} placeholder="42" /></label>
              </div>
              <label>Link nguồn đối chiếu<input value={majorModal.source} onChange={(e) => setMajorModal((m) => ({ ...m, source: e.target.value }))} placeholder="https://tuyensinh...." /></label>

              {!majorModal.isNew && majorModal.existingScores.length > 0 && (
                <div className="existing-cutoffs-box">
                  <strong>Điểm chuẩn hiện có ({majorModal.existingScores.length})</strong>
                  <ul>
                    {majorModal.existingScores.map((s, idx) => (
                      <li key={`${s.method}-${s.year}-${idx}`}>
                        <span>{s.year} · {s.method}: <strong>{s.value}/{s.scale}</strong> {s.combinations?.length ? `(${s.combinations.join(', ')})` : ''}</span>
                        <button type="button" className="text-button danger-text" onClick={() => handleRemoveCutoff(idx)}>Xóa</button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <label className="checkbox-label">
                <input type="checkbox" checked={majorModal.addCutoff} onChange={(e) => setMajorModal((m) => ({ ...m, addCutoff: e.target.checked }))} />
                <span><Plus size={14} /> Thêm / cập nhật điểm chuẩn năm mới</span>
              </label>
              {majorModal.addCutoff && (
                <div className="admin-cutoff-grid">
                  <label>Năm<input type="number" min="2020" max="2035" value={majorModal.cutoffYear} onChange={(e) => setMajorModal((m) => ({ ...m, cutoffYear: e.target.value }))} required /></label>
                  <label>Phương thức
                    <select value={majorModal.cutoffMethod} onChange={(e) => {
                      const val = e.target.value;
                      setMajorModal((m) => ({ ...m, cutoffMethod: val, cutoffScale: val === 'dgnl' ? '1200' : val === 'composite' || val === 'tsa' ? '100' : '30' }));
                    }}>
                      {METHOD_OPTIONS.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
                    </select>
                  </label>
                  <label>Điểm chuẩn<input type="number" step="0.01" value={majorModal.cutoffValue} onChange={(e) => setMajorModal((m) => ({ ...m, cutoffValue: e.target.value }))} placeholder="27.25" required /></label>
                  <label>Thang điểm<input type="number" value={majorModal.cutoffScale} onChange={(e) => setMajorModal((m) => ({ ...m, cutoffScale: e.target.value }))} required /></label>
                </div>
              )}

              <div className="portal-actions-row">
                <Button type="button" onClick={() => setMajorModal(null)}>Hủy</Button>
                <Button className="primary" busy={savingMajor} type="submit"><Save size={15} /> Lưu chương trình</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
