import React, { useMemo } from 'react';
import { Award, Plus, Trash2 } from 'lucide-react';
import { Button, MoreInfo } from './components';
import {
  awardLevels,
  awardPrizes,
  certificateTypes,
  hasAdmissionExtras,
  normalizeAdmissionExtras,
  priorityAreas,
  priorityGroups,
  schoolPriorityLists,
} from '../shared/admission-extras.mjs';
import {
  PRIORITY_AREA_POINTS,
  PRIORITY_GROUP_POINTS,
  estimateBonusPointsFromExtras,
} from '../shared/admission-tools.mjs';
import './admission-extras.css';
import './scores-opt.css';

const options = (items) =>
  Object.entries(items).map(([value, label]) => (
    <option value={value} key={value}>
      {label}
    </option>
  ));

function formatViPts(n) {
  const rounded = Math.round(n * 100) / 100;
  const text = Number.isInteger(rounded) ? rounded.toFixed(1) : String(rounded);
  return text.replace('.', ',');
}

function shortCertName(cert) {
  if (cert.type === 'ielts-academic' || cert.type === 'ielts-general') return 'IELTS';
  if (cert.type === 'toefl-ibt-120' || cert.type === 'toefl-ibt-6') return 'TOEFL';
  if (cert.type === 'toeic-lr') return 'TOEIC';
  return cert.name?.trim() || 'Chứng chỉ';
}

function shortAwardLabel(award) {
  const levelMap = {
    international: 'HSG Quốc tế',
    national: 'HSG Quốc gia',
    province: 'HSG Tỉnh/TP',
    school: 'HSG Trường',
    other: 'Giải thưởng',
  };
  const base = levelMap[award.level] || 'Giải thưởng';
  return award.subject?.trim() ? `${base} ${award.subject.trim()}` : base;
}

export default function AdmissionExtras({ value, onChange }) {
  const e = normalizeAdmissionExtras(value);
  const update = (key, next) => onChange({ ...e, [key]: next });
  const changePriority = (key, val) => update('priority', { ...e.priority, [key]: val });
  const changeSchool = (key, val) => update('school', { ...e.school, [key]: val });
  const changeRow = (key, index, patch) =>
    update(
      key,
      e[key].map((row, i) => (i === index ? { ...row, ...patch } : row)),
    );
  const remove = (key, index) => update(key, e[key].filter((_, i) => i !== index));

  const filled = hasAdmissionExtras(e);
  const bonusEstimate = useMemo(() => estimateBonusPointsFromExtras(e), [e]);
  const areaPts = PRIORITY_AREA_POINTS[e.priority.area]?.points ?? 0;
  const groupPts = PRIORITY_GROUP_POINTS[e.priority.group]?.points ?? 0;
  const basePriorityPts = Math.round((areaPts + groupPts) * 100) / 100;

  const summaryText = useMemo(() => {
    if (!filled) return 'Khu vực · Đối tượng · IELTS · Giải HSG · Trường THPT';
    const parts = [];
    if (e.priority.area !== 'unknown') {
      parts.push(
        areaPts > 0
          ? `${e.priority.area} (+${formatViPts(areaPts)}đ)`
          : `${e.priority.area} (0đ)`,
      );
    }
    if (!['unknown', 'none'].includes(e.priority.group)) {
      parts.push(
        groupPts > 0
          ? `${e.priority.group} (+${formatViPts(groupPts)}đ)`
          : e.priority.group,
      );
    }
    for (const c of e.certificates) {
      if (String(c.score ?? '').trim() === '') continue;
      const single = estimateBonusPointsFromExtras({ certificates: [c], awards: [] }).certBonus;
      const base = `${shortCertName(c)} ${c.score}`;
      parts.push(single > 0 ? `${base} (+${formatViPts(single)}đ)` : base);
    }
    for (const a of e.awards) {
      const single = estimateBonusPointsFromExtras({ certificates: [], awards: [a] }).awardBonus;
      const base = shortAwardLabel(a);
      parts.push(single > 0 ? `${base} (+${formatViPts(single)}đ)` : base);
    }
    if (e.school.priorityList === 'vnu-hcm-149') {
      parts.push('149 trường ĐHQG');
    } else if (e.school.priorityList === 'other' && e.school.listName.trim()) {
      parts.push(e.school.listName.trim());
    } else if (!parts.length && e.school.name.trim()) {
      parts.push(e.school.name.trim());
    }
    if (!parts.length) return 'Đã khai thông tin ưu tiên';
    if (parts.length > 4) return `${parts.slice(0, 4).join(' · ')} · +${parts.length - 4}`;
    return parts.join(' · ');
  }, [e, filled, areaPts, groupPts]);

  const hasEstimatedImpact = basePriorityPts > 0 || bonusEstimate.total > 0;

  return (
    <details className="panel admission-extras">
      <summary>
        <span className="ae-summary-left">
          <Award size={16} /> Ưu tiên &amp; thành tích
        </span>
        <span className={`ae-summary-impact ${hasEstimatedImpact ? 'has-impact' : ''}`}>
          {summaryText}
        </span>
      </summary>
      <div className="admission-extras-content">
        <div className="ae-impact-strip" aria-label="Ước tính điểm ưu tiên và điểm cộng">
          <div className="ae-impact-metrics">
            <span>
              Ưu tiên KV/ĐT: <strong>+{formatViPts(basePriorityPts)}đ</strong>
            </span>
            <span>
              Điểm cộng CC/HSG tham khảo: <strong>+{formatViPts(bonusEstimate.total)}đ</strong>
              <span className="ae-cap-note"> (tối đa 3,0đ/30)</span>
            </span>
          </div>
          <span className="ae-cap-note">
            Giảm tuyến tính từ 22,5/30 theo Quy chế tuyển sinh ĐH Bộ GD&amp;ĐT
          </span>
        </div>
        <p className="extras-note">
          Lưu để đối chiếu từng trường; điểm cộng chứng chỉ/HSG mang tính tham khảo theo quy đổi phổ biến, không cộng vào điểm thi gốc.
        </p>

        <section className="extras-section">
          <h3>Diện ưu tiên</h3>
          <div className="extras-grid">
            <label>
              Khu vực ưu tiên
              <select
                aria-label="Khu vực ưu tiên"
                value={e.priority.area}
                onChange={(event) => changePriority('area', event.target.value)}
              >
                {options(priorityAreas)}
              </select>
            </label>
            <label>
              Nhóm đối tượng ưu tiên
              <select
                aria-label="Nhóm đối tượng ưu tiên"
                value={e.priority.group}
                onChange={(event) => changePriority('group', event.target.value)}
              >
                {options(priorityGroups)}
              </select>
            </label>
            <label className="extras-wide">
              Diện ưu tiên cụ thể
              <input
                value={e.priority.description}
                maxLength={250}
                onChange={(event) => changePriority('description', event.target.value)}
                placeholder="Ví dụ: con thương binh; ghi rõ mối quan hệ và diện được xác nhận"
              />
            </label>
          </div>
          <MoreInfo title="Chưa biết mình thuộc nhóm nào?">
            <p>
              Chọn “Chưa xác định” và ghi rõ diện của bạn. Việc có người thân là thương binh chưa đủ để tự suy ra nhóm ưu tiên; cần đúng đối tượng và giấy tờ theo quy chế. Khu vực ưu tiên tính theo trường THPT học lâu nhất, không tự lấy từ nơi cư trú.
            </p>
          </MoreInfo>
        </section>

        <section className="extras-section">
          <div className="section-heading">
            <h3>Chứng chỉ ngoại ngữ</h3>
            <Button
              type="button"
              disabled={e.certificates.length >= 10}
              onClick={() =>
                update('certificates', [
                  ...e.certificates,
                  { type: 'ielts-academic', name: '', score: '', issuedOn: '' },
                ])
              }
            >
              <Plus size={16} /> Thêm chứng chỉ
            </Button>
          </div>
          {e.certificates.map((c, index) => {
            const type = certificateTypes[c.type];
            return (
              <fieldset className="extras-record" key={index}>
                <legend>Chứng chỉ {index + 1}</legend>
                <div className="extras-grid">
                  <label>
                    Loại chứng chỉ
                    <select
                      aria-label={`Loại chứng chỉ ${index + 1}`}
                      value={c.type}
                      onChange={(event) =>
                        changeRow('certificates', index, {
                          type: event.target.value,
                          score: '',
                          name: '',
                        })
                      }
                    >
                      {Object.entries(certificateTypes).map(([key, item]) => (
                        <option value={key} key={key}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  {c.type === 'other' && (
                    <label>
                      Tên chứng chỉ
                      <input
                        aria-label={`Tên chứng chỉ ${index + 1}`}
                        required
                        maxLength={100}
                        value={c.name}
                        onChange={(event) =>
                          changeRow('certificates', index, { name: event.target.value })
                        }
                        placeholder="Ví dụ: JLPT"
                      />
                    </label>
                  )}
                  <label>
                    Điểm / kết quả
                    <input
                      aria-label={`Điểm chứng chỉ ${index + 1}`}
                      type={c.type === 'other' ? 'text' : 'number'}
                      required
                      min={type.min}
                      max={type.max}
                      step={type.step}
                      maxLength={40}
                      value={c.score}
                      onChange={(event) =>
                        changeRow('certificates', index, { score: event.target.value })
                      }
                      placeholder={
                        c.type.startsWith('ielts')
                          ? 'Ví dụ: 7.5'
                          : c.type === 'other'
                            ? 'Ví dụ: N2'
                            : `Thang ${type.max}`
                      }
                    />
                  </label>
                  <label>
                    Ngày cấp (nếu có)
                    <input
                      aria-label={`Ngày cấp chứng chỉ ${index + 1}`}
                      type="date"
                      value={c.issuedOn}
                      onChange={(event) =>
                        changeRow('certificates', index, { issuedOn: event.target.value })
                      }
                    />
                  </label>
                </div>
                <Button
                  type="button"
                  aria-label={`Xóa chứng chỉ ${index + 1}`}
                  onClick={() => remove('certificates', index)}
                >
                  <Trash2 size={15} /> Xóa
                </Button>
              </fieldset>
            );
          })}
        </section>

        <section className="extras-section">
          <div className="section-heading">
            <h3>Giải thưởng &amp; học sinh giỏi</h3>
            <Button
              type="button"
              disabled={e.awards.length >= 10}
              onClick={() =>
                update('awards', [
                  ...e.awards,
                  { level: 'province', prize: 'first', subject: '', competition: '', year: 2026 },
                ])
              }
            >
              <Plus size={16} /> Thêm giải thưởng
            </Button>
          </div>
          {e.awards.map((a, index) => (
            <fieldset className="extras-record" key={index}>
              <legend>Giải thưởng {index + 1}</legend>
              <div className="extras-grid">
                <label>
                  Cấp giải
                  <select
                    aria-label={`Cấp giải ${index + 1}`}
                    value={a.level}
                    onChange={(event) =>
                      changeRow('awards', index, { level: event.target.value })
                    }
                  >
                    {options(awardLevels)}
                  </select>
                </label>
                <label>
                  Giải đạt được
                  <select
                    aria-label={`Giải đạt được ${index + 1}`}
                    value={a.prize}
                    onChange={(event) =>
                      changeRow('awards', index, { prize: event.target.value })
                    }
                  >
                    {options(awardPrizes)}
                  </select>
                </label>
                <label>
                  Môn / lĩnh vực
                  <input
                    aria-label={`Môn hoặc lĩnh vực giải ${index + 1}`}
                    required
                    maxLength={100}
                    value={a.subject}
                    onChange={(event) =>
                      changeRow('awards', index, { subject: event.target.value })
                    }
                    placeholder="Ví dụ: Tin học"
                  />
                </label>
                <label>
                  Năm đạt giải
                  <input
                    aria-label={`Năm đạt giải ${index + 1}`}
                    type="number"
                    min="1950"
                    max="2100"
                    required
                    value={a.year}
                    onChange={(event) =>
                      changeRow('awards', index, {
                        year: event.target.value === '' ? '' : Number(event.target.value),
                      })
                    }
                  />
                </label>
                <label className="extras-wide">
                  Tên kỳ thi / cuộc thi
                  <input
                    aria-label={`Tên cuộc thi ${index + 1}`}
                    maxLength={150}
                    value={a.competition}
                    onChange={(event) =>
                      changeRow('awards', index, { competition: event.target.value })
                    }
                    placeholder="Ví dụ: Kỳ thi chọn học sinh giỏi quốc gia"
                  />
                </label>
              </div>
              <Button
                type="button"
                aria-label={`Xóa giải thưởng ${index + 1}`}
                onClick={() => remove('awards', index)}
              >
                <Trash2 size={15} /> Xóa
              </Button>
            </fieldset>
          ))}
        </section>

        <section className="extras-section">
          <h3>Trường THPT &amp; diện ưu tiên của trường</h3>
          <div className="extras-grid">
            <label>
              Trường THPT trong hồ sơ xét tuyển
              <input
                value={e.school.name}
                required={!['unknown', 'none'].includes(e.school.priorityList)}
                maxLength={150}
                onChange={(event) => changeSchool('name', event.target.value)}
                placeholder="Tên trường đã theo học"
              />
            </label>
            <label>
              Tỉnh / thành của trường THPT
              <input
                value={e.school.province}
                maxLength={100}
                onChange={(event) => changeSchool('province', event.target.value)}
                placeholder="Ví dụ: TP. Hồ Chí Minh"
              />
            </label>
            <label>
              Mã trường THPT (nếu có)
              <input
                value={e.school.code}
                maxLength={40}
                onChange={(event) => changeSchool('code', event.target.value)}
              />
            </label>
            <label>
              Danh sách trường ưu tiên
              <select
                aria-label="Danh sách trường ưu tiên"
                value={e.school.priorityList}
                onChange={(event) =>
                  update('school', { ...e.school, priorityList: event.target.value, listName: '' })
                }
              >
                {options(schoolPriorityLists)}
              </select>
            </label>
            {e.school.priorityList === 'other' && (
              <label>
                Tên danh sách ưu tiên
                <input
                  value={e.school.listName}
                  required
                  maxLength={150}
                  onChange={(event) => changeSchool('listName', event.target.value)}
                />
              </label>
            )}
            {!['unknown', 'none'].includes(e.school.priorityList) && (
              <label>
                Năm tuyển sinh của danh sách
                <input
                  type="number"
                  min="1950"
                  max="2100"
                  required
                  value={e.school.listYear}
                  onChange={(event) =>
                    changeSchool(
                      'listYear',
                      event.target.value === '' ? '' : Number(event.target.value),
                    )
                  }
                />
              </label>
            )}
          </div>
          <MoreInfo title="Cách dùng diện trường, chứng chỉ và giải thưởng">
            <p>
              Danh sách 149 trường được ghi nhận theo khai báo, chưa tự xác nhận trường của bạn thuộc danh sách còn áp dụng trong năm đã chọn. Đây không phải điểm ưu tiên khu vực.
            </p>
            <p>
              IELTS có thể được dùng để quy đổi ngoại ngữ, xét kết hợp hoặc cộng điểm; giải học sinh giỏi có thể thuộc diện tuyển thẳng, ưu tiên xét tuyển hoặc điểm thưởng tùy từng trường và phương thức.
            </p>
          </MoreInfo>
        </section>

        <label>
          Ghi chú xét tuyển khác
          <textarea
            rows={2}
            maxLength={500}
            value={e.notes}
            onChange={(event) => update('notes', event.target.value)}
            placeholder="Diện ưu tiên, thành tích hoặc quy định điểm cộng khác cần đối chiếu…"
          />
        </label>
      </div>
    </details>
  );
}
