import React, { useMemo } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  Compass,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { useApp } from './context';
import { Link } from './components';
import { fields, majorChoiceKey } from '../shared/domain.mjs';
import { admissionProfileReady } from '../shared/admission-profile.mjs';
import { estimateCombinationPercentile } from '../shared/score-percentiles.mjs';
import DashboardTracker from './DashboardTracker';
import './tools-opt.css';

const fmtShort = (n) => Number(n).toFixed(1).replace('.', ',');

export default function Dashboard() {
  const { user, results, wishes, scores, selectedMajors, catalog } = useApp();
  const hasScores = admissionProfileReady(scores);
  const latestHolland = results[0];

  const fieldCount = Object.keys(fields).length;
  const uniqueMajorCount = useMemo(() => {
    const majors = catalog?.majors || [];
    if (!majors.length) return 0;
    return new Set(majors.map((m) => majorChoiceKey(m))).size;
  }, [catalog]);

  const topCombo = useMemo(() => {
    const list = scores?.combinations || [];
    return list.length ? list.reduce((a, b) => (b.total > a.total ? b : a)) : null;
  }, [scores]);

  const topPct = useMemo(
    () => (topCombo ? estimateCombinationPercentile(topCombo.code, topCombo.total) : null),
    [topCombo],
  );

  const scoreMeta = useMemo(() => {
    if (topPct && topCombo) {
      return `${topCombo.code} ${fmtShort(topCombo.total)} · Top ${String(topPct.topPercent).replace('.', ',')}%`;
    }
    if (topCombo) return `${topCombo.code} ${fmtShort(topCombo.total)}/30`;
    if (scores?.dgnl) return `ĐGNL ${scores.dgnl}/1200`;
    return 'Tổ hợp, ĐGNL & phân vị';
  }, [topPct, topCombo, scores?.dgnl]);

  const steps = [
    {
      num: '01',
      title: '1. Tính cách',
      to: 'holland',
      Icon: Compass,
      done: Boolean(latestHolland),
      meta: latestHolland ? `${latestHolland.code} · ${fieldCount} nhóm` : `Holland RIASEC · ${fieldCount} nhóm`,
    },
    {
      num: '02',
      title: '2. Chọn ngành',
      to: 'explore',
      Icon: BookOpen,
      done: selectedMajors.length > 0,
      meta: selectedMajors.length > 0
        ? `${selectedMajors.length} ngành đã chọn`
        : uniqueMajorCount > 0
          ? `${uniqueMajorCount} ngành`
          : `${fieldCount} nhóm ngành`,
    },
    {
      num: '03',
      title: '3. Nhập điểm',
      to: 'admission-scores',
      Icon: UserRound,
      done: hasScores,
      meta: scoreMeta,
    },
    {
      num: '04',
      title: '4. Gợi ý trường',
      to: selectedMajors.length ? 'suggestions?mode=majors' : 'suggestions?mode=holland',
      Icon: Sparkles,
      done: wishes.length > 0,
      meta: wishes.length > 0
        ? `${wishes.length} NV đã lưu`
        : hasScores && (selectedMajors.length > 0 || latestHolland)
          ? 'Sẵn sàng lọc trường phù hợp'
          : 'Học phí · Khu vực · Miễn HP',
    },
  ];

  // Smart "Bước tiếp theo khuyên dùng": matches the first uncompleted milestone cleanly
  const recommendedIdx = !latestHolland && !selectedMajors.length
    ? 0
    : !selectedMajors.length
      ? 1
      : !hasScores
        ? 2
        : wishes.length === 0
          ? 3
          : -1;

  const nextStep = recommendedIdx === 0
    ? { to: 'holland', label: 'Bắt đầu từ Holland' }
    : recommendedIdx === 1
      ? { to: 'explore', label: 'Tiếp: Chọn ngành học' }
      : recommendedIdx === 2
        ? { to: 'admission-scores', label: 'Tiếp: Nhập điểm & phân vị' }
        : { to: selectedMajors.length ? 'suggestions?mode=majors' : 'suggestions?mode=holland', label: 'Xem danh sách trường gợi ý' };

  return (
    <div className="ug-dash-minimal">
      <header className="ug-dash-header">
        <div>
          <h1>Chào {user.name.split(' ').at(-1)} 👋</h1>
          <p>4 bước từ tính cách & điểm số đến danh sách nguyện vọng.</p>
        </div>
        <div className="button-row">
          {wishes.length > 0 && (
            <Link to="wishes" className="button">
              <Bookmark size={15} /> {wishes.length} nguyện vọng
            </Link>
          )}
          <Link to={nextStep.to} className="button primary">
            {nextStep.label} <ArrowRight size={15} />
          </Link>
        </div>
      </header>

      <section className="ug-four-steps" aria-label="Lộ trình 4 bước chọn trường">
        {steps.map(({ num, title, to, Icon, done, meta }, idx) => {
          const isNext = idx === recommendedIdx;
          return (
            <Link
              key={to}
              to={to}
              className={`ug-step-card ${done ? 'done' : ''} ${isNext ? 'is-next' : ''}`}
              aria-current={isNext ? 'step' : undefined}
            >
              <div className="ug-step-head">
                <span className="ug-step-icon"><Icon size={18} /></span>
                {isNext ? (
                  <span className="ug-step-next-badge">Tiếp theo</span>
                ) : (
                  <span className="ug-step-num">{done ? <Check size={14} /> : num}</span>
                )}
              </div>
              <strong>{title}</strong>
              <small>{meta}</small>
            </Link>
          );
        })}
      </section>

      <DashboardTracker />
    </div>
  );
}
