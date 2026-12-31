import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Calculator,
  ExternalLink,
  Info,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { useApp } from './context';
import { api } from './api';
import { Button, Empty, ErrorMessage, Link, PageTitle } from './components';
import { subjects, combinationScores } from '../shared/domain.mjs';
import {
  admissionProfileReady,
  conflictsWithExamSubjects,
  otherExams,
} from '../shared/admission-profile.mjs';
import AdmissionExtras from './AdmissionExtras';
import {
  hasAdmissionExtras,
  normalizeAdmissionExtras,
} from '../shared/admission-extras.mjs';
import {
  PRIORITY_AREA_POINTS,
  PRIORITY_GROUP_POINTS,
  calculateCompositeEstimates,
  calculatePriorityBonus,
  estimateBonusPointsFromExtras,
} from '../shared/admission-tools.mjs';
import {
  estimateCombinationPercentile,
  estimateDgnlPercentile,
} from '../shared/score-percentiles.mjs';
import {
  APTITUDE_EXAMS,
  buildExtendedCombinations,
  normalizeAptitudeScores,
} from '../shared/aptitude-exams.mjs';
import './scores-opt.css';

const SUBJECT_PRESETS = [
  { id: 'A00', label: 'KHTN · A00 (Lý–Hóa)', electives: ['physics', 'chemistry'] },
  { id: 'A01', label: 'A01 (Lý–Anh)', electives: ['physics', 'english'] },
  { id: 'B00', label: 'B00 (Hóa–Sinh)', electives: ['chemistry', 'biology'] },
  { id: 'C00', label: 'C00 (Sử–Địa)', electives: ['history', 'geography'] },
  { id: 'D01', label: 'D01 (Anh + tự chọn)', electives: ['english'], partial: true },
];

const OTHER_EXAM_SHORT = {
  vsat: 'V-SAT',
  hsca: 'H-SCA',
  hsa: 'HSA',
  tsa: 'TSA',
  sat: 'SAT',
};

function fmtVi(n, decimals = 2) {
  return Number(n).toFixed(decimals).replace('.', ',');
}

function fmtBonusVi(n) {
  const rounded = Math.round(n * 100) / 100;
  const text = Number.isInteger(rounded) ? rounded.toFixed(1) : String(rounded);
  return text.replace('.', ',');
}

function getCompositeMissingPill(item, { hasThpt, hasMath, hasDgnl, hasHb }) {
  const needs = [];
  if (item.schoolId === 'HCMUT') {
    if (!hasThpt || !hasMath) needs.push('THPT (Toán)');
    if (!hasHb) needs.push('Học bạ');
  } else if (['UIT', 'AGU', 'UEL', 'USSH', 'IU', 'UHS'].includes(item.schoolId)) {
    if (!hasThpt) needs.push('THPT');
    if (!hasDgnl) needs.push('ĐGNL');
    if (!hasHb) needs.push('Học bạ');
  } else if (['HCMUS', 'TDTU'].includes(item.schoolId)) {
    if (!hasThpt) needs.push('THPT');
    if (!hasHb) needs.push('Học bạ');
  } else if (['UEH', 'IUH'].includes(item.schoolId)) {
    if (!hasThpt && !hasDgnl) needs.push('THPT/ĐGNL');
    if (!hasHb) needs.push('Học bạ');
  }
  return needs.length ? `Cần ${needs.join(' · ')}` : 'Thiếu dữ liệu';
}

export function Scores({ admissionsStep = false, params = new URLSearchParams() }) {
  const { user, results, scores, setScores, notify, selectedMajors, demoMode } = useApp();
  const isDiscoverFlow = params?.get('flow') === 'discover';
  const hbStorageKey = `unigate-composite-extra-${user?.id || 'guest'}`;
  const saved = scores.admissionProfile;
  const savedSubjectsList = saved?.examSubjects || [];
  const initialUseThpt = saved?.confirmed ? !!savedSubjectsList.length : true;

  const [useThpt, setUseThpt] = useState(initialUseThpt);
  const [examSubjects, setExamSubjects] = useState(
    savedSubjectsList.length
      ? savedSubjectsList
      : [
          'math',
          'literature',
          ...Object.keys(scores.subjects)
            .filter((k) => !['math', 'literature'].includes(k))
            .slice(0, 2),
        ],
  );
  const [values, setValues] = useState(
    Object.fromEntries(Object.keys(subjects).map((k) => [k, scores.subjects[k] ?? ''])),
  );
  const [dgnl, setDgnl] = useState(scores.dgnl ?? '');
  const [extra, setExtra] = useState(
    Object.fromEntries(Object.keys(otherExams).map((k) => [k, saved?.otherScores?.[k] ?? ''])),
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [saveAttempted, setSaveAttempted] = useState(false);
  const [extras, setExtras] = useState(() => normalizeAdmissionExtras(saved?.extras));
  const [hb30, setHb30] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(hbStorageKey) || '{}').hb30 ?? '';
    } catch {
      return '';
    }
  });
  const [hbSubjects, setHbSubjects] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(hbStorageKey) || '{}').hbSubjects || {};
    } catch {
      return {};
    }
  });
  const [dgnlMath, setDgnlMath] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(hbStorageKey) || '{}').dgnlMath ?? '';
    } catch {
      return '';
    }
  });
  const [aptitude, setAptitude] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(hbStorageKey) || '{}').aptitude || {};
    } catch {
      return {};
    }
  });

  const hasExtras = hasAdmissionExtras(extras);
  const selected = useThpt ? examSubjects : [];

  const hbAutoTotal = useMemo(() => {
    const vals = selected
      .filter((k) => hbSubjects[k] !== '' && hbSubjects[k] != null)
      .map((k) => Number(hbSubjects[k]))
      .filter(Number.isFinite);
    if (vals.length < 3) return null;
    const top3 = [...vals].sort((a, b) => b - a).slice(0, 3);
    return Math.round(top3.reduce((s, v) => s + v, 0) * 100) / 100;
  }, [hbSubjects, selected]);

  const effectiveHb30 =
    hb30 !== '' && Number.isFinite(Number(hb30)) ? Number(hb30) : hbAutoTotal;
  const filledAptitudeCount = Object.keys(normalizeAptitudeScores(aptitude)).length;

  function persistCompositeExtra(next) {
    try {
      localStorage.setItem(hbStorageKey, JSON.stringify(next));
    } catch {}
  }
  function updateHbSubject(key, val) {
    const nextSubs = { ...hbSubjects, [key]: val };
    setHbSubjects(nextSubs);
    persistCompositeExtra({ hb30, hbSubjects: nextSubs, dgnlMath, aptitude });
  }
  function updateCompositeExtra(nextHb, nextDgnlMath) {
    setHb30(nextHb);
    setDgnlMath(nextDgnlMath);
    persistCompositeExtra({ hb30: nextHb, hbSubjects, dgnlMath: nextDgnlMath, aptitude });
  }
  function updateAptitude(examId, val) {
    const nextApt = { ...aptitude, [examId]: val };
    setAptitude(nextApt);
    persistCompositeExtra({ hb30, hbSubjects, dgnlMath, aptitude: nextApt });
  }

  const entered = useMemo(
    () =>
      Object.fromEntries(
        selected
          .filter((k) => values[k] !== '' && values[k] != null && Number.isFinite(Number(values[k])))
          .map((k) => [k, Number(values[k])]),
      ),
    [selected, values],
  );

  const missingSubjectKeys = useMemo(
    () =>
      useThpt
        ? selected.filter(
            (k) => values[k] === '' || values[k] == null || !Number.isFinite(Number(values[k])),
          )
        : [],
    [useThpt, selected, values],
  );

  const otherScoresObj = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(extra)
          .filter(([, v]) => v !== '' && Number.isFinite(Number(v)))
          .map(([k, v]) => [k, Number(v)]),
      ),
    [extra],
  );

  const body = useMemo(
    () => ({
      subjects: entered,
      dgnl: dgnl === '' ? null : Number(dgnl),
      admissionProfile: {
        confirmed: true,
        examSubjects: selected,
        otherScores: otherScoresObj,
        ...(hasExtras || saved?.extras ? { extras } : {}),
      },
    }),
    [entered, dgnl, selected, otherScoresObj, hasExtras, saved?.extras, extras],
  );

  const preview = useMemo(() => combinationScores(entered), [entered]);
  const { aptitudeCombos } = useMemo(
    () => buildExtendedCombinations(entered, aptitude),
    [entered, aptitude],
  );

  const hasUnsavedChanges = saved?.confirmed
    ? selected.length !== savedSubjectsList.length ||
      selected.some((k) => !savedSubjectsList.includes(k)) ||
      Object.keys(subjects).some((k) => entered[k] !== scores.subjects[k]) ||
      body.dgnl !== scores.dgnl ||
      Object.keys(otherExams).some(
        (k) => body.admissionProfile.otherScores[k] !== saved?.otherScores?.[k],
      ) ||
      JSON.stringify(extras) !== JSON.stringify(normalizeAdmissionExtras(saved?.extras))
    : Object.keys(entered).length > 0 ||
      body.dgnl !== null ||
      Object.keys(otherScoresObj).length > 0 ||
      hasExtras ||
      !useThpt;

  useEffect(() => {
    if (!hasUnsavedChanges) return undefined;
    const onBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [hasUnsavedChanges]);

  const areaKey = PRIORITY_AREA_POINTS[extras.priority.area] ? extras.priority.area : 'KV3';
  const groupKey = PRIORITY_GROUP_POINTS[extras.priority.group] ? extras.priority.group : 'none';
  const bonusEstimate = useMemo(() => estimateBonusPointsFromExtras(extras), [extras]);
  const hasBonusOrPriority =
    bonusEstimate.total > 0 ||
    (PRIORITY_AREA_POINTS[areaKey]?.points || 0) > 0 ||
    (PRIORITY_GROUP_POINTS[groupKey]?.points || 0) > 0;

  const liveScores = useMemo(
    () => ({
      subjects: entered,
      dgnl: dgnl === '' ? null : Number(dgnl),
      combinations: preview,
    }),
    [entered, dgnl, preview],
  );

  const compositeEstimates = useMemo(
    () =>
      calculateCompositeEstimates({
        scores: liveScores,
        gpa30: effectiveHb30,
        dgnlMath: dgnlMath === '' ? null : Number(dgnlMath),
        bonus30: bonusEstimate.total,
        area: areaKey,
        group: groupKey,
      }),
    [liveScores, effectiveHb30, dgnlMath, bonusEstimate.total, areaKey, groupKey],
  );

  const sortedComposite = useMemo(
    () =>
      [...compositeEstimates].sort((a, b) => {
        if (a.ready !== b.ready) return a.ready ? -1 : 1;
        if (a.ready && b.ready) {
          return b.total / (b.scale || 100) - a.total / (a.scale || 100);
        }
        return 0;
      }),
    [compositeEstimates],
  );
  const readyCompositeCount = useMemo(
    () => compositeEstimates.filter((x) => x.ready).length,
    [compositeEstimates],
  );

  const bestCombo = useMemo(
    () => (preview.length ? preview.reduce((a, b) => (b.total > a.total ? b : a)) : null),
    [preview],
  );
  const bestWithPrio = useMemo(
    () =>
      bestCombo
        ? calculatePriorityBonus({
            rawTotal: bestCombo.total,
            area: areaKey,
            group: groupKey,
            bonusPoints: bonusEstimate.total,
          })
        : null,
    [bestCombo, areaKey, groupKey, bonusEstimate.total],
  );
  const thptPercentile = useMemo(
    () => (bestCombo ? estimateCombinationPercentile(bestCombo.code, bestCombo.total) : null),
    [bestCombo],
  );
  const dgnlPercentile = useMemo(
    () => (dgnl !== '' && Number.isFinite(Number(dgnl)) ? estimateDgnlPercentile(Number(dgnl)) : null),
    [dgnl],
  );

  const readyMethods = useMemo(() => {
    const list = [];
    if (useThpt && selected.length === 4 && preview.length > 0) list.push('THPT');
    if (dgnl !== '' && Number.isFinite(Number(dgnl))) list.push('ĐGNL');
    for (const key of Object.keys(otherExams)) {
      if (extra[key] !== '' && Number.isFinite(Number(extra[key]))) {
        list.push(OTHER_EXAM_SHORT[key] || key.toUpperCase());
      }
    }
    if (effectiveHb30 != null) list.push('Học bạ');
    if (filledAptitudeCount > 0) list.push('Năng khiếu');
    return list;
  }, [useThpt, selected.length, preview.length, dgnl, extra, effectiveHb30, filledAptitudeCount]);

  function isPresetActive(preset) {
    if (!useThpt) return false;
    if (preset.partial) {
      return selected.includes('english') && !selected.includes('physics');
    }
    return selected.length === 4 && preset.electives.every((k) => selected.includes(k));
  }

  function applyPreset(preset) {
    setUseThpt(true);
    setError('');
    setSaveAttempted(false);
    setExamSubjects(['math', 'literature', ...preset.electives]);
  }

  function toggleSubject(key) {
    setError('');
    setExamSubjects((current) =>
      current.includes(key)
        ? current.filter((k) => k !== key)
        : current.length < 4
          ? [...current, key]
          : current,
    );
  }

  function resetUnsaved() {
    setUseThpt(initialUseThpt);
    setExamSubjects(
      savedSubjectsList.length
        ? savedSubjectsList
        : [
            'math',
            'literature',
            ...Object.keys(scores.subjects)
              .filter((k) => !['math', 'literature'].includes(k))
              .slice(0, 2),
          ],
    );
    setValues(Object.fromEntries(Object.keys(subjects).map((k) => [k, scores.subjects[k] ?? ''])));
    setDgnl(scores.dgnl ?? '');
    setExtra(
      Object.fromEntries(Object.keys(otherExams).map((k) => [k, saved?.otherScores?.[k] ?? ''])),
    );
    setExtras(normalizeAdmissionExtras(saved?.extras));
    setError('');
    setSaveAttempted(false);
  }

  async function save(e) {
    e.preventDefault();
    setError('');
    setSaveAttempted(true);
    if (useThpt) {
      if (selected.length !== 4) {
        setError(
          `Cần chọn thêm ${4 - selected.length} môn tự chọn nữa (đủ 4 môn thi: Toán, Ngữ văn và 2 môn tự chọn).`,
        );
        return;
      }
      if (missingSubjectKeys.length > 0) {
        const names = missingSubjectKeys.map((k) => subjects[k]).join(', ');
        setError(`Còn thiếu điểm môn bắt buộc: ${names}. Hãy nhập đủ 4 môn trước khi lưu.`);
        return;
      }
    }
    if (!admissionProfileReady(body) && !hasExtras) {
      setError(
        'Nhập điểm cho ít nhất một phương thức hoặc bổ sung thông tin ưu tiên, thành tích.',
      );
      return;
    }
    setBusy(true);
    try {
      const result = demoMode
        ? { ...body, combinations: combinationScores(body.subjects) }
        : await api('/scores', 'PUT', body);
      setScores(result);
      setExtras(normalizeAdmissionExtras(result.admissionProfile?.extras));
      setSaveAttempted(false);
      notify(
        admissionProfileReady(result)
          ? 'Đã lưu hồ sơ điểm và phương thức xét tuyển.'
          : 'Đã lưu ưu tiên & thành tích. Bổ sung điểm thi khi có để chọn trường.',
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const primaryPercentile = thptPercentile || dgnlPercentile;
  const showMissingHints =
    useThpt &&
    missingSubjectKeys.length > 0 &&
    (Object.keys(entered).length > 0 || saveAttempted);
  const compositeInputFlags = {
    hasThpt: preview.length > 0,
    hasMath: entered.math != null,
    hasDgnl: dgnl !== '' && Number.isFinite(Number(dgnl)),
    hasHb: effectiveHb30 != null,
  };

  return (
    <>
      <PageTitle title="Nhập điểm" />

      {/* Live Score Summary Strip */}
      <section className="sc-summary-strip" aria-label="Tóm tắt điểm hiện tại">
        <div className={`sc-stat-card ${bestCombo || dgnlPercentile ? 'accent' : ''}`}>
          <span className="sc-stat-label">Tổ hợp cao nhất</span>
          <strong className="sc-stat-value">
            {bestCombo
              ? `${bestCombo.code} · ${fmtVi(bestCombo.total)}/30`
              : dgnlPercentile
                ? `ĐGNL · ${dgnlPercentile.score}/1200`
                : 'Chưa đủ môn'}
          </strong>
          <span className="sc-stat-sub">
            {bestCombo
              ? bestCombo.subjects.map((k) => subjects[k]).join(' – ')
              : useThpt && selected.length < 4
                ? `Đã chọn ${selected.length}/4 môn thi THPT`
                : 'Chọn 4 môn THPT hoặc nhập ĐGNL'}
          </span>
        </div>

        <div className="sc-stat-card">
          <span className="sc-stat-label">Phân vị toàn quốc</span>
          <strong className="sc-stat-value">
            {primaryPercentile
              ? `Top ${primaryPercentile.topPercent.toLocaleString('vi-VN')}%`
              : '—'}
          </strong>
          <span className="sc-stat-sub">
            {primaryPercentile
              ? `Cao hơn ~${primaryPercentile.betterThanPercent.toLocaleString('vi-VN')}% · ${primaryPercentile.badge}`
              : 'Phổ điểm Bộ GD&ĐT / ĐHQG-HCM'}
          </span>
        </div>

        <div className="sc-stat-card">
          <span className="sc-stat-label">Điểm sau ưu tiên</span>
          <strong className="sc-stat-value">
            {bestWithPrio ? `${fmtVi(bestWithPrio.finalTotal)}/30` : '—'}
          </strong>
          <span className="sc-stat-sub">
            {bestWithPrio
              ? hasBonusOrPriority
                ? [
                    bestWithPrio.actualPriority > 0
                      ? `+${fmtBonusVi(bestWithPrio.actualPriority)}đ UT${bestWithPrio.reduced ? ' (giảm ≥22,5)' : ''}`
                      : null,
                    bestWithPrio.bonusPoints > 0
                      ? `+${fmtBonusVi(bestWithPrio.bonusPoints)}đ cộng`
                      : null,
                  ]
                    .filter(Boolean)
                    .join(' · ') || 'Đạt trần 30/30'
                : 'Chưa khai ưu tiên / chứng chỉ'
              : 'Cần tổ hợp THPT để quy đổi'}
          </span>
        </div>

        <div className="sc-stat-card">
          <span className="sc-stat-label">Phương thức sẵn sàng</span>
          <strong className="sc-stat-value">
            {readyMethods.length} phương thức
          </strong>
          <div className="sc-method-pills">
            {readyMethods.length > 0 ? (
              readyMethods.slice(0, 4).map((m) => (
                <span className="sc-method-pill" key={m}>
                  {m}
                </span>
              ))
            ) : (
              <span className="sc-method-pill muted">Chưa có điểm</span>
            )}
            {readyMethods.length > 4 && (
              <span className="sc-method-pill muted">+{readyMethods.length - 4}</span>
            )}
          </div>
        </div>
      </section>

      <form
        onSubmit={save}
        onInvalidCapture={(event) => event.target.closest('details')?.setAttribute('open', '')}
      >
        <div className="scores-layout">
          <section className="panel">
            <h2>
              <BookOpen size={18} /> Điểm thi THPT
            </h2>
            <label className="checkbox-label score-check">
              <input
                type="checkbox"
                checked={useThpt}
                onChange={(e) => {
                  setUseThpt(e.target.checked);
                  setError('');
                }}
              />{' '}
              Dùng điểm thi THPT (Toán, Văn + 2 môn tự chọn)
            </label>
            {useThpt && (
              <>
                <div className="sc-presets-bar" role="group" aria-label="Chọn nhanh tổ hợp môn">
                  <span className="sc-presets-label">Chọn nhanh:</span>
                  {SUBJECT_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      className={`sc-preset-chip ${isPresetActive(preset) ? 'active' : ''}`}
                      onClick={() => applyPreset(preset)}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <fieldset className="exam-subjects">
                  <legend>
                    Đã chọn {selected.length}/4 môn
                    {selected.length < 4 && (
                      <span className="sc-legend-hint">
                        · chọn thêm {4 - selected.length} môn tự chọn
                      </span>
                    )}
                  </legend>
                  {Object.entries(subjects).map(([key, name]) => (
                    <label className="score-check" key={key}>
                      <input
                        type="checkbox"
                        aria-label={`Thi ${name}`}
                        checked={selected.includes(key)}
                        disabled={
                          ['math', 'literature'].includes(key) ||
                          (!selected.includes(key) && selected.length >= 4) ||
                          conflictsWithExamSubjects(key, selected)
                        }
                        onChange={() => toggleSubject(key)}
                      />
                      {name}
                    </label>
                  ))}
                </fieldset>

                <div className="subject-inputs">
                  {selected.map((key) => {
                    const isEmpty =
                      values[key] === '' ||
                      values[key] == null ||
                      !Number.isFinite(Number(values[key]));
                    const flagMissing = isEmpty && showMissingHints;
                    const inputId = `score-subject-${key}`;
                    return (
                      <div
                        key={key}
                        className={`sc-subject-field ${flagMissing ? 'is-missing' : ''} ${
                          isEmpty && saveAttempted ? 'is-missing-strict' : ''
                        }`}
                      >
                        <div className="sc-field-head">
                          <label htmlFor={inputId}>{subjects[key]}</label>
                          {flagMissing && <span className="sc-missing-tag">Thiếu điểm</span>}
                        </div>
                        <input
                          id={inputId}
                          type="number"
                          min="0"
                          max="10"
                          step="0.01"
                          required
                          value={values[key]}
                          onChange={(e) => {
                            setValues((v) => ({ ...v, [key]: e.target.value }));
                            setError('');
                          }}
                          placeholder="0–10"
                        />
                      </div>
                    );
                  })}
                </div>

                {showMissingHints && (
                  <div className="sc-missing-banner" role="status">
                    <AlertCircle size={14} />
                    <span>
                      Còn thiếu điểm {missingSubjectKeys.length} môn:{' '}
                      <strong>{missingSubjectKeys.map((k) => subjects[k]).join(', ')}</strong> (điểm
                      các môn khác đã nhập vẫn được giữ nguyên).
                    </span>
                  </div>
                )}
              </>
            )}
          </section>

          <section className="panel">
            <h2>Tổ hợp &amp; Vị trí phân vị</h2>
            {(thptPercentile || dgnlPercentile) && (
              <div className="ug-percentile-box" aria-label="Phân vị điểm trên toàn quốc">
                {thptPercentile && (
                  <div className="ug-pct-item">
                    <div className="ug-pct-top">
                      <span>
                        Tổ hợp cao nhất <strong>{thptPercentile.code}</strong> (
                        {thptPercentile.score.toFixed(2)}/30)
                      </span>
                      <strong className={`ug-pct-badge tier-${thptPercentile.tier}`}>
                        {thptPercentile.label}
                      </strong>
                    </div>
                    <div className="ug-pct-bar">
                      <div
                        className="ug-pct-fill"
                        style={{
                          width: `${Math.min(99, Math.max(4, thptPercentile.betterThanPercent))}%`,
                        }}
                      />
                      <span
                        className="ug-pct-dot"
                        style={{
                          left: `${Math.min(99, Math.max(4, thptPercentile.betterThanPercent))}%`,
                        }}
                      />
                    </div>
                    <div className="ug-pct-scale">
                      <span>Thấp</span>
                      <span>TB</span>
                      <span>Top 25%</span>
                      <span>Top 10%</span>
                      <span>Top 1%</span>
                    </div>
                    <p className="ug-pct-note">
                      Cao hơn ~<strong>{thptPercentile.betterThanPercent.toLocaleString('vi-VN')}%</strong>{' '}
                      thí sinh · {thptPercentile.summary}
                    </p>
                  </div>
                )}
                {dgnlPercentile && (
                  <div className="ug-pct-item">
                    <div className="ug-pct-top">
                      <span>
                        ĐGNL ĐHQG-HCM (<strong>{dgnlPercentile.score}</strong>/1200)
                      </span>
                      <strong className={`ug-pct-badge tier-${dgnlPercentile.tier}`}>
                        {dgnlPercentile.label}
                      </strong>
                    </div>
                    <div className="ug-pct-bar">
                      <div
                        className="ug-pct-fill"
                        style={{
                          width: `${Math.min(99, Math.max(4, dgnlPercentile.betterThanPercent))}%`,
                        }}
                      />
                      <span
                        className="ug-pct-dot"
                        style={{
                          left: `${Math.min(99, Math.max(4, dgnlPercentile.betterThanPercent))}%`,
                        }}
                      />
                    </div>
                    <p className="ug-pct-note">
                      Cao hơn ~<strong>{dgnlPercentile.betterThanPercent.toLocaleString('vi-VN')}%</strong>{' '}
                      thí sinh dự thi ĐGNL.
                    </p>
                  </div>
                )}
                <p
                  className="sc-source-note"
                  title="Ước tính nội suy từ phổ điểm thi tốt nghiệp THPT quốc gia (Bộ GD&ĐT 2025–2026) và phổ điểm V-ACT ĐHQG-HCM."
                >
                  <Info size={12} />
                  <span>
                    Tham chiếu: Phổ điểm thi TN THPT 2025–2026 (Bộ GD&amp;ĐT) &amp; V-ACT ĐHQG-HCM.
                  </span>
                </p>
              </div>
            )}

            {preview.length > 0 || aptitudeCombos.length > 0 ? (
              <>
                <div className="combination-list">
                  {preview.map((c) => {
                    const withPrio = calculatePriorityBonus({
                      rawTotal: c.total,
                      area: areaKey,
                      group: groupKey,
                      bonusPoints: bonusEstimate.total,
                    });
                    const pct = estimateCombinationPercentile(c.code, c.total);
                    return (
                      <div key={c.code}>
                        <div>
                          <strong>{c.code}</strong>
                          <small>
                            {c.subjects.map((k) => subjects[k]).join(' · ')}
                            {pct ? ` · Top ${pct.topPercent}%` : ''}
                            {hasBonusOrPriority
                              ? ` · Sau UT: ${withPrio.finalTotal.toFixed(2)}`
                              : ''}
                          </small>
                        </div>
                        <b>
                          {c.total.toFixed(2)}
                          <small>/30</small>
                        </b>
                      </div>
                    );
                  })}
                  {aptitudeCombos.slice(0, 6).map((c) => {
                    const exam = APTITUDE_EXAMS.find((ex) => ex.id === c.aptitudeExamId);
                    return (
                      <div key={c.code}>
                        <div>
                          <strong>{c.code}</strong>
                          <small>
                            {c.subjects
                              .map((k) =>
                                k.startsWith('apt:') ? exam?.shortLabel || 'Năng khiếu' : subjects[k],
                              )
                              .join(' · ')}{' '}
                            · Năng khiếu
                          </small>
                        </div>
                        <b>
                          {c.total.toFixed(2)}
                          <small>/30</small>
                        </b>
                      </div>
                    );
                  })}
                </div>
                {hasBonusOrPriority && preview.length > 0 && (
                  <p
                    className="sc-source-note"
                    title="Công thức: Điểm ưu tiên thực nhận = ((30 - Tổng điểm) / 7,5) × Mức ưu tiên khi tổng điểm ≥ 22,5 (Quy chế tuyển sinh ĐH Bộ GD&ĐT)."
                  >
                    <Info size={12} />
                    <span>
                      Điểm sau ưu tiên áp dụng công thức giảm tuyến tính từ 22,5/30 theo Quy chế
                      tuyển sinh ĐH (Bộ GD&amp;ĐT).
                    </span>
                  </p>
                )}
              </>
            ) : (
              <Empty title="Chưa có tổ hợp">Chọn đủ 4 môn và nhập điểm.</Empty>
            )}
          </section>
        </div>

        <details className="panel other-exams" open={effectiveHb30 != null}>
          <summary>
            Học bạ THPT{' '}
            <span>
              {effectiveHb30 != null ? `${effectiveHb30}/30` : 'Tùy chọn · cho xét tổng hợp'}
            </span>
          </summary>
          <div className="other-exams-content">
            {selected.length > 0 && (
              <div className="subject-inputs">
                {selected.map((key) => (
                  <label key={`hb-${key}`}>
                    HB {subjects[key]}
                    <input
                      type="number"
                      min="0"
                      max="10"
                      step="0.01"
                      value={hbSubjects[key] ?? ''}
                      onChange={(e) => updateHbSubject(key, e.target.value)}
                      placeholder="/10"
                    />
                  </label>
                ))}
              </div>
            )}
            <div className="composite-optional-inputs">
              <label>
                Tổng học bạ 3 môn (/30)
                {hbAutoTotal != null && hb30 === '' ? ` · Tự tính: ${hbAutoTotal}` : ''}
                <input
                  type="number"
                  min="0"
                  max="30"
                  step="0.1"
                  value={hb30}
                  onChange={(e) => updateCompositeExtra(e.target.value, dgnlMath)}
                  placeholder={hbAutoTotal != null ? String(hbAutoTotal) : 'VD: 26.4'}
                />
              </label>
              <label>
                Toán ĐGNL ĐHQG-HCM (/300 · HCMUT)
                <input
                  type="number"
                  min="0"
                  max="300"
                  step="1"
                  value={dgnlMath}
                  onChange={(e) => updateCompositeExtra(hb30, e.target.value)}
                  placeholder="VD: 230"
                />
              </label>
            </div>
          </div>
        </details>

        <details
          className="panel other-exams"
          open={!useThpt || dgnl !== '' || Object.values(extra).some((v) => v !== '')}
        >
          <summary>
            Kỳ thi khác <span>ĐGNL · V-SAT · H-SCA · HSA · TSA · SAT</span>
          </summary>
          <div className="other-exams-content">
            <div className="other-exam-inputs">
              <label>
                ĐGNL ĐHQG-HCM (/1200)
                <input
                  type="number"
                  min="0"
                  max="1200"
                  step="0.01"
                  value={dgnl}
                  onChange={(e) => {
                    setDgnl(e.target.value);
                    setError('');
                  }}
                  placeholder="Chưa có"
                />
              </label>
              {Object.entries(otherExams).map(([key, exam]) => (
                <label key={key}>
                  {exam.label} (/{exam.scale})
                  <input
                    type="number"
                    min="0"
                    max={exam.scale}
                    step="0.01"
                    value={extra[key]}
                    onChange={(e) => {
                      setExtra((v) => ({ ...v, [key]: e.target.value }));
                      setError('');
                    }}
                    placeholder="Chưa có"
                  />
                </label>
              ))}
            </div>
          </div>
        </details>

        <details className="panel other-exams" open={filledAptitudeCount > 0}>
          <summary>
            Năng khiếu &amp; Đánh giá riêng{' '}
            <span>
              {filledAptitudeCount > 0
                ? `Đã nhập ${filledAptitudeCount}/6 kỳ thi`
                : '6 nhóm · Vẽ, Mầm non, TDTT, Nhạc, Sân khấu, Công an'}
            </span>
          </summary>
          <div className="other-exams-content">
            <div className="other-exam-inputs">
              {APTITUDE_EXAMS.map((exam) => (
                <label key={exam.id}>
                  {exam.label} (/{exam.scale})
                  <input
                    type="number"
                    min="0"
                    max={exam.scale}
                    step="0.25"
                    value={aptitude[exam.id] ?? ''}
                    onChange={(e) => updateAptitude(exam.id, e.target.value)}
                    placeholder={exam.placeholder}
                  />
                  <small className="caption">{exam.policyNote}</small>
                </label>
              ))}
            </div>
          </div>
        </details>

        <AdmissionExtras value={extras} onChange={setExtras} />
        <ErrorMessage>{error}</ErrorMessage>

        <div className="button-row sc-action-row">
          <Button type="submit" className="primary" busy={busy}>
            <Save size={16} />
            Lưu hồ sơ
          </Button>
          {isDiscoverFlow ? (
            admissionProfileReady(scores) && (
              <Link to="suggestions?mode=holland" className="button primary">
                <Sparkles size={15} /> Xem gợi ý <ArrowRight size={15} />
              </Link>
            )
          ) : (
            <>
              {selectedMajors.length > 0 && admissionProfileReady(scores) ? (
                <Link to="suggestions?mode=majors" className="button primary">
                  <Sparkles size={15} /> Gợi ý trường <ArrowRight size={15} />
                </Link>
              ) : (
                !selectedMajors.length && (
                  <Link to="explore" className="button">
                    Chọn ngành <ArrowRight size={15} />
                  </Link>
                )
              )}
              {results.length > 0 && admissionProfileReady(scores) && (
                <Link to="suggestions?mode=holland" className="button">
                  Gợi ý Holland
                </Link>
              )}
            </>
          )}
          {hasUnsavedChanges && (
            <span className="sc-dirty-pill" role="status">
              <span className="sc-dirty-dot" />
              Có thay đổi chưa lưu
            </span>
          )}
          {hasUnsavedChanges && saved?.confirmed && (
            <button type="button" className="sc-reset-btn" onClick={resetUnsaved}>
              <RotateCcw size={13} /> Hoàn tác
            </button>
          )}
        </div>
      </form>

      {(preview.length > 0 || dgnl !== '') && (
        <details className="panel other-exams composite-estimate-panel">
          <summary>
            <span className="sc-summary-title">
              <Calculator size={16} /> Điểm xét tuyển tổng hợp theo trường
            </span>
            <span className={`sc-ready-counter ${readyCompositeCount > 0 ? 'has-ready' : ''}`}>
              Sẵn sàng {readyCompositeCount}/{compositeEstimates.length} trường
            </span>
          </summary>
          <div className="other-exams-content">
            <div className="composite-grid">
              {sortedComposite.map((item) => (
                <article
                  key={item.schoolId}
                  className={`composite-card ${item.ready ? 'ready' : 'pending'}`}
                >
                  <div className="composite-card-top">
                    <Link
                      to={`school?id=${encodeURIComponent(item.schoolId)}`}
                      className={`school-badge school-${item.schoolId}`}
                    >
                      {item.schoolId}
                    </Link>
                    <a className="source-link" href={item.source} target="_blank" rel="noreferrer">
                      Nguồn <ExternalLink size={12} />
                    </a>
                  </div>
                  <h3>{item.schoolName}</h3>
                  {item.ready ? (
                    <>
                      <div className="composite-score-row">
                        <strong>
                          {item.total.toFixed(2)}
                          <span>/{item.scale}</span>
                        </strong>
                        {item.total30 != null && <small>≈ {item.total30.toFixed(2)}/30</small>}
                      </div>
                      {item.branch && <p className="sc-composite-branch">{item.branch}</p>}
                      <p className="caption">{item.breakdown}</p>
                    </>
                  ) : (
                    <span className="sc-missing-pill" title={item.missing}>
                      {getCompositeMissingPill(item, compositeInputFlags)}
                    </span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </details>
      )}
    </>
  );
}

export function Profile() {
  const { user, setUser, notify, demoMode } = useApp();
  const [busy, setBusy] = useState(false);
  const [passwordBusy, setPasswordBusy] = useState(false);
  const [error, setError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      setUser(demoMode ? { ...user, ...body } : await api('/me', 'PUT', body));
      notify('Đã cập nhật hồ sơ.');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function changePassword(e) {
    e.preventDefault();
    if (demoMode) {
      setPasswordError('Tài khoản dùng thử không hỗ trợ đổi mật khẩu. Hãy tạo tài khoản thật.');
      return;
    }
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    setPasswordError('');
    if (body.newPassword !== body.confirm) {
      setPasswordError('Mật khẩu xác nhận chưa khớp.');
      return;
    }
    setPasswordBusy(true);
    try {
      await api('/me/password', 'PUT', body);
      form.reset();
      notify('Đã đổi mật khẩu. Các phiên đăng nhập cũ đã kết thúc.');
    } catch (err) {
      setPasswordError(err.message);
    } finally {
      setPasswordBusy(false);
    }
  }

  return (
    <>
      <PageTitle title="Tài khoản">Cập nhật thông tin cá nhân và mật khẩu.</PageTitle>
      <div className="dashboard-columns">
        <section className="panel">
          <div className="profile-heading">
            <span className="avatar big">{user.name.trim()[0].toUpperCase()}</span>
            <div>
              <h2>{user.name}</h2>
              <p className="muted">{user.email}</p>
            </div>
          </div>
          <form onSubmit={save}>
            <label>
              Họ và tên
              <input name="name" required minLength={2} maxLength={80} defaultValue={user.name} />
            </label>
            <label>
              Trường THPT
              <input
                name="school"
                maxLength={120}
                defaultValue={user.school}
                placeholder="Tên trường bạn đang học"
              />
            </label>
            <label>
              Lớp
              <select name="grade" defaultValue={user.grade}>
                <option value="10">Lớp 10</option>
                <option value="11">Lớp 11</option>
                <option value="12">Lớp 12</option>
                <option value="other">Đã tốt nghiệp / khác</option>
              </select>
            </label>
            <ErrorMessage>{error}</ErrorMessage>
            <Button className="primary" busy={busy}>
              <UserRound size={17} /> Cập nhật hồ sơ
            </Button>
          </form>
        </section>
        <section className="panel">
          <h2>
            <ShieldCheck size={22} /> Đổi mật khẩu
          </h2>
          <p className="muted">Mật khẩu tối thiểu 8 ký tự, tối đa 128 ký tự.</p>
          <form onSubmit={changePassword}>
            <label>
              Mật khẩu hiện tại
              <input
                type="password"
                name="currentPassword"
                required
                autoComplete="current-password"
                maxLength={128}
              />
            </label>
            <label>
              Mật khẩu mới
              <input
                type="password"
                name="newPassword"
                required
                minLength={8}
                maxLength={128}
                autoComplete="new-password"
              />
            </label>
            <label>
              Nhập lại mật khẩu mới
              <input
                type="password"
                name="confirm"
                required
                minLength={8}
                maxLength={128}
                autoComplete="new-password"
              />
            </label>
            <ErrorMessage>{passwordError}</ErrorMessage>
            <Button busy={passwordBusy}>Đổi mật khẩu</Button>
          </form>
        </section>
      </div>
    </>
  );
}
