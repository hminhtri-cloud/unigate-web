import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Download,
  GitCompareArrows,
  History,
  Printer,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from './context';
import { date, downloadJson } from './api';
import { Button, Empty, Link, PageTitle, Radar } from './components';
import { describeHollandProfile, groups, majorChoiceKey } from '../shared/domain.mjs';
import { admissionProfileReady } from '../shared/admission-profile.mjs';
import { getRecommendedHollandFields } from '../shared/smart-suggestions.mjs';
import { HOLLAND_METHODOLOGY } from '../data/questions.mjs';
import './holland-opt.css';

export default function Results({ embedded = false, onRetake }) {
  const { results, user, catalog, scores, selectedMajors, updateSelectedMajors, notify } = useApp();
  const hasScores = admissionProfileReady(scores);
  const [selected, setSelected] = useState(null);
  const [compareId, setCompareId] = useState(null);
  const [showAllFields, setShowAllFields] = useState(false);

  const result = results.find((r) => r.id === selected) || results[0];
  const fallbackCompare = useMemo(
    () => (result ? results.find((r) => r.id !== result.id) || null : null),
    [results, result],
  );
  const compareResult = useMemo(() => {
    if (!compareId || !result) return null;
    const found = results.find((r) => r.id === compareId);
    return found && found.id !== result.id ? found : null;
  }, [compareId, results, result]);

  const hollandRecommendation = useMemo(
    () => (result ? getRecommendedHollandFields(result.scores, { majors: catalog?.majors || null }) : null),
    [result, catalog?.majors],
  );
  const rankedFields = hollandRecommendation?.rankedFields || [];
  const recommendedFields = hollandRecommendation?.pickedFields || [];
  const recommendedIdSet = useMemo(() => new Set(recommendedFields.map((f) => f.id)), [recommendedFields]);
  const visibleFields = showAllFields ? rankedFields : rankedFields.slice(0, Math.max(6, recommendedFields.length));

  if (!result) {
    return (
      <>
        {!embedded && <PageTitle title="Kết quả Holland" />}
        <Empty
          title="Chưa có kết quả Holland"
          action={
            onRetake ? (
              <Button className="primary" onClick={onRetake}>
                Làm bài Holland <ArrowRight size={15} />
              </Button>
            ) : (
              <Link to="holland" className="button primary">
                Làm bài Holland <ArrowRight size={15} />
              </Link>
            )
          }
        >
          Hoàn thành 30 hoặc 60 câu để xem hồ sơ RIASEC và 23 lĩnh vực đào tạo Bộ GD&ĐT phù hợp.
        </Empty>
      </>
    );
  }

  const order = Object.keys(groups).sort((a, b) => result.scores[b] - result.scores[a]);
  const uniform = new Set(Object.values(result.scores)).size === 1;
  const profile = describeHollandProfile(order);

  function applyRecommendedAndContinue() {
    if (!recommendedFields.length) {
      window.location.hash = '#/admission-scores';
      return;
    }
    const pickedIds = new Set(recommendedFields.map((f) => f.id));
    if (catalog?.majors?.length && updateSelectedMajors) {
      const pickedKeys = new Set();
      for (const m of catalog.majors) {
        const key = majorChoiceKey(m);
        if (pickedIds.has(key.split('|')[0])) pickedKeys.add(key);
      }
      const merged = [...new Set([...(selectedMajors || []), ...pickedKeys])];
      updateSelectedMajors(merged);
      notify?.(
        `Đã chọn nhanh ${recommendedFields.length} lĩnh vực hợp ${result.code} (${pickedKeys.size} ngành): ${recommendedFields.map((f) => f.name).join(', ')}.`,
      );
    }
    window.location.hash = '#/admission-scores';
  }

  function toggleQuickCompare() {
    if (compareResult) {
      setCompareId(null);
    } else if (fallbackCompare) {
      setCompareId(fallbackCompare.id);
    }
  }

  return (
    <div className="ug-holland-results">
      {!embedded ? (
        <PageTitle
          title={`Mã tính cách ${result.code}`}
          action={
            <div className="button-row no-print">
              {results.length > 1 && (
                <Button
                  type="button"
                  className={compareResult ? 'selected-button' : ''}
                  onClick={toggleQuickCompare}
                >
                  <GitCompareArrows size={14} /> {compareResult ? 'Đang so sánh' : 'So sánh lần trước'}
                </Button>
              )}
              <Button type="button" onClick={() => window.print()}>
                <Printer size={14} /> In
              </Button>
              <Button
                type="button"
                onClick={() => downloadJson('unigate-holland.json', { name: user?.name, ...result })}
              >
                <Download size={14} /> JSON
              </Button>
            </div>
          }
        />
      ) : (
        <div className="holland-result-actions no-print">
          <span className="muted">Ngày làm: {date(result.createdAt)}</span>
          <div className="button-row">
            {results.length > 1 && (
              <Button
                type="button"
                className={compareResult ? 'selected-button' : ''}
                onClick={toggleQuickCompare}
              >
                <GitCompareArrows size={14} /> {compareResult ? 'Đang so sánh' : 'So sánh lần trước'}
              </Button>
            )}
            {onRetake && (
              <Button type="button" onClick={onRetake}>
                <RotateCcw size={14} /> Làm lại
              </Button>
            )}
            <Button type="button" onClick={() => window.print()}>
              <Printer size={14} /> In
            </Button>
            <Button
              type="button"
              onClick={() => downloadJson('unigate-holland.json', { name: user?.name, ...result })}
            >
              <Download size={14} /> JSON
            </Button>
          </div>
        </div>
      )}

      {compareResult && (
        <div className="ug-hol-compare-banner no-print" role="status">
          <span>
            <GitCompareArrows size={15} />
            So sánh <b>{result.code}</b> ({date(result.createdAt)}) với <b>{compareResult.code}</b> ({date(compareResult.createdAt)})
          </span>
          <button
            type="button"
            className="text-link"
            onClick={() => setCompareId(null)}
            aria-label="Tắt chế độ so sánh"
          >
            <X size={14} /> Tắt so sánh
          </button>
        </div>
      )}

      <div className="result-layout">
        <section className="panel result-summary">
          <span className="pill">MÃ TÍNH CÁCH HOLLAND</span>
          <div className="holland-code">
            {[...result.code].map((k) => (
              <span key={k} style={{ color: groups[k].color }}>
                {k}
              </span>
            ))}
          </div>
          <h2>
            {uniform
              ? 'Hứng thú đồng đều cả 6 nhóm'
              : order
                  .slice(0, 3)
                  .map((k) => groups[k].name)
                  .join(' · ')}
          </h2>

          {uniform ? (
            <p className="muted">
              Bạn quan tâm khá đồng đều giữa 6 nhóm — hãy đối chiếu trực tiếp 23 lĩnh vực Bộ GD&ĐT bên dưới để chọn lọc.
            </p>
          ) : (
            <div className="holland-rich-copy">
              <p>
                <strong>Nét nổi bật:</strong> {profile.headline}
              </p>
              <p>{profile.blend}</p>
              <div className="holland-traits">
                <div>
                  <strong>Điểm mạnh</strong>
                  <span>{profile.strengths}</span>
                </div>
                <div>
                  <strong>Môi trường phù hợp</strong>
                  <span>{profile.environment}</span>
                </div>
              </div>
            </div>
          )}

          <div className="ug-holland-next no-print">
            <Button
              type="button"
              className="primary"
              title={`Tự chọn ${recommendedFields.length} lĩnh vực hợp nhất (${hollandRecommendation?.totalChoices || 0} ngành — ưu tiên ≥ 75%, sàn 75 ngành, trần mềm 150 ngành) và chuyển thẳng sang Bước 3: Nhập điểm`}
              onClick={applyRecommendedAndContinue}
            >
              <Sparkles size={15} />
              Chọn {recommendedFields.length} lĩnh vực &amp; nhập điểm
              <ArrowRight size={14} />
            </Button>
            <Link
              to={recommendedFields[0] ? `explore?field=${encodeURIComponent(recommendedFields[0].id)}` : 'explore'}
              className="button"
            >
              Tự chọn ngành
            </Link>
          </div>
        </section>

        <section className="panel radar-panel">
          <Radar scores={result.scores} />
          <div className="radar-score-breakdown">
            <div className="score-bars">
              {order.map((k) => {
                const score = result.scores[k];
                const prevScore = compareResult?.scores?.[k];
                const delta = prevScore != null ? score - prevScore : null;
                return (
                  <div key={k}>
                    <div>
                      <span>
                        <b style={{ color: groups[k].color }}>{k}</b> {groups[k].name}
                      </span>
                      <strong>
                        {score}/50
                        {delta != null && (
                          <span
                            className={`ug-hol-delta ${delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat'}`}
                            title={`Lần so sánh: ${prevScore}/50`}
                          >
                            {delta > 0 ? `+${delta}` : delta === 0 ? '=' : delta}
                          </span>
                        )}
                      </strong>
                    </div>
                    <div className="bar-track">
                      <span
                        style={{
                          width: `${(score / 50) * 100}%`,
                          background: groups[k].color,
                        }}
                      />
                      {prevScore != null && (
                        <i
                          className="ug-hol-prev-mark"
                          style={{ left: `${(prevScore / 50) * 100}%` }}
                          title={`Lần trước: ${prevScore}/50`}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* 23-MOET-field O*NET 30.0 6D field fit horizontal bar chart */}
      <section className="panel">
        <div className="section-heading">
          <div>
            <h2>Mức độ phù hợp 23 lĩnh vực Bộ GD&ĐT ({result.code})</h2>
            <p className="ug-field-chart-sub">
              Vạch dọc đánh dấu mốc hợp cao 75% (tự chọn {recommendedFields.length} lĩnh vực · {hollandRecommendation?.totalChoices || 0} ngành)
            </p>
          </div>
          <div className="button-row no-print">
            <button
              type="button"
              className="text-link"
              onClick={() => setShowAllFields((v) => !v)}
            >
              {showAllFields ? 'Thu gọn' : `Xem cả ${rankedFields.length} lĩnh vực`}
            </button>
          </div>
        </div>

        <div className="ug-field-bars">
          {visibleFields.map((f) => {
            const color = groups[f.holland?.[0]]?.color || 'var(--ug-accent)';
            const isRecommended = recommendedIdSet.has(f.id);
            return (
              <Link
                key={f.id}
                to={`explore?field=${f.id}`}
                className={`ug-field-bar-row ${isRecommended ? 'is-recommended' : ''}`}
                title={`${f.id} · ${f.shortHint || f.careers}`}
              >
                <div className="ug-field-bar-head">
                  <span>
                    <b style={{ color }}>{f.id}</b>
                    <span className="ug-field-bar-name">{f.name}</span>
                    <span className="ug-field-bar-meta">{f.holland}</span>
                  </span>
                  <strong>{f.fit}%</strong>
                </div>
                <div className="bar-track">
                  <span style={{ width: `${f.fit}%`, background: color, opacity: isRecommended ? 1 : 0.45 }} />
                  <i className="ug-field-bar-thresh" style={{ left: '75%' }} aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="ug-field-foot no-print">
          <span className="caption" style={{ margin: 0 }}>
            Nhấp bất kỳ lĩnh vực nào để xem nhóm ngành & trường đào tạo chi tiết.
          </span>
          <Button type="button" onClick={applyRecommendedAndContinue}>
            <Sparkles size={14} />
            Chọn {recommendedFields.length} lĩnh vực &amp; nhập điểm
            <ArrowRight size={14} />
          </Button>
        </div>

        <details className="ug-hol-science">
          <summary>
            <span className="ug-hol-science-summary-left">
              <BookOpen size={14} /> Nguồn cơ sở khoa học (Holland SDS & O*NET 6D)
            </span>
            <ChevronDown size={15} className="ug-hol-science-chev" />
          </summary>
          <div className="ug-hol-science-body">
            <div className="ug-hol-science-grid">
              <div className="ug-hol-science-card">
                <strong>Thang đo 60 câu (RIASEC)</strong>
                <p>{HOLLAND_METHODOLOGY.scoringSummary}</p>
              </div>
              <div className="ug-hol-science-card">
                <strong>Mô hình ghép 6 chiều O*NET 6D</strong>
                <p>{HOLLAND_METHODOLOGY.fieldFitFormula}</p>
              </div>
            </div>

            <strong style={{ fontSize: 12, color: 'var(--ug-text)' }}>Tài liệu tham khảo</strong>
            <ul className="ug-hol-science-refs">
              {HOLLAND_METHODOLOGY.references.map((ref) => (
                <li key={ref.id}>
                  <strong>{ref.citation}</strong> — {ref.role}
                </li>
              ))}
            </ul>
            <p className="ug-hol-science-note">{HOLLAND_METHODOLOGY.disclaimer}</p>
          </div>
        </details>
      </section>

      {results.length > 1 && (
        <section className="panel no-print">
          <div className="section-heading">
            <h2>
              <History size={16} /> Lịch sử & So sánh ({results.length} lần)
            </h2>
            {compareResult && (
              <button type="button" className="text-link" onClick={() => setCompareId(null)}>
                Tắt so sánh
              </button>
            )}
          </div>

          <div className="ug-hol-history-list">
            {results.map((r, idx) => {
              const isActive = result.id === r.id;
              const isCompared = compareResult?.id === r.id;
              return (
                <div
                  key={r.id}
                  className={`ug-hol-history-row ${isActive ? 'is-active' : ''} ${isCompared ? 'is-compared' : ''}`}
                >
                  <div className="ug-hol-history-info">
                    <span className="ug-hol-history-code">{r.code}</span>
                    <span className="ug-hol-history-date">{date(r.createdAt)}</span>
                    {idx === 0 && <span className="ug-hol-history-tag">Mới nhất</span>}
                    {isActive && <span className="ug-hol-history-tag">Đang xem</span>}
                    {isCompared && <span className="ug-hol-history-tag">Đối chiếu</span>}
                  </div>
                  <div className="ug-hol-history-actions">
                    {!isActive && (
                      <Button
                        type="button"
                        onClick={() => {
                          setSelected(r.id);
                          if (compareId === r.id) setCompareId(result.id);
                        }}
                      >
                        Xem <ArrowRight size={13} />
                      </Button>
                    )}
                    {!isActive && (
                      <Button
                        type="button"
                        className={isCompared ? 'selected-button' : ''}
                        onClick={() => setCompareId(isCompared ? null : r.id)}
                      >
                        <GitCompareArrows size={13} /> {isCompared ? 'Bỏ đối chiếu' : 'So sánh'}
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
