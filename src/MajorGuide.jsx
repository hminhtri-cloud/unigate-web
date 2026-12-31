import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  Building2,
  Check,
  Compass,
  ExternalLink,
  Link2,
  Search,
} from 'lucide-react';
import { Button, Link, Modal, SchoolDetail } from './components';
import { money, normalize } from './api';
import {
  admissionMethodLabel,
  fields,
  groups,
  schoolDiscoveryPriority,
  thptSortingScore,
} from '../shared/domain.mjs';
import {
  annualEstimateLabel,
  durationLabel,
  estimatedAnnualTuition,
} from '../shared/programme-facts.mjs';
import { featuredForField } from '../data/school-profiles.mjs';
import { majorGuide } from '../shared/major-guides.mjs';
import { getTuitionPolicyInfo } from '../shared/score-percentiles.mjs';
import { majorHasAptitudeExam } from '../shared/aptitude-exams.mjs';
import { getSchoolAnnualTuitionSummary } from '../shared/school-tuition-ranges.mjs';
import './major-opt.css';

function OfficialLink({ url, children }) {
  return (
    <a className="source-link" href={url} target="_blank" rel="noreferrer">
      {children} <ExternalLink size={12} />
    </a>
  );
}

function formatScoreValue(score) {
  if (!score || !Number.isFinite(score.value)) return '';
  return score.value.toLocaleString('vi-VN', {
    minimumFractionDigits: score.scale === 30 ? 2 : 0,
    maximumFractionDigits: 2,
  });
}

function pickPrimaryCutoff(rawMajor) {
  if (!rawMajor?.admissionScores?.length) return null;
  const thpt = thptSortingScore(rawMajor);
  if (thpt) return thpt;
  const s2026 = rawMajor.admissionScores.find(
    (s) => s.year === 2026 && Number.isFinite(s.value) && (!s.scoreType || s.scoreType === 'cutoff'),
  );
  return s2026 || rawMajor.admissionScores.find((s) => Number.isFinite(s.value)) || null;
}

function formatCutoffMethod(score) {
  if (!score) return '';
  if (score.method === 'thpt') return `THPT ${score.year}`;
  if (score.method === 'thpt-equivalent') return `Quy đổi THPT ${score.year}`;
  if (score.method === 'composite') return `Tổng hợp ${score.year}`;
  if (score.method === 'dgnl') return `ĐGNL ${score.year}`;
  return `${score.methodLabel || admissionMethodLabel[score.method] || score.method} ${score.year}`;
}

function formatProgramTuition(rawMajor, university, policy) {
  if (policy?.tuitionSupport?.fullExempt) {
    return {
      text: policy.tuitionSupport.shortLabel,
      note: policy.tuitionSupport.id === 'teacher-free' ? 'NĐ 116 & NĐ 60/2025' : 'NĐ 238/2025 Đ.15',
      isPolicy: true,
    };
  }
  if (rawMajor?.tuition) {
    const t = rawMajor.tuition;
    const est = estimatedAnnualTuition(rawMajor);
    if (est) {
      return {
        text: annualEstimateLabel(est).replace(/^khoảng /, '~'),
        note: t.year ? `Năm ${t.year}` : 'Theo chương trình',
        isPolicy: false,
      };
    }
    const range = `${t.approximate ? '~' : ''}${money(t.value)}${t.maxValue && t.maxValue !== t.value ? `–${money(t.maxValue)}` : ''}/${t.period}`;
    return {
      text: range,
      note: t.year ? `Năm ${t.year}` : 'Theo công bố',
      isPolicy: false,
    };
  }
  if (policy?.tuitionSupport) {
    return {
      text: policy.tuitionSupport.shortLabel,
      note: 'NĐ 238/2025',
      isPolicy: true,
    };
  }
  const ref = getSchoolAnnualTuitionSummary(university);
  if (ref) {
    return {
      text: ref.replace(/^Học phí(?: tham khảo)?:\s*/i, ''),
      note: 'Tham khảo trường',
      isPolicy: false,
    };
  }
  return null;
}

export function MajorGuide({ choice, catalog, selected, onToggle, onClose }) {
  const guide = useMemo(
    () => majorGuide(choice, catalog.majors, catalog.universities),
    [choice, catalog],
  );
  const featured = useMemo(
    () => featuredForField(choice.field, catalog.universities, catalog.majors),
    [choice.field, catalog],
  );

  const [schoolDetail, setSchoolDetail] = useState(null);
  const [schoolQuery, setSchoolQuery] = useState('');

  // Explicit Escape key handler: close MajorGuide when no nested SchoolDetail modal is open
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && !schoolDetail) {
        e.preventDefault();
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, schoolDetail]);

  const { schoolRows, topPolicy, hasAptitude, uniqueSources } = useMemo(() => {
    const rawById = new Map(catalog.majors.map((m) => [m.id, m]));
    const univById = new Map(catalog.universities.map((u) => [u.id, u]));
    const grouped = new Map();

    let bestPolicy = null;
    let aptitude = false;
    const sourcesMap = new Map();

    const policyRank = (p) => {
      const id = p?.tuitionSupport?.id;
      if (id === 'teacher-free') return 3;
      if (id === 'exempt-100') return 2;
      if (id === 'reduce-70' || id === 'reduce-70-college') return 1;
      return 0;
    };

    for (const prog of guide.programs) {
      const rawMajor = rawById.get(prog.id);
      const university = univById.get(prog.universityId);
      if (!university) continue;

      const policy = rawMajor ? getTuitionPolicyInfo(rawMajor, university) : null;
      if (policyRank(policy) > policyRank(bestPolicy)) bestPolicy = policy;
      if (rawMajor && majorHasAptitudeExam(rawMajor)) aptitude = true;

      const primaryCutoff = pickPrimaryCutoff(rawMajor);
      const tuitionInfo = formatProgramTuition(rawMajor, university, policy);

      if (prog.evidence?.url && !sourcesMap.has(prog.evidence.url)) {
        sourcesMap.set(prog.evidence.url, {
          url: prog.evidence.url,
          label: `${university.id} · Chương trình đào tạo`,
          verified: true,
        });
      }
      if (prog.duration?.source && !sourcesMap.has(prog.duration.source)) {
        sourcesMap.set(prog.duration.source, {
          url: prog.duration.source,
          label: `${university.id} · Thời lượng chương trình`,
          verified: true,
        });
      }
      if (prog.catalogSource?.url && !sourcesMap.has(prog.catalogSource.url)) {
        sourcesMap.set(prog.catalogSource.url, {
          url: prog.catalogSource.url,
          label: `${university.id} · ${prog.catalogSource.kind === 'secondary' ? 'Tham khảo' : 'Tuyển sinh'}`,
          verified: prog.catalogSource.kind !== 'secondary',
        });
      }

      if (!grouped.has(university.id)) {
        grouped.set(university.id, {
          university,
          programs: [],
          bestCutoff: null,
          tuitionInfo: null,
          duration: null,
          hasEvidence: false,
        });
      }
      const row = grouped.get(university.id);
      row.programs.push({ prog, rawMajor, primaryCutoff, tuitionInfo, policy });
      if (prog.evidence) row.hasEvidence = true;
      if (!row.duration && prog.duration) row.duration = prog.duration;

      // Pick best cutoff for the school row (prefer direct /30 THPT 2026)
      if (primaryCutoff) {
        const cur = row.bestCutoff;
        const isThpt = (s) => ['thpt', 'thpt-equivalent'].includes(s.method) && s.scale === 30;
        if (
          !cur ||
          (isThpt(primaryCutoff) && !isThpt(cur)) ||
          (isThpt(primaryCutoff) === isThpt(cur) && primaryCutoff.value > cur.value)
        ) {
          row.bestCutoff = primaryCutoff;
        }
      }
      if (!row.tuitionInfo && tuitionInfo) {
        row.tuitionInfo = tuitionInfo;
      } else if (tuitionInfo?.isPolicy && !row.tuitionInfo?.isPolicy) {
        row.tuitionInfo = tuitionInfo;
      }
    }

    const rows = [...grouped.values()].sort(
      (a, b) =>
        schoolDiscoveryPriority(a.university.id, choice.field) -
          schoolDiscoveryPriority(b.university.id, choice.field) ||
        a.university.name.localeCompare(b.university.name, 'vi'),
    );

    const sources = [...sourcesMap.values()].sort((a, b) => Number(b.verified) - Number(a.verified));

    return {
      schoolRows: rows,
      topPolicy: bestPolicy,
      hasAptitude: aptitude,
      uniqueSources: sources,
    };
  }, [guide.programs, catalog.majors, catalog.universities, choice.field]);

  const filteredSchoolRows = useMemo(() => {
    const q = normalize(schoolQuery.trim());
    if (!q) return schoolRows;
    return schoolRows.filter(({ university, programs }) =>
      normalize(
        `${university.id} ${university.name} ${university.province} ${programs.map((p) => p.prog.name).join(' ')}`,
      ).includes(q),
    );
  }, [schoolRows, schoolQuery]);

  const isStem = Boolean(fields[choice.field]?.stem);
  const durationSummary = guide.durationRanges
    .map((r) => {
      const span =
        r.min === r.max
          ? `${r.min.toLocaleString('vi-VN')} năm`
          : `${r.min.toLocaleString('vi-VN')}–${r.max.toLocaleString('vi-VN')} năm`;
      return guide.durationRanges.length > 1
        ? `${r.level === 'college' ? 'CĐ' : 'ĐH'} ${span}`
        : span;
    })
    .join(' · ');

  return (
    <Modal title={`Tìm hiểu ngành: ${guide.name}`} onClose={onClose}>
      <div className="mg-root">
        {/* Compact high-signal meta strip */}
        <div className="mg-meta-strip">
          {choice.primaryCode && (
            <span className="mg-chip accent" title="Mã ngành đào tạo chính thức Bộ GD&ĐT">
              Mã ngành {choice.primaryCode}
            </span>
          )}
          <span className="mg-chip accent">
            {choice.field} · {guide.field}
          </span>
          {choice.moetGroup && (
            <span className="mg-chip" title="Nhóm ngành theo Bộ GD&ĐT">
              Nhóm ngành {choice.moetGroup.code} · {choice.moetGroup.name}
            </span>
          )}
          <span className="mg-chip">
            {schoolRows.length} trường · {guide.programs.length} chương trình
          </span>
          {durationSummary && <span className="mg-chip">{durationSummary}</span>}
          {isStem && (
            <span className="mg-chip stem" title="Nhóm ngành STEM · Ưu đãi vay vốn QĐ 29/2025/QĐ-TTg">
              STEM
            </span>
          )}
          {topPolicy?.tuitionSupport && (
            <span className="mg-chip tuition" title={topPolicy.tuitionSupport.detail}>
              {topPolicy.tuitionSupport.shortLabel}
            </span>
          )}
          {hasAptitude && (
            <span className="mg-chip aptitude" title="Một số trường xét tổ hợp thi năng khiếu">
              Có thi năng khiếu
            </span>
          )}
        </div>

        {(guide.isGroup || guide.isVariant) && (
          <div className="mg-compact-note">
            {guide.isGroup
              ? 'Nhóm / song ngành: chương trình học và bằng cấp cụ thể phụ thuộc quy tắc phân ngành của từng trường.'
              : 'Chương trình đặc thù (CLC / liên kết / cơ sở khác): kiểm tra kỹ học phí và chuẩn đầu ra của từng trường bên dưới.'}
          </div>
        )}

        {/* Section 1: Học gì · Tố chất hợp */}
        <section className="mg-section first">
          <div className="mg-two-col">
            <div className="mg-card">
              <h4>
                <BookOpen size={15} /> Học gì?
              </h4>
              <ul className="mg-list">
                {guide.learn.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="mg-try-box">
                <strong>Thử nhanh:</strong> {guide.tryIt}
              </div>
            </div>

            <div className="mg-card">
              <h4>
                <Compass size={15} /> Tố chất hợp
              </h4>
              <div className="mg-holland-row">
                {[...guide.holland].map((code) => (
                  <span key={code} className="mg-holland-pill">
                    <span
                      className="mg-holland-dot"
                      style={{ background: groups[code]?.color || 'var(--ug-accent)' }}
                    />
                    {code} · {groups[code]?.name}
                  </span>
                ))}
              </div>
              <p className="mg-trait-text">{guide.interests}.</p>
              <div className="mg-skill-chips">
                {guide.skills.map((skill) => (
                  <span key={skill} className="mg-skill-chip">
                    {skill.trim()}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Cơ hội nghề nghiệp */}
        <section className="mg-section">
          <h3 className="mg-section-title">
            <Briefcase size={15} /> Cơ hội nghề nghiệp
          </h3>
          <ul className="mg-career-grid">
            {guide.careers.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mg-subnote">
            Vị trí thực tế phụ thuộc bậc học, chuyên môn, ngoại ngữ và điều kiện hành nghề của từng lĩnh vực.
          </p>
        </section>

        {/* Section 3: Trường đào tạo kèm điểm chuẩn 2026 & học phí */}
        <section className="mg-section">
          <div className="mg-section-head">
            <h3 className="mg-section-title">
              <Building2 size={15} /> Trường đào tạo ({schoolRows.length}) · Điểm chuẩn 2026 & Học phí
            </h3>
            {schoolRows.length > 5 && (
              <div className="search-input mg-school-search">
                <Search size={13} />
                <input
                  aria-label="Tìm trường đào tạo ngành này"
                  placeholder="Lọc theo tên hoặc mã trường…"
                  value={schoolQuery}
                  onChange={(e) => setSchoolQuery(e.target.value)}
                />
              </div>
            )}
          </div>

          {featured.length > 0 && (
            <div className="mg-featured-strip">
              <span>Tiêu biểu lĩnh vực:</span>
              {featured.slice(0, 5).map(({ university }) => (
                <button
                  key={university.id}
                  type="button"
                  className="mg-featured-btn"
                  onClick={() => setSchoolDetail(university)}
                  title={`Xem thông tin ${university.name}`}
                >
                  {university.id}
                </button>
              ))}
            </div>
          )}

          <div className="mg-school-list">
            {filteredSchoolRows.map(({ university, programs, bestCutoff, tuitionInfo, duration, hasEvidence }) => {
              const showExpand = hasEvidence || programs.length > 1 || Boolean(duration);
              return (
                <article key={university.id} className="mg-school-card">
                  <div className="mg-school-row">
                    <div className="mg-school-info">
                      <div className="mg-school-name-line">
                        <span className="mg-school-code">{university.id}</span>
                        <Link
                          to={`school?id=${encodeURIComponent(university.id)}`}
                          className="mg-school-link"
                          onClick={onClose}
                        >
                          {university.name}
                        </Link>
                      </div>
                      <div className="mg-school-sub">
                        <span>
                          {university.province} · {university.institutionType === 'private' ? 'Tư thục' : 'Công lập'}
                        </span>
                        {programs.length > 1 && <span>· {programs.length} CT</span>}
                        <button
                          type="button"
                          className="mg-quick-view-btn"
                          onClick={() => setSchoolDetail(university)}
                        >
                          Xem nhanh
                        </button>
                      </div>
                    </div>

                    <div className="mg-school-metric">
                      {bestCutoff ? (
                        <>
                          <strong>
                            {formatScoreValue(bestCutoff)}
                            {bestCutoff.scale != null ? `/${bestCutoff.scale}` : 'đ'}
                          </strong>
                          <small>{formatCutoffMethod(bestCutoff)}</small>
                        </>
                      ) : (
                        <span className="mg-muted">Chưa có ĐC 2026</span>
                      )}
                    </div>

                    <div className="mg-school-metric">
                      {tuitionInfo ? (
                        <>
                          <strong>{tuitionInfo.text}</strong>
                          <small>
                            {tuitionInfo.note}
                            {duration ? ` · ${duration.years.toLocaleString('vi-VN')} năm` : ''}
                          </small>
                        </>
                      ) : duration ? (
                        <>
                          <strong>{durationLabel(duration)}</strong>
                          <small>Chưa có học phí</small>
                        </>
                      ) : (
                        <span className="mg-muted">Xem trang trường</span>
                      )}
                    </div>
                  </div>

                  {showExpand && (
                    <details className="mg-prog-details">
                      <summary>
                        {hasEvidence
                          ? 'Xem nội dung đối chiếu chương trình'
                          : programs.length > 1
                            ? `Xem ${programs.length} chương trình tại ${university.id}`
                            : 'Xem thời lượng & mã ngành'}
                      </summary>
                      <div className="mg-prog-list">
                        {programs.map(({ prog, primaryCutoff }) => (
                          <div key={prog.id} className="mg-prog-item">
                            <div className="mg-prog-item-head">
                              <strong>{prog.name}</strong>
                              <small>
                                {prog.educationLevel === 'college' ? 'Cao đẳng' : 'Đại học'}
                                {prog.code ? ` · Mã ${prog.code}` : ''}
                                {primaryCutoff
                                  ? ` · ${formatScoreValue(primaryCutoff)}${primaryCutoff.scale != null ? `/${primaryCutoff.scale}` : 'đ'} (${formatCutoffMethod(primaryCutoff)})`
                                  : ''}
                              </small>
                            </div>
                            {prog.evidence ? (
                              <>
                                {prog.evidence.learn.length > 0 && (
                                  <ul className="mg-list">
                                    {prog.evidence.learn.slice(0, 3).map((l) => (
                                      <li key={l}>{l}</li>
                                    ))}
                                  </ul>
                                )}
                                <blockquote className="mg-prog-quote">
                                  {prog.evidence.durationQuote} ({prog.evidence.years.toLocaleString('vi-VN')} năm)
                                </blockquote>
                                <OfficialLink url={prog.evidence.url}>
                                  Trang giới thiệu chương trình · Đối chiếu {prog.evidence.checkedAt}
                                </OfficialLink>
                              </>
                            ) : prog.duration ? (
                              <>
                                <small>
                                  Thời lượng đối chiếu: <strong>{durationLabel(prog.duration)}</strong> · {prog.duration.quote}
                                </small>
                                <OfficialLink url={prog.duration.source}>Nguồn thời lượng</OfficialLink>
                              </>
                            ) : (
                              prog.catalogSource && (
                                <OfficialLink url={prog.catalogSource.url}>
                                  {prog.catalogSource.kind === 'secondary' ? 'Nguồn tham khảo' : 'Danh mục trường'}
                                </OfficialLink>
                              )
                            )}
                          </div>
                        ))}
                      </div>
                    </details>
                  )}
                </article>
              );
            })}

            {filteredSchoolRows.length === 0 && (
              <p className="mg-subnote">Không có trường nào khớp từ khóa “{schoolQuery}”.</p>
            )}
          </div>
        </section>

        {/* Section 4: Nguồn đối chiếu */}
        <section className="mg-section">
          <h3 className="mg-section-title">
            <Link2 size={15} /> Nguồn đối chiếu
          </h3>
          <div className="mg-sources-list">
            {uniqueSources.slice(0, 5).map((src) => (
              <OfficialLink key={src.url} url={src.url}>
                {src.label}
              </OfficialLink>
            ))}
          </div>
          {uniqueSources.length > 5 && (
            <details className="mg-prog-details">
              <summary>Xem thêm {uniqueSources.length - 5} nguồn trường khác</summary>
              <div className="mg-sources-list" style={{ marginTop: 8 }}>
                {uniqueSources.slice(5).map((src) => (
                  <OfficialLink key={src.url} url={src.url}>
                    {src.label}
                  </OfficialLink>
                ))}
              </div>
            </details>
          )}
          <p className="mg-subnote">
            Hướng nghiệp tham chiếu chuẩn Holland RIASEC / O*NET Interest Profiler.
            {topPolicy?.tuitionSupport?.id === 'teacher-free'
              ? ' Chính sách Sư phạm theo NĐ 116/2020/NĐ-CP & NĐ 60/2025/NĐ-CP.'
              : topPolicy?.tuitionSupport
                ? ' Chính sách miễn/giảm học phí theo NĐ 238/2025/NĐ-CP.'
                : ''}
            {isStem ? ' Ưu đãi vay vốn STEM tham chiếu QĐ 29/2025/QĐ-TTg.' : ''}
            {' '}Điểm chuẩn và học phí luôn đối chiếu theo đề án chính thức của từng trường năm 2026.
          </p>
        </section>

        {/* Sticky Primary CTA Footer */}
        <div className="mg-footer-actions">
          <Button
            type="button"
            className={selected ? 'selected-button' : 'primary'}
            aria-pressed={selected}
            onClick={onToggle}
          >
            {selected ? (
              <>
                <Check size={16} /> Đã chọn · Bỏ chọn ngành này
              </>
            ) : (
              'Chọn ngành này'
            )}
          </Button>
          <Button type="button" onClick={onClose}>
            Đóng <kbd className="mg-kbd">Esc</kbd>
          </Button>
        </div>
      </div>

      {schoolDetail && (
        <SchoolDetail
          university={schoolDetail}
          field={choice.field}
          onClose={() => setSchoolDetail(null)}
        />
      )}
    </Modal>
  );
}
