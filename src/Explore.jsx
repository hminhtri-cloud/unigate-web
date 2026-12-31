import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  GitCompareArrows,
  RotateCcw,
  Search,
} from 'lucide-react';
import { useApp } from './context';
import { normalize } from './api';
import {
  Button,
  Empty,
  Link,
  MajorCard,
  MajorDetail,
  Notice,
  PageTitle,
  SourceLink,
} from './components';
import {
  admissionGroup,
  admissionMethodLabel,
  emptySchoolFilters,
  fields,
  interestFit,
  matchesHolland,
  matchesSchoolFilter,
  partitionByAnnualTuition,
  schoolFiltersFromParams,
  sortCatalogMajors,
} from '../shared/domain.mjs';
import { computeCatalogCoverage } from '../shared/admission-tools.mjs';
import { getTuitionPolicyInfo, matchesPolicyFilter } from '../shared/score-percentiles.mjs';
import { getSchoolAnnualTuitionSummary } from '../shared/school-tuition-ranges.mjs';
import { admissionNews, newsReviewedAt } from '../data/admission-news.mjs';
import SchoolFilters from './SchoolFilters';
import CombinationFilter from './CombinationFilter';
import './smart-suggestions.css';
import './schools-opt.css';

const pageSize = 12;

function PolicyTaggedMajorCard({ major, university, fit, onDetail }) {
  const policy = getTuitionPolicyInfo(major, university);
  const hasTag = policy.isTuitionSupport || policy.isStem;
  return (
    <div className={`ug-card-shell ${hasTag ? 'has-policy' : ''}`}>
      {hasTag && (
        <div className="ug-card-policy-strip">
          {policy.tuitionSupport && (
            <span className="ug-tag-policy" title={policy.tuitionSupport.detail}>
              {policy.tuitionSupport.shortLabel}
            </span>
          )}
          {policy.isStem && <span className="ug-tag-stem">STEM</span>}
        </div>
      )}
      <MajorCard major={major} fit={fit} onDetail={onDetail} />
    </div>
  );
}

export default function Explore({ params }) {
  const { catalog, results, compare, scores } = useApp();
  const sourceMajors = catalog.majors;
  const visibleUniversities = catalog.universities;
  const uniMap = useMemo(
    () => new Map(visibleUniversities.map((u) => [u.id, u])),
    [visibleUniversities],
  );

  const initialUniversity = params.get('university') || '';
  const [mode, setMode] = useState(params.get('mode') || 'all');
  const [search, setSearch] = useState('');
  const [field, setField] = useState(params.get('field') || '');
  const [university, setUniversity] = useState(initialUniversity);
  const [activeSchoolFilters, setSchoolFilters] = useState(() => schoolFiltersFromParams(params));
  function changeSchoolFilters(next) {
    setSchoolFilters(next);
    setUniversity('');
  }
  const [sort, setSort] = useState(params.get('sort') || 'name');
  const [budget, setBudget] = useState('');
  const [policyFilter, setPolicyFilter] = useState(params.get('policy') || 'all');
  const [combo, setCombo] = useState(params.getAll('combo').filter(Boolean));
  const [method, setMethod] = useState(params.get('method') || '');
  const [applicantGroup, setApplicantGroup] = useState(params.get('applicantGroup') || '');
  const [verified, setVerified] = useState(false);
  const [page, setPage] = useState(1);
  const [detail, setDetail] = useState(null);
  const [tuitionPage, setTuitionPage] = useState(1);

  useEffect(() => {
    setPage(1);
    setTuitionPage(1);
  }, [search, field, university, activeSchoolFilters, sort, budget, policyFilter, combo, method, applicantGroup, verified, mode]);

  const allMatching = useMemo(
    () =>
      sourceMajors
        .map((m) => ({ ...m, fit: interestFit(results[0]?.scores, m.holland) }))
        .filter((m) => {
          const school = uniMap.get(m.universityId);
          if (!school) return false;
          return (
            (!search ||
              normalize(`${m.name} ${m.code || ''} ${school.name} ${school.id} ${fields[m.field].name}`).includes(
                normalize(search),
              )) &&
            (!field || m.field === field) &&
            (!university || m.universityId === university) &&
            matchesSchoolFilter(school, activeSchoolFilters) &&
            (policyFilter === 'all' || matchesPolicyFilter(m, school, policyFilter)) &&
            (!sort.startsWith('holland-cutoff-') || matchesHolland(m, results[0]?.code)) &&
            (!combo.length || combo.some((code) => m.combinations.includes(code))) &&
            (!verified || m.verified)
          );
        })
        .filter(
          (m) =>
            (!method || m.admissionScores.some((s) => s.method === method)) &&
            (!applicantGroup || m.admissionScores.some((s) => s.applicantGroup === applicantGroup)),
        )
        .map((m) =>
          applicantGroup
            ? {
                ...m,
                admissionScores: m.admissionScores.filter(
                  (s) => !s.applicantGroup || s.applicantGroup === applicantGroup,
                ),
              }
            : m,
        ),
    [
      sourceMajors,
      uniMap,
      results,
      search,
      field,
      university,
      activeSchoolFilters,
      policyFilter,
      sort,
      combo,
      method,
      applicantGroup,
      verified,
    ],
  );

  const tuition = partitionByAnnualTuition(allMatching, budget);
  const matching = tuition.matching;
  const tuitionUnknown = sortCatalogMajors(tuition.unknown, 'name');
  const tuitionPages = Math.max(1, Math.ceil(tuitionUnknown.length / pageSize));
  const activeTuitionPage = Math.min(tuitionPage, tuitionPages);

  const thptCount = matching.filter((m) => admissionGroup(m) === 'thpt').length;
  const compositeCount = matching.filter((m) => admissionGroup(m) === 'composite').length;
  const unverifiedCount = matching.filter((m) => admissionGroup(m) === 'unverified').length;

  const byMode = mode === 'all' ? matching : matching.filter((m) => admissionGroup(m) === mode);
  const sortMode = mode === 'composite' ? 'composite' : 'thpt';
  const filtered = useMemo(() => sortCatalogMajors(byMode, sort, sortMode), [byMode, sort, sortMode]);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const activePage = Math.min(page, pages);
  const currentPage = filtered.slice((activePage - 1) * pageSize, activePage * pageSize);

  const hasFilters = Boolean(
    search ||
      field ||
      university ||
      budget ||
      policyFilter !== 'all' ||
      combo.length ||
      method ||
      applicantGroup ||
      verified ||
      mode !== 'all' ||
      Object.values(activeSchoolFilters).some((v) => (Array.isArray(v) ? v.length : v)),
  );

  function reset() {
    setSearch('');
    setField('');
    changeSchoolFilters({ ...emptySchoolFilters });
    setBudget('');
    setPolicyFilter('all');
    setCombo([]);
    setVerified(false);
    setMethod('');
    setApplicantGroup('');
    setSort('name');
    setMode('all');
  }

  return (
    <>
      <PageTitle
        title="Tra cứu ngành"
        action={
          compare.length > 0 && (
            <Link to="compare" className="button primary">
              <GitCompareArrows size={15} /> So sánh ({compare.length}/3)
            </Link>
          )
        }
      />

      <section className="panel lookup-bar">
        <div className="lookup-search-row">
          <div className="search-input">
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm tên ngành, mã ngành, tên hoặc mã trường…"
              aria-label="Tìm ngành hoặc trường"
            />
          </div>
          <select aria-label="Sắp xếp ngành" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="name">Tên ngành A–Z</option>
            <option value="fit" disabled={!results.length}>
              Phù hợp sở thích
            </option>
            <option value="cutoff-desc">Điểm chuẩn cao → thấp</option>
            <option value="cutoff-asc">Điểm chuẩn thấp → cao</option>
            <option value="tuition">Học phí/năm tăng dần</option>
          </select>
        </div>

        <div className="lookup-filter-grid">
          <label>
            Nhóm ngành
            <select value={field} onChange={(e) => setField(e.target.value)}>
              <option value="">Tất cả nhóm ngành</option>
              {Object.entries(fields).map(([id, f]) => (
                <option value={id} key={id}>
                  {f.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Trường / cơ sở đào tạo
            <select value={university} onChange={(e) => setUniversity(e.target.value)}>
              <option value="">
                Tất cả {visibleUniversities.filter((u) => matchesSchoolFilter(u, activeSchoolFilters)).length} trường
              </option>
              {[...new Set(visibleUniversities.map((u) => u.system))].map((group) => (
                <optgroup label={group} key={group}>
                  {visibleUniversities
                    .filter((u) => u.system === group && matchesSchoolFilter(u, activeSchoolFilters))
                    .map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.id} – {u.name.replace('Trường Đại học ', '')}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </label>
          <label>
            Học phí tối đa / năm
            <select value={budget} onChange={(e) => setBudget(e.target.value)}>
              <option value="">Không giới hạn</option>
              {[35, 45, 55, 70].map((n) => (
                <option key={n} value={n}>
                  ≤ {n} triệu đồng
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="lookup-mode-row">
          <div className="news-categories" role="group" aria-label="Lọc loại điểm chuẩn">
            <button type="button" className={mode === 'all' ? 'active' : ''} onClick={() => setMode('all')}>
              Tất cả ({matching.length})
            </button>
            <button type="button" className={mode === 'thpt' ? 'active' : ''} onClick={() => setMode('thpt')}>
              THPT /30 ({thptCount})
            </button>
            <button
              type="button"
              className={mode === 'composite' ? 'active' : ''}
              onClick={() => setMode('composite')}
            >
              Tổng hợp /100 ({compositeCount})
            </button>
            <button
              type="button"
              className={mode === 'unverified' ? 'active' : ''}
              onClick={() => setMode('unverified')}
            >
              PT khác / chưa có điểm ({unverifiedCount})
            </button>
          </div>
          {hasFilters && (
            <button type="button" className="ss-reset-chip" onClick={reset} aria-label="Đặt lại bộ lọc tra cứu">
              <RotateCcw size={13} /> Đặt lại
            </button>
          )}
        </div>

        <div className="sp-policy-pills" role="group" aria-label="Lọc nhanh chính sách ngành">
          {[
            ['all', 'Mọi chính sách'],
            ['tuition-support', 'Miễn / Giảm HP'],
            ['stem', 'Ngành STEM'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={policyFilter === key}
              className={`sp-pill ${policyFilter === key ? 'active' : ''}`}
              onClick={() => setPolicyFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <details
          className="more-info lookup-advanced advanced-filters"
          open={Boolean(params.get('method') || params.get('applicantGroup') || params.getAll('combo').length)}
        >
          <summary>
            Bộ lọc nâng cao (nhóm trường, tổ hợp, phương thức)
            {method ||
            applicantGroup ||
            combo.length ||
            verified ||
            Object.values(activeSchoolFilters).some((v) => (Array.isArray(v) ? v.length : v))
              ? ' · Đang lọc'
              : ''}
          </summary>
          <div className="more-info-content lookup-advanced-grid">
            <SchoolFilters value={activeSchoolFilters} onChange={changeSchoolFilters} />
            <CombinationFilter
              label="Tổ hợp đã đối chiếu"
              options={[...new Set(sourceMajors.flatMap((m) => m.combinations))]
                .sort()
                .map((code) => ({ value: code, label: code }))}
              value={combo}
              onChange={setCombo}
            />
            <label>
              Phương thức có dữ liệu
              <select value={method} onChange={(e) => setMethod(e.target.value)}>
                <option value="">Tất cả phương thức</option>
                {[...new Set(sourceMajors.flatMap((m) => m.admissionScores.map((s) => s.method)))].map((key) => (
                  <option key={key} value={key}>
                    {admissionMethodLabel[key] || key}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Đối tượng xét tuyển
              <select value={applicantGroup} onChange={(e) => setApplicantGroup(e.target.value)}>
                <option value="">Tất cả đối tượng</option>
                {[...new Set(catalog.majors.flatMap((m) => m.admissionScores.map((s) => s.applicantGroup).filter(Boolean)))]
                  .sort()
                  .map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
              </select>
            </label>
            <label className="checkbox-label">
              <input type="checkbox" checked={verified} onChange={(e) => setVerified(e.target.checked)} /> Chỉ nguồn chính thức
            </label>
          </div>
        </details>
      </section>

      <div className="result-count">
        <span>
          Hiển thị <strong>{filtered.length}</strong> chương trình
        </span>
      </div>

      {combo.some((code) => scores.combinations.some((c) => c.code === code)) && (
        <Notice>
          Điểm tổ hợp của bạn:{' '}
          <strong>
            {scores.combinations
              .filter((c) => combo.includes(c.code))
              .map((c) => `${c.code}: ${c.total}/30`)
              .join(' · ')}
          </strong>{' '}
          (chưa cộng ưu tiên).
        </Notice>
      )}

      {filtered.length ? (
        <div className="major-grid">
          {currentPage.map((m) => (
            <PolicyTaggedMajorCard
              key={m.id}
              major={m}
              university={uniMap.get(m.universityId)}
              fit={m.fit}
              onDetail={setDetail}
            />
          ))}
        </div>
      ) : (
        <Empty title="Chưa có chương trình khớp bộ lọc" action={hasFilters && <Button onClick={reset}>Đặt lại bộ lọc</Button>}>
          Thử rút gọn từ khóa hoặc chọn "Tất cả".
        </Empty>
      )}

      {pages > 1 && (
        <div className="pagination">
          <Button
            disabled={activePage === 1}
            onClick={() => {
              setPage((p) => p - 1);
              window.scrollTo(0, 0);
            }}
            aria-label="Trang trước"
          >
            <ChevronLeft size={18} />
          </Button>
          <span>
            Trang {activePage} / {pages}
          </span>
          <Button
            disabled={activePage === pages}
            onClick={() => {
              setPage((p) => p + 1);
              window.scrollTo(0, 0);
            }}
            aria-label="Trang sau"
          >
            <ChevronRight size={18} />
          </Button>
        </div>
      )}

      {tuitionUnknown.length > 0 && (
        <section className="tuition-unknown-section tuition-unknown-programs">
          <h2>Chưa đủ dữ liệu học phí/năm</h2>
          <p className="caption">
            {tuitionUnknown.length} chương trình khớp các tiêu chí khác nhưng chưa có mức học phí/năm để lọc ≤ {budget} triệu.
          </p>
          <div className="major-grid">
            {tuitionUnknown.slice((activeTuitionPage - 1) * pageSize, activeTuitionPage * pageSize).map((m) => (
              <PolicyTaggedMajorCard
                key={m.id}
                major={m}
                university={uniMap.get(m.universityId)}
                fit={m.fit}
                onDetail={setDetail}
              />
            ))}
          </div>
          {tuitionPages > 1 && (
            <div className="pagination">
              <Button
                disabled={activeTuitionPage === 1}
                onClick={() => setTuitionPage((p) => p - 1)}
                aria-label="Trang ngành chưa có học phí trước"
              >
                <ChevronLeft size={18} />
              </Button>
              <span>
                Trang {activeTuitionPage} / {tuitionPages}
              </span>
              <Button
                disabled={activeTuitionPage === tuitionPages}
                onClick={() => setTuitionPage((p) => p + 1)}
                aria-label="Trang ngành chưa có học phí sau"
              >
                <ChevronRight size={18} />
              </Button>
            </div>
          )}
        </section>
      )}
      {detail && <MajorDetail major={detail} onClose={() => setDetail(null)} />}
    </>
  );
}

export function Universities() {
  const { catalog } = useApp();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  const filteredUnis = useMemo(
    () =>
      catalog.universities.filter((u) => {
        if (typeFilter === 'public' && u.institutionType !== 'public') return false;
        if (typeFilter === 'private' && u.institutionType !== 'private') return false;
        if (typeFilter === 'college' && u.educationLevel !== 'college') return false;
        if (search.trim()) {
          const hay = normalize(`${u.name} ${u.id} ${u.code || ''} ${u.province} ${u.system}`);
          if (!hay.includes(normalize(search.trim()))) return false;
        }
        return true;
      }),
    [catalog.universities, search, typeFilter],
  );

  const groups = [...new Set(filteredUnis.map((u) => u.system))];
  const title = (system) => `${system} (${filteredUnis.filter((u) => u.system === system).length})`;

  return (
    <>
      <PageTitle title={`${catalog.universities.length} trường và cơ sở đào tạo`}>
        Bao phủ Bắc – Trung – Nam trên toàn quốc (trường độc lập, đại học vùng và phân hiệu); không phải bảng xếp hạng.
      </PageTitle>

      <div className="uni-dir-bar">
        <div className="search-input">
          <Search size={16} />
          <input
            aria-label="Tìm trường trong danh bạ"
            placeholder="Tìm tên trường, mã trường hoặc tỉnh/TP…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select aria-label="Lọc loại hình trường" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="">Tất cả loại hình</option>
          <option value="public">Công lập</option>
          <option value="private">Tư thục</option>
          <option value="college">Bậc Cao đẳng</option>
        </select>
        {(search || typeFilter) && (
          <button
            type="button"
            className="ss-reset-chip"
            onClick={() => {
              setSearch('');
              setTypeFilter('');
            }}
          >
            <RotateCcw size={13} /> Đặt lại
          </button>
        )}
      </div>

      {groups.length ? (
        groups.map((system) => (
          <section key={system}>
            <div className="section-heading">
              <h2>{title(system)}</h2>
            </div>
            <div className="university-grid">
              {filteredUnis
                .filter((u) => u.system === system)
                .map((u) => {
                  const uniMajors = catalog.majors.filter((m) => m.universityId === u.id);
                  const tuitionSummary = getSchoolAnnualTuitionSummary(u, uniMajors);
                  const hasSupport = uniMajors.some((m) => getTuitionPolicyInfo(m, u).isTuitionSupport);
                  const hasStem = uniMajors.some((m) => getTuitionPolicyInfo(m, u).isStem);

                  return (
                    <article className="panel university-card" key={u.id}>
                      <div className={`university-cover school-${u.id}`}>
                        <span>{u.id}</span>
                        <small>{system === 'ĐHQG-HCM' ? 'VNU-HCM' : u.province.toUpperCase()}</small>
                      </div>
                      <div className="university-body">
                        <span className="field-label">
                          {u.code ? `Mã ${u.code} · ` : ''}
                          {u.province} · {u.institutionType === 'private' ? 'Tư thục' : 'Công lập'}
                        </span>
                        <h2>{u.name}</h2>
                        <p>{u.description}</p>
                        {(hasSupport || hasStem || tuitionSummary) && (
                          <div className="cu-school-badges" style={{ marginBottom: 10 }}>
                            {hasSupport && <span className="ug-tag-policy">Có ngành Miễn/Giảm HP</span>}
                            {hasStem && <span className="ug-tag-stem">STEM</span>}
                            {tuitionSummary && (
                              <span className="sp-meta-pill">
                                {tuitionSummary.replace(/^Học phí(?: tham khảo)?:\s*/i, '')}
                              </span>
                            )}
                          </div>
                        )}
                        <div className="section-heading">
                          <strong>{uniMajors.length} ngành / chương trình</strong>
                          <SourceLink source={u.source} />
                        </div>
                        <div className="uni-card-actions">
                          <Link className="button primary" to={`school?id=${encodeURIComponent(u.id)}`}>
                            Trang trường
                          </Link>
                          <Link className="button" to={`lookup?university=${u.id}`}>
                            Xem ngành <ArrowRight size={15} />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
            </div>
          </section>
        ))
      ) : (
        <Empty
          title="Không tìm thấy trường phù hợp"
          action={
            <Button
              type="button"
              onClick={() => {
                setSearch('');
                setTypeFilter('');
              }}
            >
              Đặt lại bộ lọc
            </Button>
          }
        >
          Thử đổi từ khóa hoặc chọn tất cả loại hình.
        </Empty>
      )}
    </>
  );
}

export function Sources() {
  const { catalog } = useApp();
  const coverage = computeCatalogCoverage(catalog.universities, catalog.majors);
  return (
    <>
      <PageTitle title="Nguồn dữ liệu & tiêu chuẩn đối chiếu">
        Đối chiếu ngày {catalog.updatedAt} · Mở nguồn gốc trực tiếp trong từng ngành và từng trường.
      </PageTitle>
      <section className="panel coverage-dashboard" aria-label="Bảng độ phủ dữ liệu UniGate">
        <div className="section-heading">
          <div>
            <h2>Tình trạng & độ phủ dữ liệu</h2>
            <p className="muted">Cập nhật tin tuyển sinh gần nhất: {newsReviewedAt}.</p>
          </div>
          <Link to="insights" className="button">
            Biểu đồ & bản đồ <ArrowRight size={15} />
          </Link>
        </div>
        <div className="coverage-kpis">
          <div>
            <span>Trường / cơ sở</span>
            <strong>{coverage.totalUniversities}</strong>
            <small>
              {coverage.universityCount} ĐH · {coverage.collegeCount} CĐ
            </small>
          </div>
          <div>
            <span>Công lập / Tư thục</span>
            <strong>
              {coverage.publicCount} / {coverage.privateCount}
            </strong>
            <small>toàn quốc (Bắc – Trung – Nam)</small>
          </div>
          <div>
            <span>Ngành / chương trình</span>
            <strong>{coverage.totalMajors.toLocaleString('vi-VN')}</strong>
            <small>23 lĩnh vực Bộ GD&ĐT</small>
          </div>
          <div>
            <span>Tin tuyển sinh</span>
            <strong>{admissionNews.length}</strong>
            <small>cập nhật {newsReviewedAt}</small>
          </div>
        </div>
        <div className="coverage-bars">
          {coverage.metrics.map((item) => (
            <div key={item.id} className="coverage-bar-row">
              <div className="coverage-bar-head">
                <span>{item.label}</span>
                <strong>
                  {item.count.toLocaleString('vi-VN')}/{item.total.toLocaleString('vi-VN')} ({item.percent}%)
                </strong>
              </div>
              <div className="bar-track">
                <span style={{ width: `${item.percent}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <Notice>
        Danh mục gồm {coverage.publicCount} trường/cơ sở công lập và {coverage.privateCount} trường tư thục (có bao gồm phân hiệu). Không tự điền điểm chuẩn, học phí hoặc mã ngành khi chưa có nguồn công bố.
      </Notice>

      <div className="panel">
        <h2>Phương pháp luận & chuẩn pháp lý áp dụng</h2>
        <ul className="sources-facts-list">
          <li>
            <strong>Trắc nghiệm Holland (RIASEC):</strong> 60 câu hỏi tiếng Việt (10 câu/nhóm, thang 1–5) biên soạn theo cấu trúc Holland SDS &amp; O*NET Interest Profiler; so khớp ngành bằng hồ sơ 6 chiều, không đánh giá năng lực học thuật.
          </li>
          <li>
            <strong>Điểm tốt nghiệp &amp; ưu tiên THPT:</strong> Áp dụng Chương trình GDPT 2018 (Thông tư 24/2024/TT-BGDĐT) và công thức giảm dần điểm ưu tiên từ mốc 22,5/30 theo Quy chế tuyển sinh của Bộ GD&amp;ĐT.
          </li>
          <li>
            <strong>Chính sách học phí &amp; tín dụng:</strong> Gắn nhãn tham khảo Sư phạm công lập (NĐ 116/2020 &amp; NĐ 60/2025), Miễn 100% / Giảm 70% học phí (NĐ 238/2025/NĐ-CP, Điều 15–16) và nhóm ngành STEM ưu đãi vay vốn (QĐ 29/2025/QĐ-TTg). Điều kiện áp dụng cụ thể phụ thuộc từng trường và khóa tuyển.
          </li>
        </ul>
        <a className="text-link" href="https://www.onetcenter.org/IP.html" target="_blank" rel="noreferrer">
          Tài liệu tham khảo O*NET Interest Profiler <ArrowRight size={15} />
        </a>
      </div>

      <div className="panel">
        <h2>Phạm vi dữ liệu từng trường</h2>
        <div className="source-list">
          {catalog.universities.map((u) => (
            <div key={u.id}>
              <Link to={`school?id=${encodeURIComponent(u.id)}`} className={`school-badge school-${u.id}`}>
                {u.id}
              </Link>
              <div>
                <h3>
                  <Link to={`school?id=${encodeURIComponent(u.id)}`} className="text-button">
                    {u.name}
                  </Link>
                </h3>
                <p className="caption">
                  {u.system} · {u.province} · {u.institutionType === 'private' ? 'Tư thục' : 'Công lập'}
                </p>
                <p>{u.coverage}</p>
                <SourceLink source={u.source} />
                <span className="caption"> · {u.source.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
