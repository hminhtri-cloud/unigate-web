import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChartNoAxesCombined,
  Check,
  CheckCircle2,
  Clock,
  Cloud,
  Compass,
  Keyboard,
  LocateFixed,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
import { api } from './api';
import { useApp } from './context';
import { Button, ErrorMessage, Modal, PageTitle } from './components';
import Results from './Results';
import { calculateResult } from '../shared/domain.mjs';
import {
  HOLLAND_METHODOLOGY,
  HOLLAND_MODES,
  questionNotice,
  questions as localQuestions,
  questionVersion,
} from '../data/questions.mjs';
import './holland-opt.css';

const PAGE_SIZE = 5;
const SCALE_LABELS = HOLLAND_METHODOLOGY.scale.labels;

function sanitizeAnswers(raw) {
  if (!raw || typeof raw !== 'object') return {};
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    const id = Number(k);
    if (Number.isInteger(id) && id >= 1 && id <= 60 && Number.isInteger(v) && v >= 1 && v <= 5) {
      out[id] = v;
    }
  }
  return out;
}

function getDraftStorageKey(userId, demoMode) {
  return `unigate-holland-draft-${userId || (demoMode ? 'demo' : 'guest')}`;
}

function readLocalDraft(storageKey, demoMode) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.answers) {
        const answers = sanitizeAnswers(parsed.answers);
        const hasBeyond30 = Object.keys(answers).some((k) => Number(k) > 30);
        const mode = hasBeyond30 ? 'full' : parsed.mode === 'full' ? 'full' : 'mini';
        const maxPages = mode === 'mini' ? 6 : 12;
        return {
          answers,
          mode,
          page: Number.isInteger(parsed.page) ? Math.min(maxPages - 1, Math.max(0, parsed.page)) : 0,
          updatedAt: parsed.updatedAt || null,
        };
      }
      const answers = sanitizeAnswers(parsed);
      const mode = Object.keys(answers).some((k) => Number(k) > 30) ? 'full' : 'mini';
      return { answers, mode, page: 0, updatedAt: null };
    }
    if (demoMode) {
      const legacy = localStorage.getItem('unigate-demo-draft');
      if (legacy) {
        const answers = sanitizeAnswers(JSON.parse(legacy));
        const mode = Object.keys(answers).some((k) => Number(k) > 30) ? 'full' : 'mini';
        return { answers, mode, page: 0, updatedAt: null };
      }
    }
  } catch {}
  return { answers: {}, mode: 'mini', page: 0, updatedAt: null };
}

function writeLocalDraft(storageKey, answers, page, mode, demoMode) {
  try {
    const keys = Object.keys(answers);
    if (!keys.length) {
      localStorage.removeItem(storageKey);
      if (demoMode) localStorage.removeItem('unigate-demo-draft');
      return;
    }
    localStorage.setItem(
      storageKey,
      JSON.stringify({ answers, page, mode, updatedAt: new Date().toISOString() }),
    );
    if (demoMode) {
      localStorage.setItem('unigate-demo-draft', JSON.stringify(answers));
    }
  } catch {}
}

function clearLocalDraft(storageKey, demoMode) {
  try {
    localStorage.removeItem(storageKey);
    if (demoMode) localStorage.removeItem('unigate-demo-draft');
  } catch {}
}

export default function Holland({ initialTab, params = new URLSearchParams() }) {
  const isDiscoverFlow = params?.get('flow') === 'discover';
  const { user, refresh, notify, demoMode, results, setResults } = useApp();
  const storageKey = useMemo(() => getDraftStorageKey(user?.id, demoMode), [user?.id, demoMode]);

  const [view, setView] = useState(() => initialTab || (results.length ? 'results' : 'quiz'));
  const [data, setData] = useState(null);
  const [quizMode, setQuizMode] = useState('mini');
  const [answers, setAnswers] = useState({});
  const [started, setStarted] = useState(false);
  const [page, setPage] = useState(0);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [recoverableDraft, setRecoverableDraft] = useState(null);

  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [resetConfirm, setResetConfirm] = useState(false);

  const queue = useRef(Promise.resolve());
  const latest = useRef({});
  const requestId = useRef(crypto.randomUUID());
  const saveCount = useRef(0);
  const cardRefs = useRef([]);

  const activeQuestions = useMemo(() => {
    if (!data?.questions?.length) return [];
    return quizMode === 'mini' ? data.questions.slice(0, 30) : data.questions;
  }, [data, quizMode]);

  const totalQuestions = quizMode === 'mini' ? 30 : 60;
  const totalPages = Math.ceil(totalQuestions / PAGE_SIZE);

  const count = useMemo(
    () => activeQuestions.filter((q) => Boolean(answers[q.id])).length,
    [activeQuestions, answers],
  );
  const totalAnsweredAll = Object.keys(answers).length;
  const pct = Math.round((count / totalQuestions) * 100);

  useEffect(() => {
    if (initialTab) setView(initialTab);
  }, [initialTab]);

  const focusQuestionAt = useCallback(
    (targetPage, targetIndex, scroll = true) => {
      const safePage = Math.min(totalPages - 1, Math.max(0, targetPage));
      const safeIdx = Math.min(PAGE_SIZE - 1, Math.max(0, targetIndex));
      setPage(safePage);
      setFocusedIndex(safeIdx);
      if (scroll) {
        requestAnimationFrame(() => {
          const el = cardRefs.current[safeIdx];
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          else window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
    },
    [totalPages],
  );

  const switchMode = useCallback(
    (nextMode) => {
      if (nextMode !== 'mini' && nextMode !== 'full') return;
      setQuizMode(nextMode);
      const nextList = data?.questions ? (nextMode === 'mini' ? data.questions.slice(0, 30) : data.questions) : [];
      const firstEmpty = nextList.findIndex((q) => !latest.current[q.id]);
      const target = firstEmpty >= 0 ? firstEmpty : 0;
      const nextPage = Math.floor(target / PAGE_SIZE);
      setPage(nextPage);
      setFocusedIndex(target % PAGE_SIZE);
      if (Object.keys(latest.current).length > 0) {
        writeLocalDraft(storageKey, latest.current, nextPage, nextMode, demoMode);
      }
    },
    [data, storageKey, demoMode],
  );

  const load = useCallback(async () => {
    try {
      setError('');
      const localDraft = readLocalDraft(storageKey, demoMode);
      const localCount = Object.keys(localDraft.answers).length;

      if (demoMode) {
        const q = { questions: localQuestions, version: questionVersion, notice: questionNotice };
        setData(q);
        setAnswers(localDraft.answers);
        latest.current = localDraft.answers;
        setQuizMode(localDraft.mode);
        setRecoverableDraft(null);
        const scoped = localDraft.mode === 'mini' ? q.questions.slice(0, 30) : q.questions;
        const firstEmpty = scoped.findIndex((x) => !localDraft.answers[x.id]);
        const target = firstEmpty >= 0 ? firstEmpty : 0;
        setPage(Math.floor(target / PAGE_SIZE));
        setFocusedIndex(target % PAGE_SIZE);
        return;
      }

      const [q, serverRaw] = await Promise.all([api('/questions'), api('/draft')]);
      const serverAnswers = sanitizeAnswers(serverRaw);
      const serverCount = Object.keys(serverAnswers).length;
      const inferredMode = Object.keys(serverAnswers).some((k) => Number(k) > 30)
        ? 'full'
        : localDraft.mode || 'mini';

      setData(q);
      setAnswers(serverAnswers);
      latest.current = serverAnswers;
      setQuizMode(inferredMode);

      if (localCount > serverCount) {
        setRecoverableDraft(localDraft);
      } else {
        setRecoverableDraft(null);
      }

      const scoped = inferredMode === 'mini' ? q.questions.slice(0, 30) : q.questions;
      const firstEmpty = scoped.findIndex((x) => !serverAnswers[x.id]);
      const target = firstEmpty >= 0 ? firstEmpty : 0;
      setPage(Math.floor(target / PAGE_SIZE));
      setFocusedIndex(target % PAGE_SIZE);
    } catch (e) {
      setError(e.message);
    }
  }, [demoMode, storageKey]);

  useEffect(() => {
    load();
  }, [load]);

  const persistServerDraft = useCallback(
    (nextAnswers) => {
      if (demoMode || !data?.version) return;
      setSaving(true);
      setSaveError('');
      const sequence = ++saveCount.current;
      queue.current = queue.current
        .catch(() => {})
        .then(() => api('/draft', 'PUT', { answers: nextAnswers, version: data.version }))
        .then(() => {
          if (sequence === saveCount.current) {
            setSaving(false);
            setSaveError('');
          }
        })
        .catch((e) => {
          if (sequence === saveCount.current) {
            setSaving(false);
            setSaveError(e.message);
          }
        });
    },
    [demoMode, data?.version],
  );

  const choose = useCallback(
    (id, value) => {
      const next = { ...latest.current, [id]: value };
      latest.current = next;
      setAnswers(next);
      setRecoverableDraft(null);
      writeLocalDraft(storageKey, next, page, quizMode, demoMode);
      persistServerDraft(next);
    },
    [storageKey, page, quizMode, demoMode, persistServerDraft],
  );

  const restoreLocalDraft = useCallback(() => {
    if (!recoverableDraft || !data) return;
    const restored = recoverableDraft.answers;
    const nextMode = recoverableDraft.mode || (Object.keys(restored).some((k) => Number(k) > 30) ? 'full' : 'mini');
    latest.current = restored;
    setAnswers(restored);
    setQuizMode(nextMode);
    setRecoverableDraft(null);
    const scoped = nextMode === 'mini' ? data.questions.slice(0, 30) : data.questions;
    const firstEmpty = scoped.findIndex((x) => !restored[x.id]);
    const target = firstEmpty >= 0 ? firstEmpty : 0;
    setPage(Math.floor(target / PAGE_SIZE));
    setFocusedIndex(target % PAGE_SIZE);
    persistServerDraft(restored);
    const scopedCount = scoped.filter((x) => Boolean(restored[x.id])).length;
    notify(`Đã khôi phục bản nháp (${scopedCount}/${scoped.length} câu).`);
  }, [recoverableDraft, data, persistServerDraft, notify]);

  async function saveNow() {
    writeLocalDraft(storageKey, latest.current, page, quizMode, demoMode);
    if (demoMode) {
      notify('Đã lưu bản nháp cục bộ.');
      return;
    }
    setBusy(true);
    try {
      await queue.current;
      await api('/draft', 'PUT', { answers: latest.current, version: data.version });
      setSaveError('');
      notify('Đã đồng bộ tiến trình vào tài khoản.');
    } catch (e) {
      setSaveError(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function performReset() {
    setBusy(true);
    try {
      latest.current = {};
      setAnswers({});
      setRecoverableDraft(null);
      setSaveError('');
      clearLocalDraft(storageKey, demoMode);
      if (!demoMode) {
        await queue.current.catch(() => {});
        await api('/draft', 'DELETE').catch(() => {});
      }
      setPage(0);
      setFocusedIndex(0);
      setResetConfirm(false);
      notify('Đã làm mới bài trắc nghiệm.');
    } finally {
      setBusy(false);
    }
  }

  function handleResetRequest() {
    if (totalAnsweredAll < 5) {
      performReset();
    } else {
      setResetConfirm(true);
    }
  }

  async function submit() {
    setBusy(true);
    setError('');
    try {
      const scopedAnswers =
        quizMode === 'mini'
          ? Object.fromEntries(Object.entries(latest.current).filter(([k]) => Number(k) >= 1 && Number(k) <= 30))
          : latest.current;

      if (demoMode) {
        const res = calculateResult(activeQuestions, scopedAnswers);
        setResults((current) => [
          {
            id: `demo-${Date.now()}`,
            code: res.code,
            scores: res.scores,
            version: questionVersion,
            mode: quizMode,
            createdAt: new Date().toISOString(),
          },
          ...current,
        ]);
        clearLocalDraft(storageKey, true);
        latest.current = {};
        setAnswers({});
        setPage(0);
        setFocusedIndex(0);
        setConfirm(false);
        setStarted(false);
        setView('results');
        notify(`Đã hoàn thành trắc nghiệm Holland (${totalQuestions} câu)!`);
        return;
      }
      await queue.current;
      await api('/results', 'POST', {
        answers: scopedAnswers,
        version: data.version,
        mode: quizMode,
        requestId: requestId.current,
      });
      requestId.current = crypto.randomUUID();
      clearLocalDraft(storageKey, false);
      latest.current = {};
      setAnswers({});
      setPage(0);
      setFocusedIndex(0);
      await refresh();
      setConfirm(false);
      setStarted(false);
      setView('results');
      notify(`Đã hoàn thành trắc nghiệm Holland (${totalQuestions} câu)!`);
    } catch (e) {
      setError(e.message);
      setConfirm(false);
    } finally {
      setBusy(false);
    }
  }

  const pageQuestions = useMemo(
    () => activeQuestions.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE),
    [activeQuestions, page],
  );

  const firstUnansweredIndex = useMemo(
    () => activeQuestions.findIndex((q) => !answers[q.id]),
    [activeQuestions, answers],
  );

  const jumpToFirstUnanswered = useCallback(() => {
    if (firstUnansweredIndex < 0) return;
    focusQuestionAt(Math.floor(firstUnansweredIndex / PAGE_SIZE), firstUnansweredIndex % PAGE_SIZE, true);
  }, [firstUnansweredIndex, focusQuestionAt]);

  // Keyboard shortcuts: 1-5 answer & advance, Arrow keys navigate, Enter submits when complete
  useEffect(() => {
    if (!started || view !== 'quiz' || confirm || resetConfirm || !pageQuestions.length) return;

    function onKeyDown(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = e.target?.tagName;
      const inputType = e.target?.type;
      if (tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return;
      if (tag === 'INPUT' && inputType !== 'radio') return;

      if (e.key >= '1' && e.key <= '5') {
        const value = Number(e.key);
        const currentQ = pageQuestions[focusedIndex];
        if (!currentQ) return;
        e.preventDefault();
        choose(currentQ.id, value);
        if (focusedIndex < pageQuestions.length - 1) {
          focusQuestionAt(page, focusedIndex + 1, true);
        } else if (page < totalPages - 1) {
          setPage((p) => p + 1);
          setFocusedIndex(0);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        if (focusedIndex < pageQuestions.length - 1) {
          focusQuestionAt(page, focusedIndex + 1, true);
        } else if (page < totalPages - 1) {
          setPage((p) => p + 1);
          setFocusedIndex(0);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        if (focusedIndex > 0) {
          focusQuestionAt(page, focusedIndex - 1, true);
        } else if (page > 0) {
          setPage((p) => p - 1);
          setFocusedIndex(PAGE_SIZE - 1);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (e.key === 'Enter' && count === totalQuestions && page === totalPages - 1) {
        e.preventDefault();
        setConfirm(true);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    started,
    view,
    confirm,
    resetConfirm,
    pageQuestions,
    focusedIndex,
    page,
    totalPages,
    count,
    totalQuestions,
    choose,
    focusQuestionAt,
  ]);

  return (
    <>
      <PageTitle title="Trắc nghiệm Holland" />

      {results.length > 0 && (
        <div className="subpage-tabs ug-hol-tabs no-print" role="tablist" aria-label="Chế độ xem">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'results'}
            className={view === 'results' ? 'active' : ''}
            onClick={() => setView('results')}
          >
            <ChartNoAxesCombined size={15} /> Kết quả ({results[0].code})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'quiz'}
            className={view === 'quiz' ? 'active' : ''}
            onClick={() => setView('quiz')}
          >
            <Compass size={15} /> Làm bài trắc nghiệm
          </button>
        </div>
      )}

      {view === 'results' && results.length > 0 ? (
        <Results
          embedded
          isDiscoverFlow={isDiscoverFlow}
          onRetake={() => {
            setView('quiz');
            setStarted(false);
          }}
        />
      ) : (
        <>
          <ErrorMessage>{error}</ErrorMessage>

          {recoverableDraft && (
            <div className="ug-hol-draft-banner" role="status">
              <span>
                <Sparkles size={15} /> Có bản nháp cục bộ ({Object.keys(recoverableDraft.answers).length} câu) chưa đồng bộ.
              </span>
              <div className="button-row">
                <Button type="button" className="primary" onClick={restoreLocalDraft}>
                  Khôi phục bản nháp
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    clearLocalDraft(storageKey, demoMode);
                    setRecoverableDraft(null);
                  }}
                >
                  Bỏ qua
                </Button>
              </div>
            </div>
          )}

          {!data ? (
            error ? (
              <Button onClick={load}>Thử lại</Button>
            ) : (
              <p className="loading">Đang tải bộ câu hỏi…</p>
            )
          ) : !started ? (
            <div className="quiz-intro ug-hol-intro panel">
              <div className="ug-hol-intro-icon" aria-hidden="true">
                <Compass size={26} />
              </div>
              <h2>Khám phá sở thích Holland (RIASEC)</h2>
              <p>Chọn mức độ bạn thấy hứng thú với từng hoạt động, kể cả khi chưa từng trải nghiệm.</p>

              <div className="ug-hol-mode-grid" role="radiogroup" aria-label="Chọn độ dài bài trắc nghiệm">
                {Object.values(HOLLAND_MODES).map((m) => {
                  const active = quizMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`ug-hol-mode-card ${active ? 'active' : ''}`}
                      onClick={() => switchMode(m.id)}
                    >
                      <span className="ug-hol-mode-head">
                        <strong>{m.title}</strong>
                        <span className="ug-hol-mode-badge">{m.badge}</span>
                      </span>
                      <span className="ug-hol-mode-time">
                        <Clock size={12} /> {m.minutes}
                      </span>
                      <small>{m.summary}</small>
                    </button>
                  );
                })}
              </div>

              <div className="ug-hol-meta-pills">
                <span><CheckCircle2 size={13} /> Tự động lưu bản nháp</span>
                <span><Keyboard size={13} /> Phím 1–5 chọn nhanh</span>
              </div>

              <div className="ug-hol-intro-actions">
                <Button className="primary" onClick={() => setStarted(true)}>
                  {count > 0 ? `Tiếp tục (${count}/${totalQuestions})` : `Bắt đầu (${totalQuestions} câu)`}{' '}
                  <ArrowRight size={15} />
                </Button>
                {totalAnsweredAll > 0 && (
                  <Button type="button" onClick={handleResetRequest}>
                    <RotateCcw size={14} /> Làm mới
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="ug-hol-shell">
              {/* Ultra-slim sticky progress strip */}
              <div className="ug-hol-strip">
                <div className="ug-hol-strip-row">
                  <div className="ug-hol-strip-left">
                    <span className="ug-hol-counter">
                      <strong>{count}</strong>/{totalQuestions}
                    </span>
                    <div className="ug-hol-mode-switch-inline" role="group" aria-label="Đổi chế độ 30 hoặc 60 câu">
                      <button
                        type="button"
                        className={quizMode === 'mini' ? 'active' : ''}
                        onClick={() => switchMode('mini')}
                      >
                        30 câu
                      </button>
                      <button
                        type="button"
                        className={quizMode === 'full' ? 'active' : ''}
                        onClick={() => switchMode('full')}
                      >
                        60 câu
                      </button>
                    </div>
                  </div>

                  <div className="ug-hol-strip-right">
                    {saveError ? (
                      <button type="button" className="ug-hol-strip-action is-error" onClick={saveNow}>
                        Thử lưu lại
                      </button>
                    ) : (
                      <span className="ug-hol-strip-saved" title={demoMode ? 'Tự động lưu trên máy' : 'Tự động đồng bộ tài khoản'}>
                        <CheckCircle2 size={13} />
                        <span>{saving ? 'Đang lưu…' : 'Đã lưu'}</span>
                      </span>
                    )}
                    {count > 0 && count < totalQuestions && firstUnansweredIndex >= 0 && (
                      <button
                        type="button"
                        className="ug-hol-jump-btn"
                        onClick={jumpToFirstUnanswered}
                      >
                        <LocateFixed size={12} /> Câu {firstUnansweredIndex + 1}
                      </button>
                    )}
                    {totalAnsweredAll > 0 && (
                      <button
                        type="button"
                        className="ug-hol-strip-reset"
                        disabled={busy}
                        title="Làm mới bài làm"
                        onClick={handleResetRequest}
                      >
                        <RotateCcw size={13} />
                      </button>
                    )}
                  </div>
                </div>

                <div
                  className="ug-hol-bar"
                  role="progressbar"
                  aria-valuenow={count}
                  aria-valuemin={0}
                  aria-valuemax={totalQuestions}
                >
                  <span style={{ width: `${pct}%` }} />
                </div>
              </div>

              {/* Single clean white sheet with 16Personalities-style graded 5-circle Likert scale */}
              <section className="panel ug-hol-sheet" aria-label="Câu hỏi trắc nghiệm">
                {pageQuestions.map((q, idx) => {
                  const isFocused = idx === focusedIndex;
                  const valSelected = answers[q.id] || 0;
                  const isAnswered = valSelected > 0;
                  return (
                    <fieldset
                      key={q.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      className={`ug-hol-item ${isFocused ? 'is-focused' : ''} ${isAnswered ? 'is-answered' : ''}`}
                      onClick={() => setFocusedIndex(idx)}
                    >
                      <legend className="ug-hol-statement">
                        <span className="ug-hol-idx">{String(q.id).padStart(2, '0')}</span>
                        <span>{q.content}</span>
                      </legend>

                      <div className="ug-hol-likert" role="radiogroup" aria-label={q.content}>
                        <span className="ug-hol-pole pole-neg">Không thích</span>
                        <div className="ug-hol-circles">
                          {SCALE_LABELS.map((label, i) => {
                            const val = i + 1;
                            const checked = valSelected === val;
                            const tone = val <= 2 ? 'neg' : val === 3 ? 'mid' : 'pos';
                            const size = val === 1 || val === 5 ? 'lg' : val === 2 || val === 4 ? 'md' : 'sm';
                            return (
                              <label
                                key={val}
                                className={`ug-hol-circle tone-${tone} size-${size} ${checked ? 'selected' : ''}`}
                                title={`${val} · ${label}`}
                              >
                                <input
                                  type="radio"
                                  name={`question-${q.id}`}
                                  value={val}
                                  aria-label={label}
                                  checked={checked}
                                  onFocus={() => setFocusedIndex(idx)}
                                  onChange={() => {
                                    choose(q.id, val);
                                    if (idx < pageQuestions.length - 1) {
                                      focusQuestionAt(page, idx + 1, true);
                                    }
                                  }}
                                />
                                <span className="ug-hol-ring" aria-hidden="true">
                                  {checked && <Check size={size === 'sm' ? 13 : 16} strokeWidth={2.8} />}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                        <span className="ug-hol-pole pole-pos">Rất thích</span>
                      </div>

                      <div className="ug-hol-mobile-poles" aria-hidden="true">
                        <span>Không thích</span>
                        <span>Trung lập</span>
                        <span>Rất thích</span>
                      </div>
                    </fieldset>
                  );
                })}
              </section>

              <ErrorMessage>{saveError}</ErrorMessage>

              {/* Clean bottom navigation with interactive page dots */}
              <div className="ug-hol-nav">
                <Button
                  type="button"
                  disabled={page === 0}
                  onClick={() => {
                    setPage((p) => p - 1);
                    setFocusedIndex(0);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <ArrowLeft size={15} /> Trước
                </Button>

                <div className="ug-hol-dots" role="navigation" aria-label="Chuyển trang câu hỏi">
                  {Array.from({ length: totalPages }, (_, pIdx) => {
                    const slice = activeQuestions.slice(pIdx * PAGE_SIZE, (pIdx + 1) * PAGE_SIZE);
                    const done = slice.length > 0 && slice.every((q) => Boolean(answers[q.id]));
                    const partial = !done && slice.some((q) => Boolean(answers[q.id]));
                    return (
                      <button
                        key={pIdx}
                        type="button"
                        className={`ug-hol-dot ${pIdx === page ? 'active' : ''} ${done ? 'done' : partial ? 'partial' : ''}`}
                        aria-label={`Trang ${pIdx + 1}/${totalPages}${done ? ' (đã xong)' : ''}`}
                        title={`Trang ${pIdx + 1} (câu ${pIdx * PAGE_SIZE + 1}–${Math.min(totalQuestions, (pIdx + 1) * PAGE_SIZE)})`}
                        onClick={() => {
                          setPage(pIdx);
                          setFocusedIndex(0);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      />
                    );
                  })}
                </div>

                {page < totalPages - 1 ? (
                  <Button
                    type="button"
                    className="primary"
                    onClick={() => {
                      setPage((p) => p + 1);
                      setFocusedIndex(0);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    Tiếp <ArrowRight size={15} />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    className="primary"
                    disabled={count !== totalQuestions}
                    onClick={() => setConfirm(true)}
                  >
                    Xem kết quả <Send size={15} />
                  </Button>
                )}
              </div>

              <p className="ug-hol-quiet-hint">
                Mẹo: bấm phím <kbd>1</kbd>–<kbd>5</kbd> để chọn nhanh và tự chuyển câu tiếp theo.
              </p>
            </div>
          )}

          {confirm && (
            <Modal title="Xem kết quả Holland?" onClose={() => !busy && setConfirm(false)}>
              <p>
                Bạn đã hoàn thành đủ {totalQuestions}/{totalQuestions} câu ({quizMode === 'mini' ? 'bản nhanh O*NET Mini-IP' : 'bản đầy đủ O*NET Short Form'}). UniGate sẽ tính hồ sơ 6 nhóm RIASEC và mức độ phù hợp 23 lĩnh vực đào tạo Bộ GD&ĐT (O*NET 30.0).
              </p>
              <div className="button-row">
                <Button type="button" disabled={busy} onClick={() => setConfirm(false)}>
                  Kiểm tra lại
                </Button>
                {quizMode === 'mini' && (
                  <Button
                    type="button"
                    disabled={busy}
                    onClick={() => {
                      setConfirm(false);
                      switchMode('full');
                    }}
                  >
                    Làm thêm 30 câu nữa
                  </Button>
                )}
                <Button type="button" className="primary" busy={busy} onClick={submit}>
                  Nộp bài & xem kết quả
                </Button>
              </div>
            </Modal>
          )}

          {resetConfirm && (
            <Modal title="Làm mới bài trắc nghiệm?" onClose={() => !busy && setResetConfirm(false)}>
              <p>
                Bạn đã trả lời {count}/{totalQuestions} câu. Làm mới sẽ xóa toàn bộ bản nháp hiện tại để bắt đầu lại từ câu 1.
              </p>
              <div className="button-row">
                <Button type="button" disabled={busy} onClick={() => setResetConfirm(false)}>
                  Giữ bản nháp
                </Button>
                <Button type="button" className="primary" busy={busy} onClick={performReset}>
                  Xóa nháp & làm lại
                </Button>
              </div>
            </Modal>
          )}
        </>
      )}
    </>
  );
}
