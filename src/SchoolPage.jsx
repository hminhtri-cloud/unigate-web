import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronDown,
  ExternalLink,
  GitCompareArrows,
  Globe,
  Mail,
  MapPin,
  Newspaper,
  Phone,
  RotateCcw,
  Search,
  UserRound,
} from 'lucide-react';
import { useApp } from './context';
import { normalize } from './api';
import {
  Button,
  Empty,
  Link,
  MajorDetail,
  SourceLink,
  TuitionSummary,
} from './components';
import { admissionMethodLabel, fields, interestFit } from '../shared/domain.mjs';
import { admissionProfileReady } from '../shared/admission-profile.mjs';
import { durationLabel } from '../shared/programme-facts.mjs';
import { getTuitionPolicyInfo } from '../shared/score-percentiles.mjs';
import {
  TIER_META,
  buildCompositeMapForSuggestions,
  effectiveAnnualTuitionVnd,
  getSmartSuggestions,
} from '../shared/smart-suggestions.mjs';
import { schoolProfiles } from '../data/school-profiles.mjs';
import { admissionNews } from '../data/admission-news.mjs';
import { getSchoolCampuses, googleMapsUrl } from '../shared/school-locations.mjs';
import { getSchoolAnnualTuitionSummary } from '../shared/school-tuition-ranges.mjs';
import './smart-suggestions.css';
import './schools-opt.css';

const fmt = (v, d = 2) =>
  Number(v).toLocaleString('vi-VN', { minimumFractionDigits: 0, maximumFractionDigits: d });

function formatDiff(diff) {
  const abs = Math.abs(diff);
  if (abs < 0.01) return 'Bằng chuẩn';
  return diff < 0 ? `Thiếu ${fmt(abs)}đ` : `Dư +${fmt(abs)}đ`;
}

function latestCutoffRecord(major) {
  const list = major.admissionScores || [];
  if (!list.length) return null;
  const preferred = list.filter((s) => ['thpt', 'thpt-equivalent', 'dgnl', 'composite'].includes(s.method));
  const pool = preferred.length ? preferred : list;
  return [...pool].sort((a, b) => (b.year || 0) - (a.year || 0))[0];
}

export default function SchoolPage({ params = new URLSearchParams() }) {
  const {
    user,
    catalog,
    results,
    scores,
    wishes,
    compare,
    toggleWish,
    toggleCompare,
    notify,
  } = useApp();

  const id = params.get('id') || '';
  const university = catalog.universities.find((u) => u.id === id);

  const [search, setSearch] = useState('');
  const [field, setField] = useState('');
  const [quickFilter, setQuickFilter] = useState('all'); // 'all' | 'matched' | 'support' | 'stem'
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'name' | 'cutoff-desc' | 'tuition-asc'
  const [detail, setDetail] = useState(null);

  const hasScores = admissionProfileReady(scores);

  const savedCompositeExtra = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem(`unigate-composite-extra-${user?.id || 'guest'}`) || '{}');
    } catch {
      return {};
    }
  }, [user?.id, scores]);

  const derivedHb30 = useMemo(() => {
    if (
      savedCompositeExtra.hb30 !== '' &&
      savedCompositeExtra.hb30 != null &&
      Number.isFinite(Number(savedCompositeExtra.hb30))
    ) {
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

  const dgnlMath =
    savedCompositeExtra.dgnlMath !== '' && savedCompositeExtra.dgnlMath != null
      ? Number(savedCompositeExtra.dgnlMath)
      : null;

  const aptitudeScores = savedCompositeExtra.aptitude || {};

  const compositeBundle = useMemo(
    () => buildCompositeMapForSuggestions(scores, { includePriority: true, gpa30: derivedHb30, dgnlMath }),
    [scores, derivedHb30, dgnlMath],
  );

  const rawPrograms = useMemo(
    () => (university ? catalog.majors.filter((m) => m.universityId === university.id) : []),
    [catalog.majors, university],
  );

  const offeredFields = useMemo(
    () => [...new Set(rawPrograms.map((m) => m.field))].sort((a, b) => (fields[a]?.name || a).localeCompare(fields[b]?.name || b, 'vi')),
    [rawPrograms],
  );

  // Unified scoring evaluation using shared engine (THPT, ĐGNL, Composite, Học bạ, V-SAT, H-SCA, Aptitude, College floor)
  const scoreEvaluationMap = useMemo(() => {
    if (!university || !hasScores || !rawPrograms.length) return new Map();
    const res = getSmartSuggestions({
      majors: rawPrograms,
      universities: [university],
      hollandScores: results[0]?.scores || null,
      scores,
      compositeMap: compositeBundle.map,
      gpa30: derivedHb30,
      aptitudeScores,
      mode: 'holland',
      selectedFields: offeredFields,
      method: 'all',
      aboveTolerance: 30,
      belowTolerance: 30,
      includePriority: true,
    });
    return new Map(res.items.map((item) => [item.major.id, item]));
  }, [
    university,
    hasScores,
    rawPrograms,
    results,
    scores,
    compositeBundle.map,
    derivedHb30,
    aptitudeScores,
    offeredFields,
  ]);

  const programs = useMemo(() => {
    if (!university) return [];
    return rawPrograms.map((m) => {
      const policy = getTuitionPolicyInfo(m, university);
      const evalItem = scoreEvaluationMap.get(m.id) || null;
      const fallbackCutoff = latestCutoffRecord(m);
      const annualVnd = effectiveAnnualTuitionVnd(m, university);
      return {
        major: m,
        fit: interestFit(results[0]?.scores, m.holland),
        policy,
        evalItem,
        fallbackCutoff,
        annualVnd,
      };
    });
  }, [rawPrograms, university, scoreEvaluationMap, results]);

  const schoolNews = useMemo(
    () => (university ? admissionNews.filter((a) => a.sourceId === university.id).slice(0, 4) : []),
    [university],
  );

  if (!university) {
    return (
      <Empty
        title="Không tìm thấy trường này"
        action={
          <Link to="insights?tab=map" className="button primary">
            Mở bản đồ các trường
          </Link>
        }
      >
        Kiểm tra lại mã trường hoặc chọn trường từ danh mục UniGate.
      </Empty>
    );
  }

  const profile = schoolProfiles[university.id];
  const campuses = getSchoolCampuses(university);
  const loc = campuses[0];
  const schoolTuitionLabel = getSchoolAnnualTuitionSummary(university, rawPrograms);
  const shortTuitionText = schoolTuitionLabel
    ? schoolTuitionLabel.replace(/^Học phí(?: tham khảo)?:\s*/i, '')
    : 'Chưa đủ số liệu /năm';

  const matchedCount = programs.filter((p) => Boolean(p.evalItem)).length;
  const supportCount = programs.filter((p) => p.policy.isTuitionSupport).length;
  const stemCount = programs.filter((p) => p.policy.isStem).length;
  const cutoffCount = programs.filter((p) => (p.major.admissionScores || []).length > 0).length;

  const filtered = programs
    .filter((p) => {
      if (field && p.major.field !== field) return false;
      if (quickFilter === 'matched' && !p.evalItem) return false;
      if (quickFilter === 'support' && !p.policy.isTuitionSupport) return false;
      if (quickFilter === 'stem' && !p.policy.isStem) return false;
      if (search.trim()) {
        const hay = normalize(
          `${p.major.name} ${p.major.code || ''} ${fields[p.major.field]?.name || ''} ${p.policy.tuitionSupport?.shortLabel || ''}`,
        );
        if (!hay.includes(normalize(search.trim()))) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'cutoff-desc') {
        const av = a.evalItem?.cutoff30 ?? (a.fallbackCutoff?.scale === 30 ? a.fallbackCutoff.value : -1);
        const bv = b.evalItem?.cutoff30 ?? (b.fallbackCutoff?.scale === 30 ? b.fallbackCutoff.value : -1);
        if (bv !== av) return bv - av;
        return a.major.name.localeCompare(b.major.name, 'vi');
      }
      if (sortBy === 'tuition-asc') {
        const av = a.annualVnd ?? Number.MAX_SAFE_INTEGER;
        const bv = b.annualVnd ?? Number.MAX_SAFE_INTEGER;
        if (av !== bv) return av - bv;
        return a.major.name.localeCompare(b.major.name, 'vi');
      }
      if (sortBy === 'default' && hasScores) {
        // Matched programs first (ordered by proximity to student's score), then remaining A-Z
        if (Boolean(a.evalItem) !== Boolean(b.evalItem)) return a.evalItem ? -1 : 1;
        if (a.evalItem && b.evalItem) {
          const da = Math.abs(a.evalItem.diff30);
          const db = Math.abs(b.evalItem.diff30);
          if (Math.abs(da - db) > 1e-6) return da - db;
        }
      }
      return a.major.name.localeCompare(b.major.name, 'vi');
    });

  const hasActiveFilters = Boolean(search.trim() || field || quickFilter !== 'all' || sortBy !== 'default');
  function resetFilters() {
    setSearch('');
    setField('');
    setQuickFilter('all');
    setSortBy('default');
  }

  return (
    <div className="sp-page">
      <div className="sp-back-row">
        <Link to="insights?tab=map" className="text-link">
          <ArrowLeft size={15} /> Bản đồ & danh bạ trường
        </Link>
        <Link to="suggestions" className="text-link">
          Về Gợi ý trường
        </Link>
      </div>

      {/* Crisp School Hero */}
      <section className="sp-hero">
        <div className="sp-hero-top">
          <div className="sp-hero-id">
            <span className={`school-badge school-${university.id}`}>{university.id}</span>
            <div>
              <h1>{university.name}</h1>
              <div className="sp-meta-pills">
                <span className="sp-meta-pill">
                  {university.institutionType === 'private' ? 'Tư thục' : 'Công lập'}
                </span>
                <span className="sp-meta-pill">
                  {university.educationLevel === 'college' ? 'Cao đẳng' : 'Đại học / Học viện'}
                </span>
                <span className="sp-meta-pill">{university.province}</span>
                {university.code && university.code !== university.id && (
                  <span className="sp-meta-pill">Mã {university.code}</span>
                )}
                {schoolTuitionLabel && <span className="sp-meta-pill tuition">{shortTuitionText}</span>}
              </div>
            </div>
          </div>

          <div className="button-row">
            <a className="button" href={googleMapsUrl(university)} target="_blank" rel="noreferrer">
              <MapPin size={15} /> Bản đồ <ExternalLink size={12} />
            </a>
            {university.website && (
              <a className="button primary" href={university.website} target="_blank" rel="noreferrer">
                <Globe size={15} /> Website trường <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>

        {university.description && <p className="sp-hero-desc">{university.description}</p>}

        <div className="sp-kpi-strip">
          <div className="sp-kpi-box">
            <span>Chương trình đã nhập</span>
            <strong>{programs.length}</strong>
          </div>
          <div className="sp-kpi-box">
            <span>Có điểm chuẩn</span>
            <strong>{cutoffCount}</strong>
          </div>
          <div className="sp-kpi-box">
            <span>{hasScores ? 'Khớp hồ sơ điểm của bạn' : 'Ngành STEM / Hỗ trợ HP'}</span>
            <strong>{hasScores ? matchedCount : `${stemCount} / ${supportCount}`}</strong>
          </div>
          <div className="sp-kpi-box">
            <span>Khoảng học phí / năm</span>
            <strong>{shortTuitionText}</strong>
          </div>
        </div>

        <div className="sp-contact-row">
          {profile?.address ? (
            <span>
              <MapPin size={14} /> {profile.address}
            </span>
          ) : (
            loc?.area && (
              <span>
                <MapPin size={14} /> {loc.area}
              </span>
            )
          )}
          {profile?.phone && (
            <span>
              <Phone size={14} /> {profile.phone}
            </span>
          )}
          {profile?.email && (
            <a className="text-link" href={`mailto:${profile.email}`}>
              <Mail size={14} /> {profile.email}
            </a>
          )}
          <SourceLink source={university.source} />
        </div>

        {(campuses.length > 1 || profile?.links?.length > 0) && (
          <details className="sp-details-inline">
            <summary>
              <ChevronDown size={14} />
              Cơ sở đào tạo ({campuses.length}) & liên kết tuyển sinh chính thức
            </summary>
            <div className="sp-details-body">
              {campuses.length > 1 && (
                <div className="sp-chip-links">
                  {campuses.map((c) => (
                    <a
                      key={c.name}
                      className="source-link"
                      href={googleMapsUrl(university, c)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MapPin size={12} /> {c.name} <ExternalLink size={11} />
                    </a>
                  ))}
                </div>
              )}
              {profile?.links?.length > 0 && (
                <div className="sp-chip-links">
                  {profile.links.map(([label, url]) => (
                    <a key={url} className="source-link" href={url} target="_blank" rel="noreferrer">
                      {label} <ExternalLink size={11} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </details>
        )}

        {university.coverage && <p className="sp-coverage-note">{university.coverage}</p>}
      </section>

      {/* Programs List with Direct Score Gap, Quick Filters & 1-Click Lưu NV */}
      <section className="sp-programs-panel" aria-label={`Danh sách ngành tại ${university.id}`}>
        <div className="sp-programs-head">
          <h2>
            {filtered.length}/{programs.length} ngành tại {university.id}
          </h2>
          {!hasScores && (
            <Link to="admission-scores" className="text-link">
              <UserRound size={14} /> Nhập điểm để đối chiếu chênh lệch chuẩn
            </Link>
          )}
        </div>

        <div className="sp-filter-bar">
          <div className="search-input">
            <Search size={15} />
            <input
              aria-label="Tìm ngành trong trường"
              placeholder="Tìm tên ngành hoặc mã ngành…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {offeredFields.length > 1 && (
            <select aria-label="Lọc theo nhóm ngành" value={field} onChange={(e) => setField(e.target.value)}>
              <option value="">Tất cả {offeredFields.length} nhóm ngành</option>
              {offeredFields.map((key) => (
                <option key={key} value={key}>
                  {fields[key]?.name || key}
                </option>
              ))}
            </select>
          )}

          <select aria-label="Sắp xếp ngành" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="default">{hasScores ? 'Gần điểm của bạn' : 'Tên ngành A–Z'}</option>
            {hasScores && <option value="name">Tên ngành A–Z</option>}
            <option value="cutoff-desc">Điểm chuẩn cao → thấp</option>
            <option value="tuition-asc">Học phí thấp → cao</option>
          </select>

          {hasActiveFilters && (
            <button type="button" className="ss-reset-chip" onClick={resetFilters} aria-label="Đặt lại bộ lọc ngành">
              <RotateCcw size={13} /> Đặt lại
            </button>
          )}
        </div>

        {(matchedCount > 0 || supportCount > 0 || stemCount > 0) && (
          <div className="sp-policy-pills" role="group" aria-label="Lọc nhanh theo chính sách và điểm">
            <button
              type="button"
              aria-pressed={quickFilter === 'all'}
              className={`sp-pill ${quickFilter === 'all' ? 'active' : ''}`}
              onClick={() => setQuickFilter('all')}
            >
              Tất cả <span>{programs.length}</span>
            </button>
            {hasScores && matchedCount > 0 && (
              <button
                type="button"
                aria-pressed={quickFilter === 'matched'}
                className={`sp-pill ${quickFilter === 'matched' ? 'active' : ''}`}
                onClick={() => setQuickFilter('matched')}
              >
                Khớp điểm của bạn <span>{matchedCount}</span>
              </button>
            )}
            {supportCount > 0 && (
              <button
                type="button"
                aria-pressed={quickFilter === 'support'}
                className={`sp-pill ${quickFilter === 'support' ? 'active' : ''}`}
                onClick={() => setQuickFilter('support')}
              >
                Miễn / Giảm HP <span>{supportCount}</span>
              </button>
            )}
            {stemCount > 0 && (
              <button
                type="button"
                aria-pressed={quickFilter === 'stem'}
                className={`sp-pill ${quickFilter === 'stem' ? 'active' : ''}`}
                onClick={() => setQuickFilter('stem')}
              >
                STEM <span>{stemCount}</span>
              </button>
            )}
          </div>
        )}

        {filtered.length > 0 ? (
          <div className="sp-prog-list">
            {filtered.map(({ major, policy, evalItem, fallbackCutoff }) => {
              const isSaved = wishes.some((w) => w.majorId === major.id);
              const isCompared = compare.includes(major.id);
              const pm = evalItem?.primaryMatch || null;
              const tier = evalItem?.tier || null;
              const otherCount = evalItem?.otherMatches?.length || 0;

              return (
                <article
                  key={major.id}
                  className={`sp-prog-row ${tier ? `tier-${tier}` : ''}`}
                >
                  <div className="sp-prog-info">
                    <div className="sp-prog-title">
                      {tier && TIER_META[tier] && (
                        <span className={`ss-tier-badge tier-${tier}`}>{TIER_META[tier].label}</span>
                      )}
                      <button
                        type="button"
                        className="ss-major-btn"
                        onClick={() => setDetail(major)}
                      >
                        {major.name}
                      </button>
                      {policy.tuitionSupport && (
                        <span className="ug-tag-policy" title={policy.tuitionSupport.detail}>
                          {policy.tuitionSupport.shortLabel}
                        </span>
                      )}
                      {policy.isStem && !policy.tuitionSupport && (
                        <span className="ug-tag-stem">STEM</span>
                      )}
                    </div>

                    <div className="sp-prog-meta">
                      <span>{fields[major.field]?.name || major.field}</span>
                      {major.code && <span>· Mã {major.code}</span>}
                      {major.duration && <span>· {durationLabel(major.duration)}</span>}
                      {policy.tuitionSupport?.fullExempt ? (
                        <span>· 0 đ/năm (Nhà nước hỗ trợ)</span>
                      ) : major.tuition ? (
                        <>
                          <span>·</span>
                          <TuitionSummary major={major} />
                        </>
                      ) : null}
                    </div>
                  </div>

                  <div className="sp-prog-score">
                    {pm ? (
                      pm.isCollegeFloor ? (
                        <>
                          <strong className={`ss-delta tier-${pm.eligible ? 'safe' : 'reach'}`}>
                            {pm.eligible
                              ? 'Đủ ĐK xét CĐ'
                              : pm.hasFailingSubject
                                ? 'Có môn liệt'
                                : 'Chưa đủ ĐK'}
                          </strong>
                          <small>
                            {fmt(pm.studentScore)} / ≥ {fmt(pm.cutoff)} ({pm.comboCode})
                          </small>
                        </>
                      ) : (
                        <>
                          <div className="ss-score-top">
                            <strong className={`ss-delta tier-${tier}`}>{formatDiff(pm.diff)}</strong>
                            {otherCount > 0 && (
                              <span
                                className="ss-alt-pill"
                                title={evalItem.otherMatches
                                  .map((m) => `${m.methodName}: ${formatDiff(m.diff)} (${fmt(m.studentScore)}/${fmt(m.cutoff)})`)
                                  .join(' · ')}
                              >
                                +{otherCount} PT
                              </span>
                            )}
                          </div>
                          <small>
                            {fmt(pm.studentScore)} / {fmt(pm.cutoff)} ({pm.comboCode})
                          </small>
                        </>
                      )
                    ) : fallbackCutoff ? (
                      <>
                        <span className="sp-cutoff-neutral">
                          Chuẩn {fallbackCutoff.year}: {fmt(fallbackCutoff.value)}
                          {fallbackCutoff.scale != null ? `/${fallbackCutoff.scale}` : 'đ'}
                        </span>
                        <small>
                          {fallbackCutoff.methodLabel || admissionMethodLabel[fallbackCutoff.method] || fallbackCutoff.method}
                        </small>
                      </>
                    ) : (
                      <small>Chưa có điểm chuẩn đối chiếu</small>
                    )}
                  </div>

                  <div className="sp-prog-actions">
                    <Button
                      type="button"
                      className={isSaved ? 'selected-button' : ''}
                      aria-pressed={isSaved}
                      onClick={() => toggleWish(major.id).catch((e) => notify(e.message, 'error'))}
                    >
                      {isSaved ? (
                        <>
                          <Check size={14} /> Đã lưu
                        </>
                      ) : (
                        <>
                          <Bookmark size={14} /> Lưu NV
                        </>
                      )}
                    </Button>
                    <button
                      type="button"
                      className={`icon-button ${isCompared ? 'saved' : ''}`}
                      aria-label={`So sánh ${major.name}`}
                      aria-pressed={isCompared}
                      title="So sánh"
                      onClick={() => toggleCompare(major.id)}
                    >
                      {isCompared ? <Check size={15} /> : <GitCompareArrows size={15} />}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <Empty
            title="Không có ngành khớp bộ lọc"
            action={
              hasActiveFilters && (
                <Button type="button" onClick={resetFilters}>
                  Đặt lại bộ lọc
                </Button>
              )
            }
          >
            Thử đổi từ khóa hoặc xóa bộ lọc đang chọn.
          </Empty>
        )}
      </section>

      {/* Compact Recent School News */}
      {schoolNews.length > 0 && (
        <section className="panel">
          <div className="section-heading">
            <h2>
              <Newspaper size={18} /> Tin tuyển sinh của {university.id}
            </h2>
            <Link to="news" className="text-link">
              Xem tất cả
            </Link>
          </div>
          <div className="sp-news-grid">
            {schoolNews.map((article) => (
              <a
                key={article.id}
                href={article.url}
                target="_blank"
                rel="noreferrer"
                className="school-news-item"
              >
                <div>
                  <strong>{article.title}</strong>
                  <small>
                    {article.date} · {article.sourceName}
                  </small>
                </div>
                <ExternalLink size={14} />
              </a>
            ))}
          </div>
        </section>
      )}

      {detail && <MajorDetail major={detail} onClose={() => setDetail(null)} />}
    </div>
  );
}
