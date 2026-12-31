import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Building2,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Landmark,
  RotateCcw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useApp } from './context';
import { Button, Empty, Link, PageTitle } from './components';
import {
  admissionNews,
  ministryNewsUrl,
  newsCategories,
  newsReviewedAt,
  newsYear,
} from '../data/admission-news.mjs';
import './news.css';
import './news-opt.css';
import NewsSubscription from './NewsSubscription';

const PAGE_SIZE = 8;
const VNUHCM_FALLBACK_IDS = new Set(['UIT', 'HCMUS', 'HCMUT', 'IU', 'UEL', 'USSH', 'UHS', 'AGU']);
const CUTOFF_PROPOSAL_RE = /diem chuan|de an|chi tieu|trung tuyen|phuong thuc xet tuyen|xet tuyen bo sung|quy che/;

const dateLabel = (date) => (date ? date.split('-').reverse().join('/') : '');
const normalizeText = (text = '') =>
  String(text)
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');

function extractDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

export default function News() {
  const { catalog, wishes } = useApp();
  const [quickFilter, setQuickFilter] = useState('all');
  const [category, setCategory] = useState('');
  const [school, setSchool] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const vnuhcmIds = useMemo(() => {
    const unis = catalog?.universities || [];
    const fromCatalog = unis
      .filter((u) => u.system === 'ĐHQG-HCM' || u.group === 'ĐHQG-HCM')
      .map((u) => u.id);
    return fromCatalog.length ? new Set(fromCatalog) : VNUHCM_FALLBACK_IDS;
  }, [catalog]);

  const savedSchoolIds = useMemo(() => {
    const majorsById = new Map((catalog?.majors || []).map((m) => [m.id, m.universityId]));
    const ids = new Set();
    for (const wish of wishes || []) {
      const uniId = majorsById.get(wish.majorId);
      if (uniId) ids.add(uniId);
    }
    return ids;
  }, [catalog, wishes]);

  const newsSchools = useMemo(() => {
    const map = new Map();
    for (const article of admissionNews) {
      if (article.sourceId !== 'MOET' && !map.has(article.sourceId)) {
        map.set(article.sourceId, article.sourceName || article.sourceId);
      }
    }
    return [...map.entries()].sort((a, b) => a[1].localeCompare(b[1], 'vi'));
  }, []);

  const savedNewsSchools = useMemo(
    () => newsSchools.filter(([id]) => savedSchoolIds.has(id)),
    [newsSchools, savedSchoolIds],
  );
  const otherNewsSchools = useMemo(
    () => newsSchools.filter(([id]) => !savedSchoolIds.has(id)),
    [newsSchools, savedSchoolIds],
  );

  const matchesQuickFilter = (article, filterKey) => {
    if (filterKey === 'all') return true;
    if (filterKey === 'saved') return savedSchoolIds.has(article.sourceId);
    if (filterKey === 'moet') return article.sourceId === 'MOET';
    if (filterKey === 'vnuhcm') {
      if (vnuhcmIds.has(article.sourceId)) return true;
      const hay = normalizeText(`${article.title} ${article.summary}`);
      return hay.includes('dhqg-hcm') || hay.includes('dhqg hcm') || hay.includes('dai hoc quoc gia tp');
    }
    if (filterKey === 'cutoff') {
      const hay = normalizeText(`${article.title} ${article.summary}`);
      return CUTOFF_PROPOSAL_RE.test(hay);
    }
    return true;
  };

  const quickCounts = useMemo(
    () => ({
      all: admissionNews.length,
      saved: admissionNews.filter((a) => matchesQuickFilter(a, 'saved')).length,
      moet: admissionNews.filter((a) => matchesQuickFilter(a, 'moet')).length,
      vnuhcm: admissionNews.filter((a) => matchesQuickFilter(a, 'vnuhcm')).length,
      cutoff: admissionNews.filter((a) => matchesQuickFilter(a, 'cutoff')).length,
    }),
    [savedSchoolIds, vnuhcmIds],
  );

  const query = normalizeText(search.trim());

  const articles = useMemo(
    () =>
      admissionNews.filter((article) => {
        if (!matchesQuickFilter(article, quickFilter)) return false;
        if (category && article.category !== category) return false;
        if (school && article.sourceId !== school) return false;
        if (query) {
          const hay = normalizeText(
            `${article.title} ${article.summary || ''} ${article.sourceName || 'Bộ GD&ĐT'} ${article.sourceId} ${newsCategories[article.category] || ''} ${extractDomain(article.url)}`,
          );
          if (!hay.includes(query)) return false;
        }
        return true;
      }),
    [quickFilter, category, school, query, savedSchoolIds, vnuhcmIds],
  );

  const hasFilters = quickFilter !== 'all' || Boolean(category || school || search.trim());

  const selectQuick = (next) => {
    setQuickFilter(next);
    if (next === 'moet') setSchool('');
    setPage(1);
  };

  const resetAll = () => {
    setQuickFilter('all');
    setCategory('');
    setSchool('');
    setSearch('');
    setPage(1);
  };

  const derivedPublisher =
    quickFilter === 'moet'
      ? 'ministry'
      : school || quickFilter === 'saved' || quickFilter === 'vnuhcm'
        ? 'school'
        : '';

  const quickChips = [
    { key: 'all', label: 'Tất cả', count: quickCounts.all },
    { key: 'saved', label: 'Trường bạn đã lưu NV', count: quickCounts.saved, icon: Bookmark },
    { key: 'moet', label: 'Bộ GD&ĐT', count: quickCounts.moet, icon: Landmark },
    { key: 'vnuhcm', label: 'ĐHQG-HCM', count: quickCounts.vnuhcm },
    { key: 'cutoff', label: 'Điểm chuẩn / Đề án', count: quickCounts.cutoff },
  ];

  const visibleArticles = articles.slice(0, page * PAGE_SIZE);

  return (
    <div className="nopt-wrap">
      <PageTitle
        title="Tin tuyển sinh"
        action={
          <a className="text-link" href={ministryNewsUrl} target="_blank" rel="noreferrer">
            Cổng Bộ GD&ĐT <ExternalLink size={14} />
          </a>
        }
      />

      <NewsSubscription
        publisher={derivedPublisher}
        category={category}
        school={school}
        savedSchoolIds={[...savedSchoolIds]}
      />

      <section className="nopt-controls" aria-label="Bộ lọc tin tuyển sinh">
        <div className="nopt-chips" role="group" aria-label="Lọc nhanh theo nguồn và nhu cầu">
          {quickChips.map(({ key, label, count, icon: ChipIcon }) => {
            const active = quickFilter === key;
            return (
              <button
                key={key}
                type="button"
                className={`nopt-chip ${active ? 'active' : ''}`}
                aria-pressed={active}
                onClick={() => selectQuick(key)}
              >
                {ChipIcon && <ChipIcon size={13} />}
                <span>{label}</span>
                <span className="nopt-chip-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="nopt-toolbar">
          <div className="nopt-search">
            <Search size={15} className="nopt-search-icon" aria-hidden="true" />
            <input
              type="search"
              aria-label="Tìm bài viết tuyển sinh"
              placeholder="Tìm tên trường, điểm chuẩn, đề án, học bổng…"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
            {search && (
              <button
                type="button"
                className="nopt-search-clear"
                aria-label="Xóa từ khóa"
                onClick={() => {
                  setSearch('');
                  setPage(1);
                }}
              >
                <X size={14} />
              </button>
            )}
          </div>

          <select
            className="nopt-select"
            aria-label="Chủ đề tin tuyển sinh"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
          >
            <option value="">Tất cả chủ đề</option>
            {Object.entries(newsCategories).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>

          <select
            className="nopt-select"
            aria-label="Lọc theo trường"
            value={school}
            onChange={(e) => {
              const nextSchool = e.target.value;
              setSchool(nextSchool);
              if (nextSchool && quickFilter === 'moet') setQuickFilter('all');
              setPage(1);
            }}
          >
            <option value="">Tất cả trường có tin ({newsSchools.length})</option>
            {savedNewsSchools.length > 0 && (
              <optgroup label="Trường bạn đã lưu NV">
                {savedNewsSchools.map(([id, name]) => (
                  <option key={id} value={id}>
                    {id} · {name}
                  </option>
                ))}
              </optgroup>
            )}
            <optgroup label={savedNewsSchools.length > 0 ? 'Các trường khác' : 'Danh sách trường'}>
              {otherNewsSchools.map(([id, name]) => (
                <option key={id} value={id}>
                  {id} · {name}
                </option>
              ))}
            </optgroup>
          </select>

          {hasFilters && (
            <button type="button" className="nopt-clear-btn" onClick={resetAll}>
              <RotateCcw size={13} /> Xóa lọc
            </button>
          )}
        </div>
      </section>

      <p className="nopt-status" role="status">
        <span>
          <strong>{articles.length}</strong> tin chính thức · Tuyển sinh {newsYear} · Rà soát {dateLabel(newsReviewedAt)}
        </span>
        <span>Chỉ tổng hợp từ tên miền chính thức của Bộ GD&ĐT và các trường</span>
      </p>

      {visibleArticles.length > 0 ? (
        <>
          <div className="nopt-grid">
            {visibleArticles.map((article) => {
              const isMinistry = article.sourceId === 'MOET';
              const isSavedSchool = !isMinistry && savedSchoolIds.has(article.sourceId);
              const domain = extractDomain(article.url);

              return (
                <article
                  className={`nopt-card ${isSavedSchool ? 'saved-match' : ''}`}
                  key={article.id}
                >
                  <div className="nopt-card-head">
                    <div className="nopt-source-group">
                      {isMinistry ? (
                        <span className="nopt-source-badge moet">
                          <ShieldCheck size={12} /> Bộ GD&ĐT
                        </span>
                      ) : (
                        <span className="nopt-source-badge school" title={article.sourceName || article.sourceId}>
                          <Building2 size={12} />
                          <span className="nopt-source-code">{article.sourceId}</span>
                          {article.sourceName && (
                            <span className="nopt-source-name">· {article.sourceName}</span>
                          )}
                        </span>
                      )}
                      {isSavedSchool && (
                        <span className="nopt-saved-pill">
                          <Bookmark size={11} /> Trường NV
                        </span>
                      )}
                    </div>

                    <time className="nopt-date" dateTime={article.date}>
                      <CalendarDays size={12} />
                      {dateLabel(article.date)}
                    </time>
                  </div>

                  {article.draft && (
                    <span className="nopt-draft-pill">Dự thảo · Đang lấy ý kiến</span>
                  )}

                  <h2 className="nopt-card-title">
                    <a href={article.url} target="_blank" rel="noreferrer">
                      {article.title}
                    </a>
                  </h2>

                  {article.summary && (
                    <p className="nopt-card-summary">{article.summary}</p>
                  )}

                  <div className="nopt-card-foot">
                    <span className={`nopt-cat-pill ${article.category}`}>
                      {newsCategories[article.category] || 'Thông báo'}
                    </span>
                    <a
                      className="nopt-ext-link"
                      href={article.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Đọc bài gốc tại ${domain}: ${article.title}`}
                    >
                      <CheckCircle2 size={12} aria-hidden="true" />
                      {domain && <span className="nopt-domain">{domain}</span>}
                      <span>Đọc gốc</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {articles.length > visibleArticles.length && (
            <div className="nopt-more-wrap">
              <Button onClick={() => setPage((value) => value + 1)}>
                Xem thêm tin ({articles.length - visibleArticles.length})
              </Button>
            </div>
          )}
        </>
      ) : quickFilter === 'saved' && savedSchoolIds.size === 0 ? (
        <Empty
          title="Bạn chưa lưu nguyện vọng trường nào"
          action={
            <Link to="explore" className="button primary">
              Khám phá ngành & lưu nguyện vọng
            </Link>
          }
        >
          Khi bạn lưu nguyện vọng, tin chính thức từ các trường đó sẽ tự động hiển thị tại đây.
        </Empty>
      ) : quickFilter === 'saved' ? (
        <Empty
          title="Chưa có tin mới khớp các trường bạn đã lưu"
          action={<Button onClick={resetAll}>Xem tất cả tin</Button>}
        >
          Các trường trong danh sách nguyện vọng hiện chưa có thông báo mới khớp bộ lọc đang chọn.
        </Empty>
      ) : (
        <Empty
          title="Không tìm thấy bài viết phù hợp"
          action={<Button onClick={resetAll}>Xóa bộ lọc</Button>}
        >
          Thử từ khóa khác hoặc chọn lại nguồn tin và chủ đề.
        </Empty>
      )}
    </div>
  );
}
