import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckSquare,
  ChevronDown,
  GitCompareArrows,
  RotateCcw,
  Search,
  Square,
  TrendingUp,
  UserRound,
  X,
} from 'lucide-react';
import { useApp } from './context';
import { normalize } from './api';
import {
  Button,
  Empty,
  Link,
  MajorDetail,
  SchoolDetail,
  TuitionSummary,
} from './components';
import { admissionProfileReady } from '../shared/admission-profile.mjs';
import {
  AREA_FILTER_CHIPS,
  POLICY_TAG_OPTIONS,
  estimateCombinationPercentile,
  matchesPolicyFilter,
} from '../shared/score-percentiles.mjs';
import {
  SUGGESTION_METHOD_DEFAULTS,
  TIER_META,
  buildCompositeMapForSuggestions,
  getRecommendedHollandFields,
  getSmartSuggestions,
} from '../shared/smart-suggestions.mjs';
import { isSeparateOrAptitudeProgram } from '../shared/aptitude-exams.mjs';
import './smart-suggestions.css';
import './schools-opt.css';

const fmt = (v, d = 2) => Number(v).toLocaleString('vi-VN', { minimumFractionDigits: 0, maximumFractionDigits: d });

function formatDiff(diff) {
  const abs = Math.abs(diff);
  if (abs < 0.01) return 'Bằng chuẩn';
  return diff < 0 ? `Thiếu ${fmt(abs)}đ` : `Dư +${fmt(abs)}đ`;
}

function tierForDiff30(diff30) {
  if (diff30 < -0.5) return 'reach';
  if (diff30 <= 0.5) return 'match';
  return 'safe';
}

function AltMethodsPill({ primaryMatch, otherMatches = [], majorName }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, [open]);

  if (!primaryMatch || !otherMatches.length) return null;

  const sortedOthers = [...otherMatches].sort((a, b) => (b.diff30 ?? 0) - (a.diff30 ?? 0));
  const bestOther = sortedOthers[0];
  const hasBetter = bestOther && (bestOther.diff30 ?? -99) > (primaryMatch.diff30 ?? -99) + 0.05;

  const hoverTitle = sortedOthers
    .map((m) => `${m.methodName}: ${formatDiff(m.diff)} (${fmt(m.studentScore)}/${fmt(m.cutoff)})`)
    .join(' · ');

  const rows = [
    { ...primaryMatch, isPrimary: true },
    ...sortedOthers.map((m) => ({
      ...m,
      isPrimary: false,
      strongerBy: (m.diff30 ?? -99) - (primaryMatch.diff30 ?? -99),
    })),
  ];

  return (
    <div className="ss-alt-wrap" ref={wrapRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`ss-alt-pill ${hasBetter ? 'has-better' : ''}`}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={`Xem nhanh khác biệt ${otherMatches.length} phương thức khác cho ${majorName}`}
        title={hoverTitle}
        onClick={() => setOpen((v) => !v)}
      >
        {hasBetter && <TrendingUp size={11} aria-hidden="true" />}
        <span>+{otherMatches.length} PT</span>
      </button>

      {open && (
        <div
          className="ss-alt-popover"
          role="dialog"
          aria-label={`So sánh nhanh phương thức xét tuyển ngành ${majorName}`}
        >
          <div className="ss-alt-pop-head">
            <strong>So sánh nhanh các phương thức</strong>
            <button
              type="button"
              className="ss-alt-close"
              aria-label="Đóng so sánh phương thức"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
            >
              <X size={14} />
            </button>
          </div>
          <div className="ss-alt-list">
            {rows.map((m, idx) => {
              const isStronger = !m.isPrimary && m.strongerBy > 0.05;
              const rowTier = tierForDiff30(m.diff30 ?? 0);
              return (
                <div
                  key={`${m.method}-${m.comboCode}-${idx}`}
                  className={`ss-alt-item ${m.isPrimary ? 'is-primary' : ''} ${isStronger ? 'is-stronger' : ''}`}
                >
                  <div className="ss-alt-left">
                    <span className="ss-alt-name">
                      <span>{m.methodName}</span>
                      {m.isPrimary && <span className="ss-alt-badge primary-tag">Đang xếp</span>}
                      {isStronger && (
                        <span className="ss-alt-badge">Lợi thế +{fmt(m.strongerBy, 1)}đ/30</span>
                      )}
                    </span>
                    <span className="ss-alt-sub">
                      {fmt(m.studentScore)} / {fmt(m.cutoff)} ({m.comboCode}) · /{m.scale}
                    </span>
                  </div>
                  <div className="ss-alt-right">
                    <span className={`ss-alt-diff tier-${rowTier}`}>{formatDiff(m.diff)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function AreaTypePopover({ areas, setAreas, schoolType, setSchoolType, eduLevel, setEduLevel }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, [open]);

  function toggleArea(id) {
    setAreas((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  const activeLabels = [
    ...areas.map((id) => AREA_FILTER_CHIPS.find((c) => c.id === id)?.label).filter(Boolean),
    schoolType === 'public' ? 'Công lập' : schoolType === 'private' ? 'Tư thục' : null,
    eduLevel === 'university' ? 'Đại học' : eduLevel === 'college' ? 'Cao đẳng' : null,
  ].filter(Boolean);

  const buttonText =
    activeLabels.length === 0
      ? 'Khu vực & Trường'
      : activeLabels.length <= 2
        ? activeLabels.join(', ')
        : `${activeLabels[0]} +${activeLabels.length - 1}`;

  return (
    <div className="ss-popover-wrap" ref={ref}>
      <button
        ref={triggerRef}
        type="button"
        className={`ss-popover-trigger ${activeLabels.length ? 'active' : ''}`}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Lọc khu vực và loại trường"
        onClick={() => setOpen((v) => !v)}
      >
        <span>{buttonText}</span>
        <ChevronDown size={14} />
      </button>

      {open && (
        <div className="ss-popover-menu" role="dialog" aria-label="Lọc khu vực và loại trường">
          <div className="ss-pop-section">
            <div className="ss-pop-label">Khu vực (chọn nhiều)</div>
            <div className="ss-pop-chips">
              {AREA_FILTER_CHIPS.map((chip) => {
                const active = areas.includes(chip.id);
                return (
                  <button
                    key={chip.id}
                    type="button"
                    aria-pressed={active}
                    className={`ss-area-chip ${active ? 'active' : ''}`}
                    onClick={() => toggleArea(chip.id)}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ss-pop-section">
            <div className="ss-pop-label">Loại trường</div>
            <div className="ss-pop-chips">
              {[
                ['', 'Tất cả'],
                ['public', 'Công lập'],
                ['private', 'Tư thục'],
              ].map(([val, label]) => (
                <button
                  key={val || 'all'}
                  type="button"
                  aria-pressed={schoolType === val}
                  className={`ss-area-chip ${schoolType === val ? 'active' : ''}`}
                  onClick={() => setSchoolType(val)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="ss-pop-section">
            <div className="ss-pop-label">Bậc đào tạo</div>
            <div className="ss-pop-chips">
              {[
                ['', 'Tất cả'],
                ['university', 'Đại học'],
                ['college', 'Cao đẳng'],
              ].map(([val, label]) => (
                <button
                  key={val || 'all'}
                  type="button"
                  aria-pressed={eduLevel === val}
                  className={`ss-area-chip ${eduLevel === val ? 'active' : ''}`}
                  onClick={() => setEduLevel(val)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {activeLabels.length > 0 && (
            <div className="ss-pop-foot">
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  setAreas([]);
                  setSchoolType('');
                  setEduLevel('');
                }}
              >
                Xóa bộ lọc
              </button>
              <Button type="button" className="primary" onClick={() => setOpen(false)}>
                Xong
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function PolicyMultiPopover({ selectedPolicies, setSelectedPolicies, policyCounts = {} }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, [open]);

  function toggleTag(id) {
    setSelectedPolicies((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  const activeNames = selectedPolicies
    .map((id) => POLICY_TAG_OPTIONS.find((o) => o.id === id)?.label)
    .filter(Boolean);

  const label =
    activeNames.length === 0
      ? 'Chính sách ngành'
      : activeNames.length === 1
        ? activeNames[0]
        : `${activeNames[0]} +${activeNames.length - 1}`;

  return (
    <div className="ss-popover-wrap" ref={ref}>
      <button
        ref={triggerRef}
        type="button"
        className={`ss-popover-trigger ${activeNames.length ? 'active' : ''}`}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Lọc chính sách ngành"
        onClick={() => setOpen((v) => !v)}
      >
        <span>{label}</span>
        <ChevronDown size={14} />
      </button>

      {open && (
        <div className="ss-popover-menu" role="dialog" aria-label="Chọn nhiều nhóm chính sách ngành">
          <div className="ss-pop-section">
            <div className="ss-pop-label">Chọn 1 hoặc nhiều nhóm</div>
            <div className="ss-pop-checklist">
              {POLICY_TAG_OPTIONS.map((opt) => {
                const checked = selectedPolicies.includes(opt.id);
                const count = policyCounts[opt.id] ?? 0;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={checked}
                    className={`ss-pop-checkrow ${checked ? 'active' : ''}`}
                    onClick={() => toggleTag(opt.id)}
                  >
                    <span className={`ug-row-checkbox ${checked ? 'checked' : ''}`}>
                      {checked && <Check size={12} />}
                    </span>
                    <span className="ss-pop-checkcopy">
                      <strong>{opt.label}</strong>
                      <small>{opt.sub}</small>
                    </span>
                    <span className="ss-pop-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {selectedPolicies.length > 0 && (
            <div className="ss-pop-foot">
              <button type="button" className="text-link" onClick={() => setSelectedPolicies([])}>
                Bỏ chọn
              </button>
              <Button type="button" className="primary" onClick={() => setOpen(false)}>
                Xong
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function SmartSuggestions({ params = new URLSearchParams() }) {
  const {
    user,
    catalog,
    results,
    scores,
    selectedMajors,
    wishes,
    compare,
    toggleWish,
    toggleCompare,
    addWishesInOrder,
    notify,
  } = useApp();

  const latestHolland = results[0] || null;
  const hasScores = admissionProfileReady(scores);
  const urlMode = params?.get('mode');

  // Auto-resolve source cleanly without forcing a confusing 2-tab switch:
  // If user chose majors in Step 2 -> use them; otherwise auto-use Holland top fields.
  const effectiveMode =
    urlMode === 'holland' && latestHolland
      ? 'holland'
      : selectedMajors.length > 0
        ? 'majors'
        : 'holland';

  const [method, setMethod] = useState('all');
  const [aboveText, setAboveText] = useState(String(SUGGESTION_METHOD_DEFAULTS.all.above));
  const [belowText, setBelowText] = useState(String(SUGGESTION_METHOD_DEFAULTS.all.below));
  const aboveTol = aboveText === '' ? 0 : Math.max(0, Number(aboveText) || 0);
  const belowTol = belowText === '' ? 0 : Math.max(0, Number(belowText) || 0);
  const [areas, setAreas] = useState([]);
  const [schoolType, setSchoolType] = useState('');
  const [eduLevel, setEduLevel] = useState('');
  const [budget, setBudget] = useState('');
  const [selectedPolicies, setSelectedPolicies] = useState([]);
  const [tierFilter, setTierFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(25);
  const [pickedIds, setPickedIds] = useState([]);
  const [savingBulk, setSavingBulk] = useState(false);
  const [detailMajor, setDetailMajor] = useState(null);
  const [detailSchool, setDetailSchool] = useState(null);

  const { defaultFieldIds } = useMemo(
    () => getRecommendedHollandFields(latestHolland?.scores || null, { majors: catalog.majors }),
    [latestHolland, catalog.majors],
  );

  const topCombo = useMemo(() => {
    const list = scores?.combinations || [];
    return list.length ? list.reduce((a, b) => (b.total > a.total ? b : a)) : null;
  }, [scores]);
  const topPct = useMemo(
    () => (topCombo ? estimateCombinationPercentile(topCombo.code, topCombo.total) : null),
    [topCombo],
  );

  const savedCompositeExtra = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem(`unigate-composite-extra-${user?.id || 'guest'}`) || '{}');
    } catch {
      return {};
    }
  }, [user?.id, scores]);

  const derivedHb30 = useMemo(() => {
    if (savedCompositeExtra.hb30 !== '' && savedCompositeExtra.hb30 != null && Number.isFinite(Number(savedCompositeExtra.hb30))) {
      return Number(savedCompositeExtra.hb30);
    }
    const vals = Object.values(savedCompositeExtra.hbSubjects || {})
      .map(Number)
      .filter((v) => Number.isFinite(v) && v > 0);
    if (vals.length >= 3) {
      return Math.round(vals.sort((a, b) => b - a).slice(0, 3).reduce((s, v) => s + v, 0) * 100) / 100;
    }
    return null;
  }, [savedCompositeExtra]);

  const dgnlMath = savedCompositeExtra.dgnlMath !== '' && savedCompositeExtra.dgnlMath != null
    ? Number(savedCompositeExtra.dgnlMath)
    : null;

  const aptitudeScores = savedCompositeExtra.aptitude || {};

  const compositeBundle = useMemo(
    () => buildCompositeMapForSuggestions(scores, { includePriority: true, gpa30: derivedHb30, dgnlMath }),
    [scores, derivedHb30, dgnlMath],
  );

  const schoolFilters = useMemo(
    () => ({ area: '', system: '', type: schoolType, level: eduLevel }),
    [schoolType, eduLevel],
  );

  const baseSuggestionResult = useMemo(
    () =>
      getSmartSuggestions({
        majors: catalog.majors,
        universities: catalog.universities,
        hollandScores: latestHolland?.scores || null,
        scores,
        compositeMap: compositeBundle.map,
        gpa30: derivedHb30,
        aptitudeScores,
        mode: effectiveMode,
        selectedMajors,
        method,
        aboveTolerance: aboveTol,
        belowTolerance: belowTol,
        includePriority: true,
        selectedFields: defaultFieldIds,
        schoolFilters,
        areas,
        policyFilter: [],
        budget,
        search,
        normalizeText: normalize,
      }),
    [
      catalog,
      latestHolland,
      scores,
      compositeBundle.map,
      derivedHb30,
      aptitudeScores,
      effectiveMode,
      selectedMajors,
      method,
      aboveTol,
      belowTol,
      defaultFieldIds,
      schoolFilters,
      areas,
      budget,
      search,
    ],
  );

  const trueSeparateAptitude = useMemo(
    () =>
      (baseSuggestionResult.separateItems || []).filter((item) =>
        isSeparateOrAptitudeProgram(item.major, item.university),
      ),
    [baseSuggestionResult.separateItems],
  );

  const policyCounts = useMemo(() => {
    const counts = { stem: 0, 'teacher-free': 0, 'exempt-100': 0, 'reduce-70': 0, 'separate-aptitude': 0 };
    for (const item of baseSuggestionResult.items) {
      for (const id of ['stem', 'teacher-free', 'exempt-100', 'reduce-70']) {
        if (matchesPolicyFilter(item.major, item.university, [id])) counts[id]++;
      }
    }
    // Count eligible college programs that will be promoted when reduce-70 is chosen
    for (const item of baseSuggestionResult.separateItems || []) {
      if (item.collegeEligibility?.eligible && matchesPolicyFilter(item.major, item.university, ['reduce-70'])) {
        counts['reduce-70']++;
      }
    }
    counts['separate-aptitude'] = trueSeparateAptitude.length;
    return counts;
  }, [baseSuggestionResult, trueSeparateAptitude]);

  const suggestionResult = useMemo(() => {
    if (!selectedPolicies.length) return baseSuggestionResult;
    const includeSeparate = selectedPolicies.includes('separate-aptitude');
    const regularPolicies = selectedPolicies.filter((p) => p !== 'separate-aptitude');

    const filtered = regularPolicies.length
      ? baseSuggestionResult.items.filter((item) => matchesPolicyFilter(item.major, item.university, regularPolicies))
      : [];

    const promoteColleges = regularPolicies.includes('reduce-70') || eduLevel === 'college';
    const promoted = [];
    if (promoteColleges) {
      const matchedSeparate = (baseSuggestionResult.separateItems || []).filter((item) =>
        matchesPolicyFilter(item.major, item.university, regularPolicies.length ? regularPolicies : ['reduce-70']),
      );
      for (const item of matchedSeparate) {
        if (item.collegeEligibility?.eligible) {
          const ce = item.collegeEligibility;
          promoted.push({
            major: item.major,
            university: item.university,
            fit: item.fit,
            tier: 'safe',
            policy: item.policy,
            primaryMatch: {
              method: 'college-graduation',
              methodName: ce.methodName,
              year: 2026,
              comboCode: ce.comboCode,
              studentScore: ce.studentScore,
              cutoff: ce.threshold,
              scale: 30,
              diff: ce.diff,
              diff30: ce.diff,
              cutoff30: ce.threshold,
              inRange: true,
              isCollegeFloor: true,
              eligible: true,
              hasFailingSubject: false,
            },
            otherMatches: [],
            diff30: ce.diff,
            cutoff30: ce.threshold,
          });
        }
      }
    }

    const separateAsRows = includeSeparate
      ? trueSeparateAptitude
          .filter((item) => !regularPolicies.length || matchesPolicyFilter(item.major, item.university, regularPolicies))
          .map((item) => ({
            major: item.major,
            university: item.university,
            fit: item.fit,
            tier: 'separate',
            policy: item.policy,
            isSeparateRow: true,
            routeLabel: item.routeLabel,
            studentAptitudeScore: item.studentAptitudeScore,
            examMeta: item.examMeta,
            primaryMatch: null,
          }))
      : [];

    const combinedItems = [...filtered, ...promoted, ...separateAsRows];
    return {
      ...baseSuggestionResult,
      items: combinedItems,
      counts: {
        ...baseSuggestionResult.counts,
        total: combinedItems.length,
        reach: combinedItems.filter((i) => i.tier === 'reach').length,
        match: combinedItems.filter((i) => i.tier === 'match').length,
        safe: combinedItems.filter((i) => i.tier === 'safe').length,
      },
    };
  }, [baseSuggestionResult, selectedPolicies, eduLevel, trueSeparateAptitude]);

  useEffect(() => {
    setVisibleCount(25);
  }, [effectiveMode, method, aboveTol, belowTol, selectedMajors, schoolType, eduLevel, areas, selectedPolicies, budget, search, tierFilter]);

  const visibleItems = useMemo(
    () => (tierFilter === 'all' ? suggestionResult.items : suggestionResult.items.filter((i) => i.tier === tierFilter)),
    [suggestionResult.items, tierFilter],
  );

  const methodMeta = SUGGESTION_METHOD_DEFAULTS[method] || SUGGESTION_METHOD_DEFAULTS.all;

  const hasActiveFilters = Boolean(
    method !== 'all' ||
    aboveTol !== SUGGESTION_METHOD_DEFAULTS.all.above ||
    belowTol !== SUGGESTION_METHOD_DEFAULTS.all.below ||
    areas.length > 0 ||
    schoolType ||
    eduLevel ||
    budget ||
    selectedPolicies.length > 0 ||
    search.trim() ||
    tierFilter !== 'all',
  );

  function resetAllFilters() {
    setMethod('all');
    setAboveText(String(SUGGESTION_METHOD_DEFAULTS.all.above));
    setBelowText(String(SUGGESTION_METHOD_DEFAULTS.all.below));
    setAreas([]);
    setSchoolType('');
    setEduLevel('');
    setBudget('');
    setSelectedPolicies([]);
    setSearch('');
    setTierFilter('all');
  }

  function switchMethod(next) {
    const meta = SUGGESTION_METHOD_DEFAULTS[next] || SUGGESTION_METHOD_DEFAULTS.all;
    setMethod(next);
    setAboveText(String(meta.above));
    setBelowText(String(meta.below));
  }

  function cleanTolInput(raw) {
    if (raw === '') return '';
    return raw.replace(/^0+(?=\d)/, '');
  }

  function togglePick(id) {
    setPickedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  async function savePickedToWishes() {
    if (!pickedIds.length || savingBulk) return;
    const orderedIds = suggestionResult.items.map((i) => i.major.id).filter((id) => pickedIds.includes(id));
    if (!orderedIds.length) return;
    setSavingBulk(true);
    try {
      await addWishesInOrder(orderedIds);
      setPickedIds([]);
    } catch (e) {
      notify(e.message, 'error');
    } finally {
      setSavingBulk(false);
    }
  }

  if (!selectedMajors.length && !latestHolland) {
    return (
      <div className="ss-clean">
        <div className="ss-head"><h1>Gợi ý trường</h1></div>
        <Empty
          title="Chưa chọn ngành hoặc làm Holland"
          action={
            <div className="button-row" style={{ justifyContent: 'center' }}>
              <Link to="explore" className="button primary"><BookOpen size={15} /> Chọn ngành</Link>
              <Link to="holland" className="button">Làm Holland</Link>
            </div>
          }
        >
          Chọn ngành bạn thích (hoặc làm Holland) trước khi xem gợi ý trường.
        </Empty>
      </div>
    );
  }

  if (!hasScores) {
    return (
      <div className="ss-clean">
        <div className="ss-head"><h1>Gợi ý trường</h1></div>
        <Empty
          title="Chưa có điểm thi"
          action={
            <Link to="admission-scores" className="button primary">
              <UserRound size={15} /> Nhập điểm <ArrowRight size={15} />
            </Link>
          }
        >
          Nhập điểm để xếp danh sách trường từ trên xuống.
        </Empty>
      </div>
    );
  }

  return (
    <div className="ss-clean">
      {/* Row 1: Crisp Title + Context Summary + Save Action */}
      <header className="ss-head">
        <div className="ss-head-left">
          <h1>Gợi ý trường</h1>
          <span className="ss-context-meta">
            {effectiveMode === 'majors' ? (
              <>
                {selectedMajors.length} ngành đã chọn · <Link to="explore" className="text-link">Đổi</Link>
              </>
            ) : (
              <>
                Top nhóm hợp {latestHolland?.code} · <Link to="explore" className="text-link">Tự chọn</Link>
              </>
            )}
          </span>
          {topPct && (
            <Link to="admission-scores" className="ug-inline-pct" title="Xem chi tiết phân vị điểm">
              {topCombo.code} {topCombo.total.toFixed(2)} · <strong>Top {topPct.topPercent}%</strong>
            </Link>
          )}
        </div>

        <div className="ss-head-right">
          {pickedIds.length > 0 ? (
            <>
              <Button type="button" onClick={() => setPickedIds([])}>Hủy</Button>
              <Button type="button" className="primary" busy={savingBulk} onClick={savePickedToWishes}>
                <Bookmark size={14} /> Lưu {pickedIds.length} NV
              </Button>
            </>
          ) : (
            visibleItems.length > 0 && (
              <Button type="button" onClick={() => setPickedIds(visibleItems.slice(0, 5).map((i) => i.major.id))}>
                <CheckSquare size={14} /> Chọn top {Math.min(5, visibleItems.length)}
              </Button>
            )
          )}
        </div>
      </header>

      {/* Row 2: ONE Single Clean Filter Row (Zero duplicate controls!) */}
      <div className="ss-single-bar">
        <select aria-label="Phương thức xét tuyển" value={method} onChange={(e) => switchMethod(e.target.value)}>
          <option value="all">Tất cả PT</option>
          <option value="thpt">THPT (/30)</option>
          <option value="dgnl">ĐGNL HCM (/1200)</option>
          <option value="vsat">V-SAT (/450)</option>
          <option value="hsca">H-SCA · Sư phạm (/30)</option>
          <option value="composite">Tổng hợp (/100)</option>
          <option value="transcript">Học bạ (/30 · xem riêng)</option>
          <option value="aptitude">Năng khiếu (/30)</option>
        </select>

        <div className="ss-xy-combined" title="Khoảng sai số: chỉ hiện ngành cao hơn điểm bạn tối đa x và thấp hơn tối đa y">
          <span>+</span>
          <input
            type="number"
            min="0"
            max={methodMeta.max}
            step={methodMeta.step}
            aria-label="Sai số x cao hơn điểm của bạn"
            value={aboveText}
            onChange={(e) => setAboveText(cleanTolInput(e.target.value))}
          />
          <span className="ss-xy-sep">/</span>
          <span>−</span>
          <input
            type="number"
            min="0"
            max={methodMeta.max}
            step={methodMeta.step}
            aria-label="Sai số y thấp hơn điểm của bạn"
            value={belowText}
            onChange={(e) => setBelowText(cleanTolInput(e.target.value))}
          />
          <small>đ</small>
        </div>

        <select aria-label="Học phí tối đa" value={budget} onChange={(e) => setBudget(e.target.value)}>
          <option value="">Mọi học phí</option>
          {[30, 45, 60, 75].map((n) => (
            <option key={n} value={n}>≤ {n} tr/năm</option>
          ))}
        </select>

        <AreaTypePopover
          areas={areas}
          setAreas={setAreas}
          schoolType={schoolType}
          setSchoolType={setSchoolType}
          eduLevel={eduLevel}
          setEduLevel={setEduLevel}
        />

        <PolicyMultiPopover
          selectedPolicies={selectedPolicies}
          setSelectedPolicies={setSelectedPolicies}
          policyCounts={policyCounts}
        />

        <div className="search-input ss-mini-search">
          <Search size={14} />
          <input
            placeholder="Tìm trường…"
            aria-label="Tìm trường hoặc ngành"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className="ss-reset-chip"
            aria-label="Đặt lại toàn bộ bộ lọc"
            onClick={resetAllFilters}
          >
            <RotateCcw size={13} /> Đặt lại
          </button>
        )}
      </div>

      {/* Subtle Tier Filter Line */}
      <div className="ss-tier-strip" role="tablist" aria-label="Lọc theo mức độ">
        {[
          ['all', 'Tất cả', suggestionResult.counts.total],
          ['reach', 'Vươn tới', suggestionResult.counts.reach],
          ['match', 'Vừa sức', suggestionResult.counts.match],
          ['safe', 'An toàn', suggestionResult.counts.safe],
        ].map(([key, label, count]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tierFilter === key}
            className={`ss-tier-link tier-${key} ${tierFilter === key ? 'active' : ''}`}
            onClick={() => setTierFilter(key)}
          >
            {label} <span>{count}</span>
          </button>
        ))}
      </div>

      {/* Ranked Results */}
      {visibleItems.length > 0 ? (
        <section className="ss-list" aria-label="Danh sách gợi ý xếp theo điểm">
          {visibleItems.slice(0, visibleCount).map((item, idx) => {
            const { major, university, tier, policy, primaryMatch, otherMatches = [], isSeparateRow, routeLabel, studentAptitudeScore, examMeta } = item;
            const tierInfo = TIER_META[tier];
            const isSaved = wishes.some((w) => w.majorId === major.id);
            const isCompared = compare.includes(major.id);
            const isPicked = pickedIds.includes(major.id);

            return (
              <article key={major.id} className={`ss-row ${isSeparateRow ? 'tier-separate' : `tier-${tier}`} ${isPicked ? 'picked' : ''}`}>
                <div className="ss-row-rank">
                  <button
                    type="button"
                    className={`ss-pick-btn ${isPicked ? 'checked' : ''}`}
                    aria-label={`Chọn ${major.name}`}
                    onClick={() => togglePick(major.id)}
                  >
                    {isPicked ? <CheckSquare size={16} /> : <Square size={16} />}
                  </button>
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                </div>

                <div className="ss-row-info">
                  <div className="ss-row-title-line">
                    {isSeparateRow ? (
                      <span className="ss-route-badge">{routeLabel}</span>
                    ) : (
                      <span className={`ss-tier-badge tier-${tier}`}>{tierInfo.label}</span>
                    )}
                    <button type="button" className="ss-major-btn" onClick={() => setDetailMajor(major)}>
                      {major.name}
                    </button>
                    {policy?.tuitionSupport && (
                      <span className="ug-tag-policy" title={policy.tuitionSupport.detail}>
                        {policy.tuitionSupport.shortLabel}
                      </span>
                    )}
                    {policy?.isStem && !policy?.tuitionSupport && (
                      <span className="ug-tag-stem">STEM</span>
                    )}
                  </div>
                  <div className="ss-row-meta">
                    <button type="button" className="ss-school-btn" onClick={() => setDetailSchool(university)}>
                      <strong>{university.id}</strong> · {university.name}
                    </button>
                    <span>· {university.province}</span>
                    {policy?.tuitionSupport?.fullExempt ? (
                      <>
                        <span>·</span>
                        <span>0 đ/năm (Nhà nước hỗ trợ)</span>
                      </>
                    ) : major.tuition ? (
                      <>
                        <span>·</span>
                        <TuitionSummary major={major} />
                      </>
                    ) : null}
                  </div>
                </div>

                <div className="ss-row-score">
                  {isSeparateRow ? (
                    studentAptitudeScore != null ? (
                      <>
                        <strong className="ss-delta tier-safe">
                          {fmt(studentAptitudeScore)}/{examMeta?.scale || 10}
                        </strong>
                        <small>Chưa có điểm chuẩn trường</small>
                      </>
                    ) : (
                      <small>Xét tuyển riêng</small>
                    )
                  ) : primaryMatch.isCollegeFloor ? (
                    <>
                      <strong className={`ss-delta tier-${primaryMatch.eligible ? 'safe' : 'reach'}`}>
                        {primaryMatch.eligible
                          ? 'Đủ ĐK xét CĐ'
                          : primaryMatch.hasFailingSubject
                            ? 'Có môn liệt'
                            : 'Chưa đủ ĐK'}
                      </strong>
                      <small title={primaryMatch.methodName}>
                        {fmt(primaryMatch.studentScore)} / ≥ {fmt(primaryMatch.cutoff)} ({primaryMatch.comboCode})
                      </small>
                    </>
                  ) : (
                    <>
                      <div className="ss-score-top">
                        <strong className={`ss-delta tier-${tier}`}>{formatDiff(primaryMatch.diff)}</strong>
                        {otherMatches.length > 0 && (
                          <AltMethodsPill
                            primaryMatch={primaryMatch}
                            otherMatches={otherMatches}
                            majorName={major.name}
                          />
                        )}
                      </div>
                      <small title={primaryMatch.nonStandard ? primaryMatch.methodName : undefined}>
                        {fmt(primaryMatch.studentScore)} / {fmt(primaryMatch.cutoff)} ({primaryMatch.comboCode})
                      </small>
                    </>
                  )}
                </div>

                <div className="ss-row-actions">
                  <Button
                    type="button"
                    className={isSaved ? 'selected-button' : ''}
                    aria-pressed={isSaved}
                    onClick={() => toggleWish(major.id).catch((e) => notify(e.message, 'error'))}
                  >
                    {isSaved ? <><Check size={14} /> Đã lưu</> : <><Bookmark size={14} /> Lưu NV</>}
                  </Button>
                  <button
                    type="button"
                    className={`icon-button ${isCompared ? 'saved' : ''}`}
                    aria-label={`So sánh ${major.name}`}
                    title="So sánh"
                    onClick={() => toggleCompare(major.id)}
                  >
                    {isCompared ? <Check size={15} /> : <GitCompareArrows size={15} />}
                  </button>
                </div>
              </article>
            );
          })}

          {visibleItems.length > visibleCount && (
            <Button type="button" className="load-more-schools" onClick={() => setVisibleCount((c) => c + 25)}>
              Xem thêm ({visibleItems.length - visibleCount}) <ArrowRight size={15} />
            </Button>
          )}
        </section>
      ) : (
        <Empty
          title="Không có trường khớp điều kiện"
          action={
            <Button type="button" className="primary" onClick={resetAllFilters}>
              Đặt lại bộ lọc
            </Button>
          }
        >
          {suggestionResult.counts.outOfRange > 0
            ? `Có ${suggestionResult.counts.outOfRange} kết quả ngoài sai số [+${fmt(aboveTol)} / −${fmt(belowTol)}].`
            : 'Thử nới lỏng học phí, khu vực hoặc chính sách ngành.'}
        </Empty>
      )}

      {detailMajor && <MajorDetail major={detailMajor} onClose={() => setDetailMajor(null)} />}
      {detailSchool && <SchoolDetail university={detailSchool} onClose={() => setDetailSchool(null)} />}
    </div>
  );
}
