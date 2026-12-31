import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useApp } from './context';
import { normalize } from './api';
import {
  Button,
  ChoiceSteps,
  Empty,
  Link,
  MajorCard,
  MajorDetail,
  MoreInfo,
  PageTitle,
  SchoolDetail,
} from './components';
import SchoolFilters from './SchoolFilters';
import CombinationFilter from './CombinationFilter';
import {
  admissionMethodLabel,
  combinationScores,
  combinations as comboDictionary,
  emptySchoolFilters,
  fields,
  interestFit,
  matchesSchoolFilter,
  matchesSelectedMajor,
  partitionByAnnualTuition,
  schoolFiltersFromParams,
  schoolProgramGroups,
  sortMatchingSchools,
  subjects as subjectLabels,
} from '../shared/domain.mjs';
import {
  admissionProfileReady,
  admissionProgramGroups,
  availableStudentMethods,
  matchAdmissionProfile,
  profileCombinations,
} from '../shared/admission-profile.mjs';
import { normalizeAdmissionExtras } from '../shared/admission-extras.mjs';
import {
  PRIORITY_AREA_POINTS,
  PRIORITY_GROUP_POINTS,
  calculateCompositeEstimates,
  estimateBonusPointsFromExtras,
} from '../shared/admission-tools.mjs';
import { getSchoolAnnualTuitionSummary } from '../shared/school-tuition-ranges.mjs';
import { getTuitionPolicyInfo, matchesPolicyFilter } from '../shared/score-percentiles.mjs';
import './smart-suggestions.css';
import './schools-opt.css';

function isClearlyIncompatible(program, scores) {
  if (program.admissionMatch?.status === 'matched') return false;
  if (program.admissionMatch?.status === 'not-matched') return true;
  const studentCombos = profileCombinations(scores).map((c) => c.code);
  const studentMethods = availableStudentMethods(scores);
  const routes = [...(program.admissionMethods || []), ...(program.admissionScores || [])];
  const acceptsStudentNonThpt = studentMethods.some(
    (m) =>
      m !== 'thpt' &&
      routes.some(
        (r) =>
          r.method === m ||
          (m === 'dgnl' && ['composite', 'combined', 'combined-vact'].includes(r.method)),
      ),
  );
  const knownCodes = program.admissionCriteria?.combinations?.length
    ? program.admissionCriteria.combinations
    : program.combinations || [];
  if (knownCodes.length > 0 && !acceptsStudentNonThpt && studentCombos.length > 0) {
    const allStandard = knownCodes.every((code) => Boolean(comboDictionary[code]));
    const overlaps = knownCodes.some((code) => studentCombos.includes(code));
    if (allStandard && !overlaps) return true;
  }
  return false;
}

function schoolPolicyHighlights(programs, university) {
  const seen = new Map();
  let hasStem = false;
  for (const m of programs) {
    const info = getTuitionPolicyInfo(m, university);
    if (info.tuitionSupport && !seen.has(info.tuitionSupport.shortLabel)) {
      seen.set(info.tuitionSupport.shortLabel, info.tuitionSupport);
    }
    if (info.isStem) hasStem = true;
  }
  return { supports: [...seen.values()], hasStem };
}

export function ChooseUniversities({ params = new URLSearchParams() }) {
  const { user, catalog, results, selectedMajors, scores } = useApp();
  const [search, setSearch] = useState('');
  const [schoolFilters, setSchoolFilters] = useState(() => schoolFiltersFromParams(params));
  const [budget, setBudget] = useState('');
  const [policyFilter, setPolicyFilter] = useState('all');
  const [expanded, setExpanded] = useState('');
  const [detail, setDetail] = useState(null);
  const [method, setMethod] = useState('');
  const [combos, setCombos] = useState([]);
  const [schoolDetail, setSchoolDetail] = useState(null);
  const [fieldView, setFieldView] = useState('');
  const [simSubjects, setSimSubjects] = useState(null);
  const [simDgnl, setSimDgnl] = useState(null);

  const isSimulating = simSubjects !== null || simDgnl !== null;
  const activeSubjects = simSubjects || scores.subjects || {};
  const activeDgnl = simDgnl !== null ? simDgnl : scores.dgnl;

  const effectiveScores = useMemo(() => {
    if (!isSimulating) return scores;
    return {
      ...scores,
      subjects: activeSubjects,
      dgnl: activeDgnl,
      combinations: combinationScores(activeSubjects),
    };
  }, [scores, isSimulating, activeSubjects, activeDgnl]);

  const compositeMap = useMemo(() => {
    const extras = normalizeAdmissionExtras(scores.admissionProfile?.extras);
    const area = PRIORITY_AREA_POINTS[extras.priority.area] ? extras.priority.area : 'KV3';
    const group = PRIORITY_GROUP_POINTS[extras.priority.group] ? extras.priority.group : 'none';
    const bonus = estimateBonusPointsFromExtras(extras);
    let savedExtra = {};
    try {
      savedExtra = JSON.parse(localStorage.getItem(`unigate-composite-extra-${user?.id || 'guest'}`) || '{}');
    } catch {}
    const hbFromSubs = Object.values(savedExtra.hbSubjects || {})
      .map(Number)
      .filter((v) => Number.isFinite(v) && v > 0);
    const derivedHb =
      savedExtra.hb30 !== '' && savedExtra.hb30 != null
        ? Number(savedExtra.hb30)
        : hbFromSubs.length >= 3
          ? hbFromSubs.sort((a, b) => b - a).slice(0, 3).reduce((s, v) => s + v, 0)
          : null;
    const list = calculateCompositeEstimates({
      scores: effectiveScores,
      gpa30: derivedHb,
      dgnlMath: savedExtra.dgnlMath || null,
      bonus30: bonus.total,
      area,
      group,
    });
    return Object.fromEntries(list.map((item) => [item.schoolId, item]));
  }, [effectiveScores, scores.admissionProfile?.extras, user?.id]);

  const uniMap = useMemo(
    () => new Map(catalog.universities.map((u) => [u.id, u])),
    [catalog.universities],
  );

  const simSubjectKeys = useMemo(() => Object.keys(scores.subjects || {}), [scores]);
  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    setVisibleCount(8);
  }, [search, schoolFilters, budget, policyFilter, method, combos, fieldView]);

  const selectedFields = [...new Set(selectedMajors.map((key) => key.split('|')[0]))];
  const activeField = selectedFields.includes(fieldView) ? fieldView : '';
  const hasFilters = Boolean(
    search ||
      budget ||
      policyFilter !== 'all' ||
      method ||
      combos.length ||
      activeField ||
      Object.values(schoolFilters).some((value) => (Array.isArray(value) ? value.length : value)),
  );
  const visibleKeys = activeField
    ? selectedMajors.filter((key) => key.split('|')[0] === activeField)
    : selectedMajors;

  const allAssessed = useMemo(
    () =>
      catalog.majors
        .filter((m) => matchesSelectedMajor(m, selectedMajors))
        .map((m) => ({
          ...m,
          fit: interestFit(results[0]?.scores, m.holland),
          admissionMatch: matchAdmissionProfile(m, effectiveScores),
        })),
    [catalog, selectedMajors, results, effectiveScores],
  );

  const assessed = (activeField ? allAssessed.filter((m) => matchesSelectedMajor(m, visibleKeys)) : allAssessed)
    .filter((m) => !isClearlyIncompatible(m, effectiveScores))
    .filter((m) => policyFilter === 'all' || matchesPolicyFilter(m, uniMap.get(m.universityId), policyFilter));

  const programGroups = admissionProgramGroups(assessed, { method, combinations: combos });
  const tuition = partitionByAnnualTuition(programGroups.matched, budget);
  const pendingTuition = partitionByAnnualTuition(programGroups.pendingCombinations, budget);
  const conditionTuition = partitionByAnnualTuition(programGroups.pendingConditions, budget);

  const exactCode = catalog.universities.some((u) => normalize(u.id) === normalize(search));

  function groupedSchools(programs) {
    return sortMatchingSchools(
      catalog.universities
        .map((u) => ({ ...u, programs: programs.filter((m) => m.universityId === u.id) }))
        .filter(
          (u) =>
            u.programs.length &&
            (!search ||
              (exactCode
                ? normalize(u.id) === normalize(search)
                : normalize(`${u.name} ${u.id} ${u.province}`).includes(normalize(search)))) &&
            matchesSchoolFilter(u, schoolFilters),
        ),
      visibleKeys,
    );
  }

  const schools = groupedSchools([
    ...tuition.matching,
    ...tuition.unknown,
    ...[...pendingTuition.matching, ...pendingTuition.unknown].map((m) => ({
      ...m,
      pendingCombinationReview: true,
    })),
    ...[...conditionTuition.matching, ...conditionTuition.unknown].map((m) => ({
      ...m,
      pendingConditionReview: true,
    })),
  ]);

  function toggleSchoolExpand(key) {
    const opening = expanded !== key;
    setExpanded(opening ? key : '');
    if (opening) {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          document.getElementById(`school-${key}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }),
      );
    }
  }

  function resetAllFilters() {
    setSchoolFilters({ ...emptySchoolFilters });
    setSearch('');
    setBudget('');
    setPolicyFilter('all');
    setMethod('');
    setCombos([]);
    setExpanded('');
    setFieldView('');
  }

  function renderSchools(items) {
    return (
      <div className="school-choice-list">
        {items.map((u, index) => {
          const key = u.id;
          const matchedCount = u.programs.filter(
            (m) => !m.pendingCombinationReview && !m.pendingConditionReview,
          ).length;
          const pendingCount = u.programs.length - matchedCount;
          const groups = schoolProgramGroups(u.programs, visibleKeys);
          const schoolTuition = getSchoolAnnualTuitionSummary(
            u,
            catalog.majors.filter((m) => m.universityId === u.id),
          );
          const { supports, hasStem } = schoolPolicyHighlights(u.programs, u);

          return (
            <article
              className="panel school-choice-card"
              id={`school-${key}`}
              key={key}
              hidden={index >= visibleCount}
            >
              <div className="school-choice-heading">
                <span className={`school-badge school-${u.id}`}>{u.id}</span>
                <div>
                  <h2>
                    <button type="button" className="text-button" onClick={() => setSchoolDetail(u)}>
                      {u.name}
                    </button>
                  </h2>
                  <p className="caption">
                    {u.system} · {u.province} · {u.programs.length} chương trình
                  </p>
                  <p className="caption school-admission-summary">
                    {[
                      matchedCount && `${matchedCount} khớp tổ hợp/PT`,
                      pendingCount && `${pendingCount} cần đối chiếu thêm`,
                      schoolTuition,
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                  {(supports.length > 0 || hasStem) && (
                    <div className="cu-school-badges">
                      {supports.map((s) => (
                        <span key={s.shortLabel} className="ug-tag-policy" title={s.detail}>
                          {s.shortLabel}
                        </span>
                      ))}
                      {hasStem && <span className="ug-tag-stem">STEM</span>}
                    </div>
                  )}
                </div>
              </div>

              <div className="button-row">
                <Button
                  type="button"
                  className="primary"
                  onClick={() => toggleSchoolExpand(key)}
                  aria-expanded={expanded === key}
                  aria-controls={`programs-${key}`}
                >
                  {expanded === key ? 'Ẩn' : 'Xem'} {u.programs.length} chương trình <ArrowRight size={15} />
                </Button>
                <Button type="button" onClick={() => setSchoolDetail(u)}>
                  Thông tin
                </Button>
                <Link to={`school?id=${encodeURIComponent(u.id)}`} className="button">
                  Trang trường
                </Link>
              </div>

              {expanded === key && (
                <div id={`programs-${key}`}>
                  {groups.map((group) => (
                    <section className="school-program-details" data-field={group.field} key={group.field}>
                      <h3>{fields[group.field]?.name || group.field}</h3>
                      <div className="major-grid explore-grid">
                        {[...group.programs]
                          .sort((a, b) => a.name.localeCompare(b.name, 'vi'))
                          .map((m) => {
                            const pInfo = getTuitionPolicyInfo(m, u);
                            const hasTag = pInfo.isTuitionSupport || pInfo.isStem;
                            return (
                              <div className={`ug-card-shell ${hasTag ? 'has-policy' : ''}`} key={m.id}>
                                {hasTag && (
                                  <div className="ug-card-policy-strip">
                                    {pInfo.tuitionSupport && (
                                      <span className="ug-tag-policy" title={pInfo.tuitionSupport.detail}>
                                        {pInfo.tuitionSupport.shortLabel}
                                      </span>
                                    )}
                                    {pInfo.isStem && <span className="ug-tag-stem">STEM</span>}
                                  </div>
                                )}
                                <MajorCard
                                  major={m}
                                  onDetail={setDetail}
                                  showWishButton
                                  studentScores={effectiveScores}
                                  compositeMap={compositeMap}
                                />
                              </div>
                            );
                          })}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    );
  }

  if (!selectedMajors.length) {
    return (
      <>
        <PageTitle title="Xem theo từng trường" />
        <ChoiceSteps step={3} />
        <Empty
          title="Hãy chọn ngành trước"
          action={
            <Link to="explore" className="button primary">
              Đến Chọn ngành <ArrowRight size={16} />
            </Link>
          }
        >
          Chọn ngành quan tâm để lọc trường theo hồ sơ xét tuyển.
        </Empty>
      </>
    );
  }

  if (!admissionProfileReady(scores)) {
    return (
      <>
        <PageTitle title="Nhập điểm trước khi xem trường" />
        <ChoiceSteps step={3} />
        <Empty
          title="Chưa có điểm xét tuyển"
          action={
            <Link to="admission-scores" className="button primary">
              Nhập điểm & phương thức <ArrowRight size={16} />
            </Link>
          }
        >
          Lưu điểm thi để đối chiếu phương thức và chênh lệch điểm chuẩn từng trường.
        </Empty>
      </>
    );
  }

  return (
    <>
      <PageTitle
        title="Xem theo từng trường"
        action={
          <Link to="suggestions?mode=majors" className="button primary">
            Xếp theo điểm <ArrowRight size={15} />
          </Link>
        }
      />

      {selectedFields.length > 1 && (
        <div className="school-field-switcher" role="group" aria-label="Xem trường theo nhóm ngành">
          <Button
            type="button"
            aria-pressed={!activeField}
            onClick={() => {
              setFieldView('');
              setExpanded('');
            }}
          >
            Tất cả
          </Button>
          {selectedFields.map((fieldKey) => (
            <Button
              type="button"
              key={fieldKey}
              aria-pressed={activeField === fieldKey}
              onClick={() => {
                setFieldView(fieldKey);
                setExpanded('');
              }}
            >
              {fields[fieldKey]?.name || fieldKey}
            </Button>
          ))}
        </div>
      )}

      {(simSubjectKeys.length > 0 || scores.dgnl != null) && (
        <details className="panel score-simulator">
          <summary>
            <SlidersHorizontal size={16} /> Giả lập điểm thử{' '}
            {isSimulating ? (
              <span className="sim-active-badge">Đang giả lập · không đổi điểm thật</span>
            ) : (
              <span className="sim-hint">Kéo điểm từng môn để xem chênh lệch chuẩn</span>
            )}
          </summary>
          <div className="score-simulator-body">
            <div className="sim-sliders">
              {simSubjectKeys.map((key) => {
                const val = Number(activeSubjects[key] ?? 0);
                return (
                  <label key={key} className="sim-slider-item">
                    <div>
                      <span>{subjectLabels[key] || key}</span>
                      <strong>{val.toFixed(2)}</strong>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      step="0.25"
                      aria-label={`Giả lập điểm ${subjectLabels[key] || key}`}
                      value={val}
                      onChange={(e) => setSimSubjects({ ...activeSubjects, [key]: Number(e.target.value) })}
                    />
                  </label>
                );
              })}
              {scores.dgnl != null && (
                <label className="sim-slider-item">
                  <div>
                    <span>ĐGNL ĐHQG-HCM</span>
                    <strong>{Number(activeDgnl ?? 0)}/1200</strong>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1200"
                    step="5"
                    aria-label="Giả lập điểm ĐGNL"
                    value={Number(activeDgnl ?? 0)}
                    onChange={(e) => setSimDgnl(Number(e.target.value))}
                  />
                </label>
              )}
            </div>
            <div className="sim-summary-row">
              <div className="sim-combos">
                {profileCombinations(effectiveScores)
                  .slice(0, 5)
                  .map((c) => (
                    <span key={c.code} className="sim-combo-chip">
                      <strong>{c.code}</strong> {c.total.toFixed(2)}/30
                    </span>
                  ))}
              </div>
              {isSimulating && (
                <Button
                  type="button"
                  onClick={() => {
                    setSimSubjects(null);
                    setSimDgnl(null);
                  }}
                >
                  <RotateCcw size={15} /> Đặt lại điểm thật
                </Button>
              )}
            </div>
          </div>
        </details>
      )}

      <div className="school-choice-filters panel">
        <label className="school-search-field">
          <span>Tìm trường</span>
          <div className="search-input">
            <Search size={18} />
            <input
              value={search}
              aria-label="Tìm trường"
              placeholder="Tên trường hoặc mã trường…"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </label>
        <SchoolFilters value={schoolFilters} onChange={setSchoolFilters} />
        <label>
          <span>Học phí tối đa / năm</span>
          <select aria-label="Học phí tối đa / năm" value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="">Không giới hạn</option>
            {[35, 45, 55, 70].map((n) => (
              <option value={n} key={n}>
                ≤ {n} triệu đồng
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Chính sách ngành</span>
          <select
            aria-label="Lọc chính sách ngành"
            value={policyFilter}
            onChange={(e) => setPolicyFilter(e.target.value)}
          >
            <option value="all">Tất cả ngành</option>
            <option value="tuition-support">Miễn / Giảm học phí</option>
            <option value="stem">Ngành STEM</option>
            <option value="stem-or-support">STEM + Miễn/Giảm HP</option>
          </select>
        </label>
        <MoreInfo
          title={`Phương thức & tổ hợp${method || combos.length ? ' · Đang lọc' : ''}`}
          className="school-options"
        >
          <label>
            <span>Phương thức xét tuyển</span>
            <select
              aria-label="Phương thức xét tuyển"
              value={method}
              onChange={(e) => {
                setMethod(e.target.value);
                setCombos([]);
              }}
            >
              <option value="">Tất cả phương thức trong hồ sơ</option>
              {[
                ...new Set(
                  allAssessed.flatMap((m) =>
                    [...m.admissionMatch.matches, ...m.admissionMatch.pendingCombinations].map((r) => r.method),
                  ),
                ),
              ].map((key) => (
                <option value={key} key={key}>
                  {admissionMethodLabel[key] || key}
                </option>
              ))}
            </select>
          </label>
          <CombinationFilter
            options={profileCombinations(effectiveScores).map((c) => ({
              value: c.code,
              label: `${c.code} · ${c.total.toLocaleString('vi-VN')}/30`,
            }))}
            value={combos}
            onChange={setCombos}
          />
        </MoreInfo>
        {hasFilters && (
          <Button type="button" onClick={resetAllFilters}>
            <RotateCcw size={14} /> Đặt lại
          </Button>
        )}
      </div>

      {budget && tuition.unknown.length > 0 && (
        <p className="caption">
          Lưu ý: {tuition.unknown.length} chương trình chưa đủ số liệu học phí/năm vẫn được giữ để bạn đối chiếu chi tiết.
        </p>
      )}

      <section className="school-results" aria-labelledby="school-results-title">
        <div className="section-heading">
          <h2 id="school-results-title">
            {schools.length} trường có ngành đã chọn
            {activeField ? ` · ${fields[activeField]?.name || activeField}` : ''}
          </h2>
        </div>
        {schools.length ? (
          <>
            {renderSchools(schools)}
            {schools.length > visibleCount && (
              <Button
                type="button"
                className="load-more-schools"
                onClick={() => setVisibleCount((count) => count + 8)}
              >
                Xem thêm trường ({schools.length - visibleCount} còn lại) <ArrowRight size={16} />
              </Button>
            )}
          </>
        ) : (
          <Empty title="Không có trường phù hợp bộ lọc" action={hasFilters && <Button type="button" onClick={resetAllFilters}>Đặt lại bộ lọc</Button>}>
            Thử nới lỏng bộ lọc hoặc cập nhật điểm/phương thức.
          </Empty>
        )}
      </section>

      {detail && <MajorDetail major={detail} onClose={() => setDetail(null)} />}
      {schoolDetail && <SchoolDetail university={schoolDetail} onClose={() => setSchoolDetail(null)} />}
    </>
  );
}
