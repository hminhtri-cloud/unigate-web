import React, { useEffect, useMemo, useState } from 'react';
import { BellRing, Check, Mail, Settings, SlidersHorizontal } from 'lucide-react';
import { api } from './api';
import { useApp } from './context';
import { Button, ErrorMessage, Modal } from './components';
import {
  defaultNewsSubscription,
  newsPublishers,
  newsTopics,
} from '../shared/news-subscriptions.mjs';
import './news-opt.css';

const DEFAULT_REMINDERS = {
  moet7d: true,
  moet1d: true,
  savedSchools: true,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export default function NewsSubscription({
  publisher = '',
  category = '',
  school = '',
  savedSchoolIds = [],
}) {
  const { user, catalog, notify, demoMode } = useApp();
  const userId = user?.id || 'guest';
  const remindersKey = `unigate-news-reminders-${userId}`;
  const demoSubKey = `unigate-demo-news-sub-${userId}`;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(!demoMode);
  const [error, setError] = useState('');
  const [formError, setFormError] = useState('');
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState(defaultNewsSubscription);
  const [reminders, setReminders] = useState(() => ({
    ...DEFAULT_REMINDERS,
    ...readJson(remindersKey, {}),
  }));
  const [draftReminders, setDraftReminders] = useState(reminders);

  const savedSet = useMemo(() => new Set(savedSchoolIds), [savedSchoolIds]);

  const schools = useMemo(
    () => [...(catalog?.universities || [])].sort((a, b) => a.name.localeCompare(b.name, 'vi')),
    [catalog],
  );
  const savedSchoolsList = useMemo(
    () => schools.filter((s) => savedSet.has(s.id)),
    [schools, savedSet],
  );
  const otherSchoolsList = useMemo(
    () => schools.filter((s) => !savedSet.has(s.id)),
    [schools, savedSet],
  );

  useEffect(() => {
    const loadedReminders = { ...DEFAULT_REMINDERS, ...readJson(remindersKey, {}) };
    setReminders(loadedReminders);
    setDraftReminders(loadedReminders);
  }, [remindersKey]);

  useEffect(() => {
    if (demoMode) {
      const savedDemo = readJson(demoSubKey, defaultNewsSubscription);
      setData({
        subscription: { ...defaultNewsSubscription, ...savedDemo },
        emailConfigured: true,
      });
      setLoading(false);
      setError('');
      return;
    }

    let active = true;
    setLoading(true);
    setError('');
    api('/news-subscription')
      .then((value) => {
        if (active) setData(value);
      })
      .catch((e) => {
        if (active) setError(e.message || 'Không tải được trạng thái đăng ký.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [userId, demoMode, demoSubKey]);

  async function reload() {
    if (demoMode) return;
    setLoading(true);
    setError('');
    try {
      setData(await api('/news-subscription'));
    } catch (e) {
      setError(e.message || 'Không tải được trạng thái đăng ký.');
    } finally {
      setLoading(false);
    }
  }

  const currentFilters = () => ({
    enabled: true,
    publisher: publisher || 'all',
    category: category || 'all',
    schoolId: publisher === 'school' && school ? school : null,
  });

  const hasActivePageFilter = Boolean(publisher || category || school);
  const subscription = data?.subscription;

  function openModal() {
    setFormError('');
    setDraft(
      subscription?.enabled
        ? {
            enabled: true,
            publisher: subscription.publisher,
            category: subscription.category,
            schoolId: subscription.schoolId || null,
          }
        : currentFilters(),
    );
    setDraftReminders(reminders);
    setOpen(true);
  }

  async function save(input, nextReminders = reminders) {
    if (busy) return;

    const payload = {
      enabled: Boolean(input.enabled),
      publisher: newsPublishers[input.publisher] ? input.publisher : 'all',
      category: newsTopics[input.category] ? input.category : 'all',
      schoolId: input.publisher === 'school' && input.schoolId ? input.schoolId : null,
    };

    if (payload.enabled) {
      if (!user?.email || !EMAIL_RE.test(String(user.email).trim())) {
        setFormError('Tài khoản chưa có địa chỉ email hợp lệ để nhận thông báo.');
        return;
      }
      if (payload.schoolId && !schools.some((s) => s.id === payload.schoolId)) {
        setFormError('Trường đã chọn không có trong danh mục hợp lệ.');
        return;
      }
      if (!nextReminders.moet7d && !nextReminders.moet1d && !nextReminders.savedSchools) {
        setFormError('Chọn ít nhất 1 chủ đề nhắc mốc hoặc tin trường để tiếp tục.');
        return;
      }
    }

    setBusy(true);
    setFormError('');
    setError('');

    try {
      setReminders(nextReminders);
      writeJson(remindersKey, nextReminders);

      if (demoMode) {
        writeJson(demoSubKey, payload);
        setData({ subscription: payload, emailConfigured: true });
        setOpen(false);
        notify(
          payload.enabled
            ? 'Đã lưu cài đặt nhận tin & nhắc mốc (chế độ thử nghiệm).'
            : 'Đã tắt nhận tin tuyển sinh.',
        );
        return;
      }

      const next = await api('/news-subscription', 'PUT', payload);
      setData(next);
      setOpen(false);
      notify(
        payload.enabled
          ? next.emailConfigured
            ? 'Đã bật nhận tin tuyển sinh & nhắc mốc qua email.'
            : 'Đã lưu đăng ký. Hệ thống sẽ gửi email ngay khi bật dịch vụ gửi thư.'
          : 'Đã tắt nhận email tuyển sinh.',
      );
    } catch (e) {
      const msg = e.message || 'Không lưu được cài đặt nhận tin.';
      if (open) setFormError(msg);
      else setError(msg);
    } finally {
      setBusy(false);
    }
  }

  const schoolName =
    subscription?.schoolId && schools.find((s) => s.id === subscription.schoolId)?.name;

  const activeReminderTags = [
    reminders.moet7d && reminders.moet1d
      ? 'Mốc Bộ GD&ĐT (7N & 1N)'
      : reminders.moet7d
        ? 'Mốc Bộ GD&ĐT (7N)'
        : reminders.moet1d
          ? 'Mốc Bộ GD&ĐT (1N)'
          : null,
    reminders.savedSchools
      ? savedSchoolIds.length
        ? `Tin ${savedSchoolIds.length} trường NV`
        : 'Tin trường đã lưu NV'
      : null,
  ].filter(Boolean);

  return (
    <>
      <section
        className={`subopt-banner ${subscription?.enabled ? 'active' : ''}`}
        aria-labelledby="news-subscription-heading"
      >
        <div className="subopt-left">
          <span className="subopt-icon" aria-hidden="true">
            {subscription?.enabled ? <BellRing size={18} /> : <Mail size={18} />}
          </span>

          <div className="subopt-copy">
            <div className="subopt-title-row">
              <strong id="news-subscription-heading">Nhận tin mới & nhắc mốc</strong>
              {subscription?.enabled && (
                <span
                  className={`subopt-state-pill ${
                    demoMode ? 'demo' : data?.emailConfigured ? '' : 'pending'
                  }`}
                >
                  <Check size={11} />
                  {demoMode
                    ? 'Đang bật · Demo'
                    : data?.emailConfigured
                      ? 'Đang bật'
                      : 'Đã lưu · Chờ bật email'}
                </span>
              )}
            </div>

            {loading ? (
              <p className="subopt-desc" role="status">
                Đang tải trạng thái đăng ký…
              </p>
            ) : subscription?.enabled ? (
              <div className="subopt-summary-tags">
                <span>
                  {newsPublishers[subscription.publisher]}
                  {schoolName ? ` · ${schoolName}` : ''}
                </span>
                <span>{newsTopics[subscription.category]}</span>
                {activeReminderTags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            ) : (
              <p className="subopt-desc">
                Tối đa 1 email/ngày khi có tin mới & nhắc mốc Bộ GD&ĐT (trước 7 ngày / 1 ngày).
              </p>
            )}

            {!open && <ErrorMessage>{error}</ErrorMessage>}
          </div>
        </div>

        <div className="subopt-actions">
          {error && !data ? (
            <Button onClick={reload} busy={loading}>
              Thử lại
            </Button>
          ) : (
            <>
              <Button
                className={subscription?.enabled ? '' : 'primary'}
                onClick={openModal}
                disabled={loading || !data || busy}
              >
                {subscription?.enabled ? <Settings size={15} /> : <Mail size={15} />}
                {subscription?.enabled ? 'Cài đặt' : 'Đăng ký nhận tin'}
              </Button>
              {subscription?.enabled && (
                <Button
                  busy={busy}
                  onClick={() =>
                    save(
                      {
                        enabled: false,
                        publisher: subscription.publisher,
                        category: subscription.category,
                        schoolId: subscription.schoolId,
                      },
                      reminders,
                    )
                  }
                >
                  Tắt
                </Button>
              )}
            </>
          )}
        </div>
      </section>

      {open && (
        <Modal
          title={subscription?.enabled ? 'Cài đặt nhận tin & nhắc mốc' : 'Đăng ký nhận tin & nhắc mốc'}
          onClose={() => {
            if (!busy) setOpen(false);
          }}
        >
          <form
            className="subopt-form"
            onSubmit={(event) => {
              event.preventDefault();
              save({ ...draft, enabled: true }, draftReminders);
            }}
          >
            <div className="subopt-recipient">
              <strong>{user?.email || 'Chưa có email'}</strong>
              <span>{demoMode ? 'Chế độ thử nghiệm' : 'Tối đa 1 email/ngày'}</span>
            </div>

            <div className="subopt-field-group">
              <span className="subopt-field-label">Nguồn tin</span>
              <div className="subopt-segmented" role="radiogroup" aria-label="Nguồn tin muốn nhận">
                {Object.entries(newsPublishers).map(([value, label]) => {
                  const active = draft.publisher === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={active ? 'active' : ''}
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          publisher: value,
                          schoolId: value === 'school' ? prev.schoolId : null,
                        }))
                      }
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {draft.publisher === 'school' && (
              <label className="subopt-field-group">
                <span className="subopt-field-label">Trường theo dõi</span>
                <select
                  value={draft.schoolId || ''}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, schoolId: event.target.value || null }))
                  }
                >
                  <option value="">Tất cả trường</option>
                  {savedSchoolsList.length > 0 && (
                    <optgroup label="Trường bạn đã lưu NV">
                      {savedSchoolsList.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.id} · {item.name}
                        </option>
                      ))}
                    </optgroup>
                  )}
                  <optgroup label={savedSchoolsList.length > 0 ? 'Các trường khác' : 'Danh sách trường'}>
                    {otherSchoolsList.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.id} · {item.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </label>
            )}

            <label className="subopt-field-group">
              <span className="subopt-field-label">Chủ đề tin</span>
              <select
                value={draft.category}
                onChange={(event) =>
                  setDraft((prev) => ({ ...prev, category: event.target.value }))
                }
              >
                {Object.entries(newsTopics).map(([value, label]) => (
                  <option value={value} key={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>

            <div className="subopt-field-group">
              <span className="subopt-field-label">Chủ đề nhắc mốc & ưu tiên</span>
              <div className="subopt-toggles">
                <label className={`subopt-toggle-item ${draftReminders.moet7d ? 'checked' : ''}`}>
                  <span className="subopt-toggle-copy">
                    <strong>Nhắc mốc lịch Bộ GD&ĐT trước 7 ngày</strong>
                    <small>Kỳ thi THPT, ĐGNL, mở cổng đăng ký & điều chỉnh nguyện vọng</small>
                  </span>
                  <input
                    type="checkbox"
                    checked={draftReminders.moet7d}
                    onChange={(e) =>
                      setDraftReminders((prev) => ({ ...prev, moet7d: e.target.checked }))
                    }
                  />
                </label>

                <label className={`subopt-toggle-item ${draftReminders.moet1d ? 'checked' : ''}`}>
                  <span className="subopt-toggle-copy">
                    <strong>Nhắc mốc lịch Bộ GD&ĐT trước 1 ngày</strong>
                    <small>Nhắc gấp sát hạn để tránh quên xác nhận nhập học / khóa nguyện vọng</small>
                  </span>
                  <input
                    type="checkbox"
                    checked={draftReminders.moet1d}
                    onChange={(e) =>
                      setDraftReminders((prev) => ({ ...prev, moet1d: e.target.checked }))
                    }
                  />
                </label>

                <label
                  className={`subopt-toggle-item ${draftReminders.savedSchools ? 'checked' : ''}`}
                >
                  <span className="subopt-toggle-copy">
                    <strong>Tin mới từ trường đã lưu NV</strong>
                    <small>
                      {savedSchoolIds.length
                        ? `Đang theo dõi ${savedSchoolIds.length} trường trong danh sách nguyện vọng của bạn`
                        : 'Tự động áp dụng ngay khi bạn lưu nguyện vọng'}
                    </small>
                  </span>
                  <input
                    type="checkbox"
                    checked={draftReminders.savedSchools}
                    onChange={(e) =>
                      setDraftReminders((prev) => ({ ...prev, savedSchools: e.target.checked }))
                    }
                  />
                </label>
              </div>
            </div>

            {hasActivePageFilter && (
              <div className="subopt-form-meta">
                <Button
                  type="button"
                  disabled={busy}
                  onClick={() => setDraft(currentFilters())}
                >
                  <SlidersHorizontal size={14} /> Dùng bộ lọc đang xem
                </Button>
              </div>
            )}

            <ErrorMessage>{formError}</ErrorMessage>

            <div className="subopt-form-actions">
              <Button type="button" disabled={busy} onClick={() => setOpen(false)}>
                Hủy
              </Button>
              <Button type="submit" className="primary" busy={busy}>
                {subscription?.enabled ? 'Lưu thay đổi' : 'Xác nhận đăng ký'}
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
