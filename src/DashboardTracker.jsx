import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  Circle,
  ExternalLink,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useApp } from './context';
import {
  DEFAULT_MILESTONES,
  formatDateVi,
  getCountdownParts,
  isValidIsoDate,
  normalizeMilestones,
  pickActiveMilestoneId,
} from '../shared/dashboard-tracker.mjs';
import { ministryNewsUrl } from '../data/admission-news.mjs';
import './dashboard-tracker.css';
import './news-opt.css';

function readStorage(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

const pad2 = (v) => String(Math.max(0, v)).padStart(2, '0');

function getMilestoneStatus(parts) {
  if (parts.status === 'passed') {
    return { tone: 'passed', label: 'Đã qua', detail: `Đã qua ${parts.days} ngày` };
  }
  if (parts.status === 'today') {
    return { tone: 'today', label: 'Hôm nay', detail: 'Diễn ra hôm nay' };
  }
  if (parts.daysCalendar <= 7) {
    return {
      tone: 'urgent',
      label: `Sắp hết hạn · Còn ${parts.daysCalendar} ngày`,
      detail: `Còn ${parts.daysCalendar} ngày`,
    };
  }
  return {
    tone: 'upcoming',
    label: `Sắp tới · Còn ${parts.daysCalendar} ngày`,
    detail: `Còn ${parts.daysCalendar} ngày`,
  };
}

export default function DashboardTracker() {
  const { user, notify } = useApp();
  const userKey = user?.id || 'guest';
  const milestonesKey = `unigate-dashboard-milestones-${userKey}`;
  const activeKey = `unigate-dashboard-active-milestone-${userKey}`;
  const checkedKey = `unigate-dashboard-checked-${userKey}`;

  const [milestones, setMilestones] = useState(() =>
    normalizeMilestones(readStorage(milestonesKey) || readStorage('unigate-global-milestones-v1')),
  );
  const [activeId, setActiveId] = useState(() => {
    const loaded = normalizeMilestones(
      readStorage(milestonesKey) || readStorage('unigate-global-milestones-v1'),
    );
    const preferred = readStorage(activeKey);
    return pickActiveMilestoneId(loaded, typeof preferred === 'string' ? preferred : '');
  });
  const [checkedMap, setCheckedMap] = useState(() => {
    const saved = readStorage(checkedKey, {});
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  });
  const [now, setNow] = useState(() => new Date());
  const [expanded, setExpanded] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('2027-05-15');

  useEffect(() => {
    const loaded = normalizeMilestones(
      readStorage(milestonesKey) || readStorage('unigate-global-milestones-v1'),
    );
    const preferred = readStorage(activeKey);
    const savedChecked = readStorage(checkedKey, {});
    setMilestones(loaded);
    setActiveId(pickActiveMilestoneId(loaded, typeof preferred === 'string' ? preferred : ''));
    setCheckedMap(
      savedChecked && typeof savedChecked === 'object' && !Array.isArray(savedChecked)
        ? savedChecked
        : {},
    );
  }, [milestonesKey, activeKey, checkedKey]);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const activeMilestone = useMemo(
    () => milestones.find((item) => item.id === activeId) || milestones[0] || DEFAULT_MILESTONES[0],
    [milestones, activeId],
  );

  const countdown = useMemo(
    () => getCountdownParts(activeMilestone.date, activeMilestone.time, now),
    [activeMilestone.date, activeMilestone.time, now],
  );

  const activeStatus = useMemo(() => getMilestoneStatus(countdown), [countdown]);

  const completedCount = useMemo(
    () =>
      milestones.filter(
        (item) =>
          Boolean(checkedMap[item.id]) ||
          getCountdownParts(item.date, item.time, now).status === 'passed',
      ).length,
    [milestones, checkedMap, now],
  );

  const progressPercent = milestones.length
    ? Math.round((completedCount / milestones.length) * 100)
    : 0;

  const hasCustomized = useMemo(
    () =>
      milestones.some((item) => item.custom || item.edited) ||
      Object.values(checkedMap).some(Boolean),
    [milestones, checkedMap],
  );

  function saveMilestones(next, focusId) {
    const normalized = normalizeMilestones(next);
    setMilestones(normalized);
    writeStorage(milestonesKey, normalized);
    const nextActive = pickActiveMilestoneId(normalized, focusId || activeId, now);
    setActiveId(nextActive);
    writeStorage(activeKey, nextActive);
  }

  function selectMilestone(id) {
    setActiveId(id);
    writeStorage(activeKey, id);
  }

  function toggleChecked(id) {
    setCheckedMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      writeStorage(checkedKey, next);
      return next;
    });
  }

  function updateActiveDate(date) {
    if (!isValidIsoDate(date)) return;
    saveMilestones(
      milestones.map((item) => (item.id === activeMilestone.id ? { ...item, date } : item)),
      activeMilestone.id,
    );
  }

  function addCustomMilestone(event) {
    event.preventDefault();
    const title = newTitle.trim();
    if (!title || !isValidIsoDate(newDate)) return;
    if (milestones.filter((item) => item.custom).length >= 12) {
      notify('Tối đa 12 mốc cá nhân.', 'error');
      return;
    }
    const id = `custom-${Date.now()}`;
    saveMilestones(
      [
        ...milestones,
        {
          id,
          title,
          shortLabel: title.slice(0, 26),
          date: newDate,
          time: '07:30',
          category: 'personal',
          custom: true,
          note: '',
        },
      ],
      id,
    );
    setNewTitle('');
    notify('Đã thêm mốc mới.');
  }

  function removeCustom(id) {
    saveMilestones(
      milestones.filter((item) => item.id !== id),
      id === activeMilestone.id ? '' : activeMilestone.id,
    );
    setCheckedMap((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      writeStorage(checkedKey, next);
      return next;
    });
    notify('Đã xóa mốc cá nhân.');
  }

  function resetMilestones() {
    const fresh = normalizeMilestones(DEFAULT_MILESTONES);
    setMilestones(fresh);
    writeStorage(milestonesKey, fresh);
    const nextActive = pickActiveMilestoneId(fresh, '', now);
    setActiveId(nextActive);
    writeStorage(activeKey, nextActive);
    setCheckedMap({});
    writeStorage(checkedKey, {});
    notify('Đã đặt lại lịch tuyển sinh mặc định.');
  }

  return (
    <section className="dtopt-bar" aria-label="Lịch tuyển sinh và đếm ngược">
      <div className="dtopt-summary">
        <div className="dtopt-summary-left">
          <span className="dtopt-cal-icon" aria-hidden="true">
            <Calendar size={15} />
          </span>
          <div className="dtopt-headline">
            <strong>{activeMilestone.title}</strong>
            <span className="dtopt-headline-date">{formatDateVi(activeMilestone.date)}</span>
          </div>
        </div>

        <div className="dtopt-summary-right">
          <div
            className={`dtopt-days-badge ${activeStatus.tone}`}
            role="timer"
            aria-live="off"
          >
            {countdown.status === 'passed' ? (
              <span>Đã qua {countdown.days} ngày</span>
            ) : countdown.status === 'today' ? (
              <>
                <span>Hôm nay</span>
                <span className="dtopt-clock">
                  · {pad2(countdown.hours)}:{pad2(countdown.minutes)}:{pad2(countdown.seconds)}
                </span>
              </>
            ) : countdown.days > 0 ? (
              <>
                <span>Còn {countdown.days} ngày</span>
                <span className="dtopt-clock">
                  · {pad2(countdown.hours)}:{pad2(countdown.minutes)}:{pad2(countdown.seconds)}
                </span>
              </>
            ) : (
              <span>
                Còn {pad2(countdown.hours)}:{pad2(countdown.minutes)}:{pad2(countdown.seconds)}
              </span>
            )}
          </div>

          <span
            className="dtopt-mini-progress"
            title={`Đã hoàn thành / đánh dấu sẵn sàng ${completedCount}/${milestones.length} mốc`}
          >
            <span className="dtopt-mini-track" aria-hidden="true">
              <span className="dtopt-mini-fill" style={{ width: `${progressPercent}%` }} />
            </span>
            <span>
              {completedCount}/{milestones.length}
            </span>
          </span>

          <button
            type="button"
            className="dtopt-toggle-btn"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            <span>{expanded ? 'Thu gọn' : 'Lịch & mốc'}</span>
            <ChevronDown size={14} className={expanded ? 'open' : ''} />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="dtopt-drawer">
          <div className="dtopt-drawer-head">
            <div className="dtopt-progress-block">
              <span>
                Tiến độ chuẩn bị: <strong>{completedCount}/{milestones.length}</strong> mốc
              </span>
              <span className="dtopt-progress-bar" aria-hidden="true">
                <span style={{ width: `${progressPercent}%` }} />
              </span>
            </div>

            <div className="dtopt-ref-links">
              <a
                className="text-link"
                href={ministryNewsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Lịch chính thức Bộ GD&ĐT <ExternalLink size={13} />
              </a>
              {hasCustomized && (
                <button type="button" className="text-link" onClick={resetMilestones}>
                  <RotateCcw size={13} /> Đặt lại
                </button>
              )}
            </div>
          </div>

          <ol className="dtopt-timeline" aria-label="Danh sách mốc tuyển sinh">
            {milestones.map((item) => {
              const parts = getCountdownParts(item.date, item.time, now);
              const status = getMilestoneStatus(parts);
              const isActive = item.id === activeMilestone.id;
              const isChecked = Boolean(checkedMap[item.id]);

              return (
                <li
                  key={item.id}
                  className={`dtopt-row ${isActive ? 'active' : ''} ${isChecked ? 'checked' : ''}`}
                >
                  <button
                    type="button"
                    className={`dtopt-check-btn ${isChecked ? 'done' : ''}`}
                    aria-pressed={isChecked}
                    aria-label={
                      isChecked
                        ? `Bỏ đánh dấu hoàn thành: ${item.title}`
                        : `Đánh dấu sẵn sàng: ${item.title}`
                    }
                    title={isChecked ? 'Đã sẵn sàng (bấm để bỏ)' : 'Đánh dấu đã chuẩn bị xong'}
                    onClick={() => toggleChecked(item.id)}
                  >
                    {isChecked ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                  </button>

                  <button
                    type="button"
                    className="dtopt-row-main"
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => selectMilestone(item.id)}
                  >
                    <span className="dtopt-row-top">
                      <span className="dtopt-row-title">{item.title}</span>
                      <span className="dtopt-row-date">{formatDateVi(item.date)}</span>
                    </span>
                    {item.note && <span className="dtopt-row-note">{item.note}</span>}
                  </button>

                  <div className="dtopt-row-right">
                    <span className={`dtopt-pill ${status.tone}`}>{status.label}</span>
                    {item.custom && (
                      <button
                        type="button"
                        className="dtopt-del-btn"
                        aria-label={`Xóa mốc ${item.title}`}
                        title="Xóa mốc riêng"
                        onClick={() => removeCustom(item.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="dtopt-controls-row">
            <label className="dtopt-date-field">
              <span>Đổi ngày: {activeMilestone.shortLabel || activeMilestone.title}</span>
              <input
                type="date"
                value={activeMilestone.date}
                onChange={(e) => updateActiveDate(e.target.value)}
              />
            </label>

            <form className="dtopt-add-form" onSubmit={addCustomMilestone}>
              <input
                type="text"
                aria-label="Tên mốc riêng"
                placeholder="Thêm mốc riêng (VD: Thi IELTS, nộp hồ sơ)…"
                maxLength={80}
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
              <input
                type="date"
                aria-label="Ngày mốc riêng"
                required
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
              />
              <button type="submit" className="button primary">
                <Plus size={14} /> Thêm mốc
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
