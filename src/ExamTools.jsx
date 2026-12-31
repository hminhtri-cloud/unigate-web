import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  Coins,
  HelpCircle,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { useApp } from './context';
import { money, normalize } from './api';
import { Link, PageTitle } from './components';
import { comparableAnnualTuition, subjects as subjectLabels } from '../shared/domain.mjs';
import {
  ADMISSION_GLOSSARY,
  PRIORITY_AREA_POINTS,
  PRIORITY_GROUP_POINTS,
  calculateGraduationScore,
  calculatePriorityBonus,
  estimateBonusPointsFromExtras,
  estimateCollegeCost,
} from '../shared/admission-tools.mjs';
import './tools-opt.css';

const CERT_PRESETS = [
  { value: 0, label: 'Không có / không cộng' },
  { value: 0.5, label: 'IELTS 5.5–6.0 / TOEFL ≥60 / TOEIC ≥700 (+0,5đ tham khảo)' },
  { value: 1.0, label: 'IELTS 6.5–7.0 / TOEFL ≥79 / TOEIC ≥850 (+1,0đ tham khảo)' },
  { value: 1.5, label: 'IELTS ≥7.5 / TOEFL ≥95 (+1,5đ tham khảo)' },
];

const AWARD_PRESETS = [
  { value: 0, label: 'Không có giải HSG / khuyến khích' },
  { value: 0.5, label: 'Giải Ba / KK cấp tỉnh (+0,5đ tham khảo)' },
  { value: 1.0, label: 'Giải Nhất / Nhì cấp tỉnh (+1,0đ tham khảo)' },
  { value: 1.5, label: 'Giải KK cấp quốc gia (+1,5đ tham khảo)' },
  { value: 2.0, label: 'Giải Nhất / Nhì / Ba cấp quốc gia (+2,0đ tham khảo)' },
];

const COST_PRESETS = [
  { id: 'pub-std', label: 'Công lập chuẩn', sub: '25tr/năm', annualMillion: 25, years: 4, increasePct: 5 },
  { id: 'pub-auto', label: 'Công lập tự chủ', sub: '42tr/năm', annualMillion: 42, years: 4, increasePct: 6 },
  { id: 'pedagogy', label: 'Sư phạm (NĐ 116)', sub: '0đ/năm', annualMillion: 0, years: 4, increasePct: 0 },
  { id: 'private', label: 'Tư thục', sub: '60tr/năm', annualMillion: 60, years: 4, increasePct: 5 },
];

const PRIORITY_GLOSSARY_CATS = ['Tất cả', 'Điểm số', 'Quy trình', 'Nguyện vọng', 'Phương thức', 'Kỳ thi'];

const fmtVi = (n, digits = 2) => Number(n || 0).toFixed(digits).replace('.', ',');

function ScoreCalculators() {
  const { scores, notify } = useApp();

  const savedEntries = useMemo(() => {
    const subs = scores?.subjects || {};
    const orderedKeys = scores?.admissionProfile?.examSubjects?.length
      ? scores.admissionProfile.examSubjects.filter((k) => Number.isFinite(Number(subs[k])))
      : Object.keys(subs).filter((k) => Number.isFinite(Number(subs[k])));
    const seen = new Set(orderedKeys);
    for (const k of Object.keys(subs)) {
      if (!seen.has(k) && Number.isFinite(Number(subs[k]))) orderedKeys.push(k);
    }
    return orderedKeys.slice(0, 4).map((k) => [k, Number(subs[k])]);
  }, [scores]);

  const savedCombos = useMemo(
    () => [...(scores?.combinations || [])].sort((a, b) => b.total - a.total),
    [scores],
  );
  const savedTopCombo = savedCombos[0] || null;
  const hasSavedExamScores = savedEntries.length > 0;
  const hasSavedPriorityProfile = Boolean(savedTopCombo || scores?.admissionProfile?.extras);
  const savedExtras = scores?.admissionProfile?.extras;
  const savedBonus = useMemo(() => estimateBonusPointsFromExtras(savedExtras), [savedExtras]);

  const [exams, setExams] = useState(() => [
    savedEntries[0]?.[1] ?? 8,
    savedEntries[1]?.[1] ?? 7.5,
    savedEntries[2]?.[1] ?? 8,
    savedEntries[3]?.[1] ?? 7.5,
  ]);
  const [gpa10, setGpa10] = useState(8.0);
  const [gpa11, setGpa11] = useState(8.2);
  const [gpa12, setGpa12] = useState(8.4);
  const [bonus, setBonus] = useState(0);
  const [gradPriority, setGradPriority] = useState(0);

  const [rawTotal, setRawTotal] = useState(() => savedTopCombo?.total ?? 24.5);
  const [selectedComboCode, setSelectedComboCode] = useState(() => savedTopCombo?.code || '');
  const [area, setArea] = useState(() =>
    PRIORITY_AREA_POINTS[savedExtras?.priority?.area] ? savedExtras.priority.area : 'KV3',
  );
  const [group, setGroup] = useState(() =>
    PRIORITY_GROUP_POINTS[savedExtras?.priority?.group] ? savedExtras.priority.group : 'none',
  );
  const [certBonus, setCertBonus] = useState(() => savedBonus.certBonus);
  const [awardBonus, setAwardBonus] = useState(() => savedBonus.awardBonus);
  const [otherBonus, setOtherBonus] = useState(0);

  const syncGradFromSaved = useCallback(
    (silent = false) => {
      if (!savedEntries.length) return;
      setExams([
        savedEntries[0]?.[1] ?? 8,
        savedEntries[1]?.[1] ?? 7.5,
        savedEntries[2]?.[1] ?? 8,
        savedEntries[3]?.[1] ?? 7.5,
      ]);
      if (!silent) notify('Đã lấy 4 môn thi từ hồ sơ điểm của bạn.');
    },
    [savedEntries, notify],
  );

  const syncPriorityFromSaved = useCallback(
    (silent = false) => {
      if (savedTopCombo) {
        setRawTotal(savedTopCombo.total);
        setSelectedComboCode(savedTopCombo.code);
      }
      if (PRIORITY_AREA_POINTS[savedExtras?.priority?.area]) setArea(savedExtras.priority.area);
      if (PRIORITY_GROUP_POINTS[savedExtras?.priority?.group]) setGroup(savedExtras.priority.group);
      setCertBonus(savedBonus.certBonus);
      setAwardBonus(savedBonus.awardBonus);
      setOtherBonus(0);
      if (!silent) notify('Đã đồng bộ tổ hợp, khu vực và điểm cộng từ hồ sơ.');
    },
    [savedTopCombo, savedExtras, savedBonus, notify],
  );

  useEffect(() => {
    if (savedEntries.length) syncGradFromSaved(true);
    if (savedTopCombo || savedExtras) syncPriorityFromSaved(true);
  }, [savedEntries, savedTopCombo, savedExtras, syncGradFromSaved, syncPriorityFromSaved]);

  const totalBonusInput = Number(certBonus) + Number(awardBonus) + Number(otherBonus);
  const grad = useMemo(
    () => calculateGraduationScore({ examScores: exams, gpa10, gpa11, gpa12, bonus, priority: gradPriority }),
    [exams, gpa10, gpa11, gpa12, bonus, gradPriority],
  );
  const prio = useMemo(
    () => calculatePriorityBonus({ rawTotal, area, group, bonusPoints: totalBonusInput }),
    [rawTotal, area, group, totalBonusInput],
  );

  const examLabels = [
    savedEntries[0] ? subjectLabels[savedEntries[0][0]] || 'Môn 1' : 'Môn 1 (Toán)',
    savedEntries[1] ? subjectLabels[savedEntries[1][0]] || 'Môn 2' : 'Môn 2 (Ngữ văn)',
    savedEntries[2] ? subjectLabels[savedEntries[2][0]] || 'Môn tự chọn 1' : 'Môn tự chọn 1',
    savedEntries[3] ? subjectLabels[savedEntries[3][0]] || 'Môn tự chọn 2' : 'Môn tự chọn 2',
  ];

  return (
    <div className="tools-two-col">
      <section className="panel">
        <div className="to-card-head">
          <div>
            <h2><BookOpenCheck size={18} /> Điểm xét tốt nghiệp THPT</h2>
            <span className="to-card-sub">GDPT 2018 · Thông tư 24/2024/TT-BGDĐT (50% thi + 50% học bạ 1:2:3)</span>
          </div>
          {hasSavedExamScores ? (
            <button type="button" className="to-sync-btn" onClick={() => syncGradFromSaved(false)}>
              <RefreshCw size={13} /> Lấy từ điểm đã nhập
            </button>
          ) : (
            <Link to="admission-scores" className="text-link" style={{ fontSize: 12 }}>
              Nhập điểm hồ sơ →
            </Link>
          )}
        </div>

        <div className="tool-input-grid four">
          {examLabels.map((label, idx) => (
            <label key={`${label}-${idx}`}>
              {label}
              <input
                type="number"
                min="0"
                max="10"
                step="0.25"
                value={exams[idx]}
                onChange={(e) => setExams((list) => list.map((v, i) => (i === idx ? Number(e.target.value) : v)))}
              />
            </label>
          ))}
        </div>

        <div className="tool-input-grid three">
          <label>
            ĐTB lớp 10
            <input type="number" min="0" max="10" step="0.1" value={gpa10} onChange={(e) => setGpa10(Number(e.target.value))} />
          </label>
          <label>
            ĐTB lớp 11
            <input type="number" min="0" max="10" step="0.1" value={gpa11} onChange={(e) => setGpa11(Number(e.target.value))} />
          </label>
          <label>
            ĐTB lớp 12
            <input type="number" min="0" max="10" step="0.1" value={gpa12} onChange={(e) => setGpa12(Number(e.target.value))} />
          </label>
        </div>

        <div className="tool-input-grid two">
          <label>
            Điểm khuyến khích (0–4)
            <input type="number" min="0" max="4" step="0.5" value={bonus} onChange={(e) => setBonus(Number(e.target.value))} />
          </label>
          <label>
            Ưu tiên tốt nghiệp (0–0,5)
            <input type="number" min="0" max="1" step="0.25" value={gradPriority} onChange={(e) => setGradPriority(Number(e.target.value))} />
          </label>
        </div>

        <div className={`tool-result-box ${grad.passed ? 'ok' : 'warn'}`}>
          <div>
            <span>Điểm xét tốt nghiệp dự kiến</span>
            <strong>{fmtVi(grad.total)} / 10</strong>
          </div>
          <div className="tool-result-status">
            {grad.passed ? (
              <><CheckCircle2 size={17} /> Đạt ngưỡng xét tốt nghiệp (≥ 5,0 và không có môn ≤ 1,0)</>
            ) : grad.hasFailingSubject ? (
              <><AlertTriangle size={17} /> Có môn thi ≤ 1,0 (điểm liệt)</>
            ) : (
              <><AlertTriangle size={17} /> Chưa đạt mốc 5,0 điểm</>
            )}
          </div>
          <small>
            TB 4 môn + KK: {fmtVi(grad.examAverage)} · ĐTB 3 năm (1:2:3): {fmtVi(grad.weightedGpa)}
          </small>
        </div>
      </section>

      <section className="panel">
        <div className="to-card-head">
          <div>
            <h2><Calculator size={18} /> Điểm ưu tiên giảm dần từ 22,5</h2>
            <span className="to-card-sub">Quy chế tuyển sinh Bộ GD&ĐT · Thang 30</span>
          </div>
          {hasSavedPriorityProfile ? (
            <button type="button" className="to-sync-btn" onClick={() => syncPriorityFromSaved(false)}>
              <RefreshCw size={13} /> Lấy từ điểm đã nhập
            </button>
          ) : (
            <Link to="admission-scores" className="text-link" style={{ fontSize: 12 }}>
              Nhập điểm hồ sơ →
            </Link>
          )}
        </div>

        {savedCombos.length > 0 && (
          <div className="to-combo-chips" role="group" aria-label="Chọn nhanh tổ hợp đã lưu">
            <span>Tổ hợp của bạn:</span>
            {savedCombos.slice(0, 5).map((combo) => (
              <button
                key={combo.code}
                type="button"
                className={`to-pill ${selectedComboCode === combo.code && Math.abs(rawTotal - combo.total) < 0.01 ? 'active' : ''}`}
                onClick={() => {
                  setRawTotal(combo.total);
                  setSelectedComboCode(combo.code);
                }}
              >
                {combo.code} · {fmtVi(combo.total)}
              </button>
            ))}
          </div>
        )}

        <label>
          <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span>Tổng điểm 3 môn tổ hợp: <strong>{fmtVi(rawTotal)} / 30</strong></span>
            <span className={`to-formula-chip ${prio.reduced ? 'active-reduce' : ''}`}>
              {prio.reduced ? '≥ 22,5đ · Giảm tuyến tính' : '< 22,5đ · Giữ nguyên mức UT'}
            </span>
          </span>
          <input
            type="range"
            min="15"
            max="30"
            step="0.25"
            aria-label="Thanh kéo tổng điểm 3 môn"
            value={rawTotal}
            onChange={(e) => {
              setRawTotal(Number(e.target.value));
              setSelectedComboCode('');
            }}
          />
          <input
            type="number"
            min="0"
            max="30"
            step="0.05"
            aria-label="Tổng điểm 3 môn tổ hợp"
            value={rawTotal}
            onChange={(e) => {
              setRawTotal(Number(e.target.value));
              setSelectedComboCode('');
            }}
          />
        </label>

        <div className="tool-input-grid two">
          <label>
            Khu vực ưu tiên
            <select aria-label="Khu vực ưu tiên tính điểm" value={area} onChange={(e) => setArea(e.target.value)}>
              {Object.entries(PRIORITY_AREA_POINTS).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label} (+{item.points})
                </option>
              ))}
            </select>
          </label>
          <label>
            Đối tượng ưu tiên
            <select aria-label="Đối tượng ưu tiên tính điểm" value={group} onChange={(e) => setGroup(e.target.value)}>
              {Object.entries(PRIORITY_GROUP_POINTS).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label} (+{item.points})
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="tool-input-grid two">
          <label>
            Chứng chỉ ngoại ngữ
            <select aria-label="Điểm cộng chứng chỉ ngoại ngữ" value={certBonus} onChange={(e) => setCertBonus(Number(e.target.value))}>
              {CERT_PRESETS.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Giải HSG / thành tích
            <select aria-label="Điểm cộng giải HSG" value={awardBonus} onChange={(e) => setAwardBonus(Number(e.target.value))}>
              {AWARD_PRESETS.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label>
          Điểm cộng khác theo đề án trường (0–3,0đ)
          <input
            type="number"
            min="0"
            max="3"
            step="0.25"
            aria-label="Điểm cộng khác"
            value={otherBonus}
            onChange={(e) => setOtherBonus(Number(e.target.value))}
          />
        </label>

        <div className="tool-result-box ok">
          <div className="tool-priority-grid">
            <div>
              <span>Ưu tiên KV+ĐT</span>
              <b>+{fmtVi(prio.actualPriority)}</b>
            </div>
            <div>
              <span>Điểm cộng (≤3đ)</span>
              <b>+{fmtVi(prio.bonusPoints)}</b>
            </div>
            <div>
              <span>Tổng điểm xét</span>
              <strong className="blue">{fmtVi(prio.finalTotal)}</strong>
            </div>
          </div>
          <small>
            {prio.reduced
              ? `UT gốc +${fmtVi(prio.basePriority)}đ × (30 − ${fmtVi(prio.rawTotal)}) / 7,5 = +${fmtVi(prio.actualPriority)}đ. `
              : prio.basePriority > 0
                ? `Dưới 22,5đ: giữ nguyên ưu tiên +${fmtVi(prio.basePriority)}đ. `
                : ''}
            Điểm cộng chứng chỉ & giải thưởng mang tính tham khảo (tối đa 3,0/30); đối chiếu đề án từng trường.
          </small>
        </div>
      </section>
    </div>
  );
}

function CostEstimator() {
  const { catalog } = useApp();
  const samplePrograms = useMemo(
    () =>
      catalog.majors
        .map((m) => ({ id: m.id, label: `${m.universityId} · ${m.name}`, annual: comparableAnnualTuition(m) }))
        .filter((item) => item.annual != null && item.annual > 0)
        .slice(0, 120),
    [catalog],
  );

  const [planA, setPlanA] = useState({
    name: 'Phương án A · Công lập chuẩn',
    presetId: 'pub-std',
    annualMillion: 25,
    years: 4,
    livingMillion: 4.5,
    monthsPerYear: 10,
    increasePct: 5,
  });
  const [planB, setPlanB] = useState({
    name: 'Phương án B · Tư thục',
    presetId: 'private',
    annualMillion: 60,
    years: 4,
    livingMillion: 4.5,
    monthsPerYear: 10,
    increasePct: 5,
  });

  const calcA = estimateCollegeCost({
    annualTuitionVnd: planA.annualMillion * 1_000_000,
    years: planA.years,
    monthlyLivingVnd: planA.livingMillion * 1_000_000,
    monthsPerYear: planA.monthsPerYear,
    annualIncreasePct: planA.increasePct,
  });
  const calcB = estimateCollegeCost({
    annualTuitionVnd: planB.annualMillion * 1_000_000,
    years: planB.years,
    monthlyLivingVnd: planB.livingMillion * 1_000_000,
    monthsPerYear: planB.monthsPerYear,
    annualIncreasePct: planB.increasePct,
  });
  const diff = calcB.grandTotal - calcA.grandTotal;
  const monthlyDiff = calcB.monthlyAverage - calcA.monthlyAverage;

  function applyPreset(setPlan, prefix, preset) {
    setPlan((prev) => ({
      ...prev,
      name: `Phương án ${prefix} · ${preset.label}`,
      presetId: preset.id,
      annualMillion: preset.annualMillion,
      years: preset.years,
      increasePct: preset.increasePct,
    }));
  }

  function renderPlanForm(plan, setPlan, calc, prefix) {
    const tuitionPct = calc.grandTotal > 0 ? Math.round((calc.totalTuition / calc.grandTotal) * 100) : 0;
    const livingPct = calc.grandTotal > 0 ? 100 - tuitionPct : 0;

    return (
      <section className="panel">
        <div className="to-card-head">
          <div>
            <h3>{plan.name}</h3>
            <span className="to-card-sub">
              {plan.annualMillion === 0 ? 'Miễn học phí theo NĐ 116/2020 & NĐ 60/2025' : `${plan.annualMillion} tr/năm · ${plan.years} năm`}
            </span>
          </div>
        </div>

        <div className="to-presets-wrap">
          <span className="to-presets-label">Chọn nhanh mức học phí phổ biến</span>
          <div className="to-presets-grid" role="group" aria-label={`Mẫu học phí nhanh cho phương án ${prefix}`}>
            {COST_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`to-preset-btn ${plan.presetId === preset.id ? 'active' : ''}`}
                onClick={() => applyPreset(setPlan, prefix, preset)}
              >
                <strong>{preset.label}</strong>
                <small>{preset.sub}</small>
              </button>
            ))}
          </div>
        </div>

        <label>
          Hoặc lấy học phí từ danh mục UniGate
          <select
            defaultValue=""
            onChange={(e) => {
              const found = samplePrograms.find((p) => p.id === e.target.value);
              if (found) {
                setPlan((p) => ({
                  ...p,
                  presetId: '',
                  name: found.label.slice(0, 48),
                  annualMillion: Math.round((found.annual / 1_000_000) * 10) / 10,
                }));
              }
            }}
          >
            <option value="">Chọn 1 chương trình để điền học phí…</option>
            {samplePrograms.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label} ({money(p.annual)}/năm)
              </option>
            ))}
          </select>
        </label>

        <div className="tool-input-grid two">
          <label>
            Học phí / năm (triệu đ)
            <input
              type="number"
              min="0"
              max="500"
              step="0.5"
              aria-label={`Học phí năm ${prefix}`}
              value={plan.annualMillion}
              onChange={(e) => setPlan({ ...plan, presetId: '', annualMillion: Number(e.target.value) })}
            />
          </label>
          <label>
            Thời gian học (năm)
            <input
              type="number"
              min="2"
              max="6"
              step="0.5"
              aria-label={`Số năm học ${prefix}`}
              value={plan.years}
              onChange={(e) => setPlan({ ...plan, years: Number(e.target.value) })}
            />
          </label>
          <label>
            Sinh hoạt phí / tháng (triệu đ)
            <input
              type="number"
              min="0"
              max="30"
              step="0.5"
              value={plan.livingMillion}
              onChange={(e) => setPlan({ ...plan, livingMillion: Number(e.target.value) })}
            />
          </label>
          <label>
            Tăng học phí / năm (%)
            <input
              type="number"
              min="0"
              max="15"
              step="1"
              value={plan.increasePct}
              onChange={(e) => setPlan({ ...plan, increasePct: Number(e.target.value) })}
            />
          </label>
        </div>

        <div className="tool-result-box ok">
          <div className="cost-breakdown">
            <div>
              <span>Tổng học phí ({plan.years} năm)</span>
              <b>{money(calc.totalTuition)}</b>
            </div>
            <div>
              <span>Tổng sinh hoạt phí ({plan.monthsPerYear} tháng/năm)</span>
              <b>{money(calc.totalLiving)}</b>
            </div>
            <div>
              <span>Bình quân / tháng (12 tháng)</span>
              <b>{money(calc.monthlyAverage)}</b>
            </div>
            <div className="cost-grand">
              <span>Tổng ước tính cả khóa</span>
              <strong>{money(calc.grandTotal)}</strong>
            </div>
          </div>

          <div className="to-cost-bar-block" aria-label={`Tỷ trọng học phí ${tuitionPct}% và sinh hoạt phí ${livingPct}%`}>
            <div className="to-cost-bar-track">
              <div className="to-cost-bar-tuition" style={{ width: `${tuitionPct}%` }} />
              <div className="to-cost-bar-living" style={{ width: `${livingPct}%` }} />
            </div>
            <div className="to-cost-bar-legend">
              <span>
                <i className="to-dot tuition" /> Học phí: <b>{tuitionPct}%</b>
              </span>
              <span>
                <i className="to-dot living" /> Sinh hoạt: <b>{livingPct}%</b>
              </span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <div className="tools-two-col">
        {renderPlanForm(planA, setPlanA, calcA, 'A')}
        {renderPlanForm(planB, setPlanB, calcB, 'B')}
      </div>
      <div className="panel cost-diff-banner">
        <Coins size={20} />
        <div>
          <strong>Chênh lệch giữa 2 phương án:</strong>{' '}
          {diff === 0
            ? 'Tổng chi phí tương đương nhau.'
            : `${diff > 0 ? 'Phương án B cao hơn' : 'Phương án A cao hơn'} ${money(Math.abs(diff))} cả khóa (~${money(Math.abs(monthlyDiff))}/tháng).`}
        </div>
      </div>
    </>
  );
}

function GlossaryFaq() {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('Tất cả');

  const categories = useMemo(() => {
    const present = new Set(ADMISSION_GLOSSARY.map((item) => item.category));
    const ordered = PRIORITY_GLOSSARY_CATS.filter((c) => c === 'Tất cả' || present.has(c));
    for (const c of present) {
      if (!ordered.includes(c)) ordered.push(c);
    }
    return ordered;
  }, []);

  const categoryCounts = useMemo(() => {
    const map = { 'Tất cả': ADMISSION_GLOSSARY.length };
    for (const item of ADMISSION_GLOSSARY) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(
    () =>
      ADMISSION_GLOSSARY.filter((item) => {
        const matchCat = cat === 'Tất cả' || item.category === cat;
        const matchQuery = !query || normalize(`${item.term} ${item.answer} ${item.category}`).includes(normalize(query));
        return matchCat && matchQuery;
      }),
    [cat, query],
  );

  return (
    <section className="panel">
      <div className="faq-toolbar">
        <div className="to-search-wrap">
          <div className="search-input" style={{ width: '100%' }}>
            <Search size={18} />
            <input
              aria-label="Tìm thuật ngữ tuyển sinh"
              placeholder="Tìm nhanh trong 2 giây: lọc ảo, điểm sàn, KV2, tổng hợp, V-ACT…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {query && (
            <button type="button" className="to-search-clear" aria-label="Xóa từ khóa" onClick={() => setQuery('')}>
              <X size={15} />
            </button>
          )}
        </div>

        <div className="to-pill-row" role="group" aria-label="Lọc nhóm thuật ngữ">
          {categories.map((c) => (
            <button key={c} type="button" className={`to-pill ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
              <span>{c}</span>
              <span className="to-pill-count">{categoryCounts[c] || 0}</span>
            </button>
          ))}
        </div>

        <div className="to-faq-meta">
          <span>
            Hiển thị <strong>{filtered.length}</strong> / {ADMISSION_GLOSSARY.length} thuật ngữ
          </span>
          {(query || cat !== 'Tất cả') && (
            <button
              type="button"
              className="text-link"
              style={{ fontSize: 12 }}
              onClick={() => {
                setQuery('');
                setCat('Tất cả');
              }}
            >
              Đặt lại bộ lọc
            </button>
          )}
        </div>
      </div>

      <div className="faq-list">
        {filtered.map((item) => (
          <details key={item.term} className="faq-item" open={Boolean(query) || filtered.length <= 2}>
            <summary>
              <span>{item.term}</span>
              <small>{item.category}</small>
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
        {!filtered.length && (
          <p className="muted">
            Không tìm thấy thuật ngữ khớp "{query}". Thử chọn nhóm <strong>Tất cả</strong> hoặc tìm từ khóa ngắn hơn.
          </p>
        )}
      </div>
    </section>
  );
}

export default function ExamTools({ params = new URLSearchParams() }) {
  const initial = params.get('tab');
  const [tab, setTab] = useState(['scores', 'cost', 'faq'].includes(initial) ? initial : 'scores');

  return (
    <>
      <PageTitle title="Công cụ mùa thi" />
      <div className="subpage-tabs" role="tablist" aria-label="Chọn công cụ mùa thi">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'scores'}
          className={tab === 'scores' ? 'active' : ''}
          onClick={() => setTab('scores')}
        >
          <Calculator size={16} /> Tính điểm & ưu tiên
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'cost'}
          className={tab === 'cost' ? 'active' : ''}
          onClick={() => setTab('cost')}
        >
          <Coins size={16} /> Ước tính chi phí 4 năm
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'faq'}
          className={tab === 'faq' ? 'active' : ''}
          onClick={() => setTab('faq')}
        >
          <HelpCircle size={16} /> Thuật ngữ & FAQ
        </button>
      </div>
      {tab === 'scores' && <ScoreCalculators />}
      {tab === 'cost' && <CostEstimator />}
      {tab === 'faq' && <GlossaryFaq />}
    </>
  );
}
