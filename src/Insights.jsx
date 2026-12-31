import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  ArrowRight,
  BarChart3,
  Database,
  ExternalLink,
  MapPin,
  Search,
  Sparkles,
} from 'lucide-react';
import { useApp } from './context';
import { normalize } from './api';
import { Link, PageTitle } from './components';
import { fieldInterestFit } from '../shared/domain.mjs';
import { computeCatalogCoverage, computeFieldBenchmarks } from '../shared/admission-tools.mjs';
import { SCHOOL_CLUSTERS, getSchoolCampuses, googleMapsUrl } from '../shared/school-locations.mjs';
import './tools-opt.css';

const MAP_PRESETS = {
  vietnam: { center: [16.05, 106.8], zoom: 6, label: 'Toàn quốc' },
  hanoi: { center: [21.028, 105.815], zoom: 12, label: 'Hà Nội' },
  central: { center: [16.054, 108.202], zoom: 8, label: 'Miền Trung' },
  hcm: { center: [10.805, 106.715], zoom: 12, label: 'TP.HCM' },
  vnu: { center: [10.874, 106.800], zoom: 14, label: 'Làng ĐH Thủ Đức' },
  south: { center: [10.32, 106.32], zoom: 8, label: 'Miền Nam' },
};

function schoolFaviconUrl(university) {
  try {
    if (!university?.website) return '';
    const host = new URL(university.website).hostname;
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`;
  } catch {
    return '';
  }
}

function FieldBenchmarkView() {
  const { catalog, results } = useApp();
  const [metric, setMetric] = useState('thpt');
  const [sortBy, setSortBy] = useState('thpt');
  const latestHolland = results?.[0] || null;

  const rows = useMemo(() => {
    const base = computeFieldBenchmarks(catalog.majors);
    return base.map((row) => ({
      ...row,
      fit: latestHolland?.scores ? fieldInterestFit(latestHolland.scores, row.fieldId) : null,
    }));
  }, [catalog.majors, latestHolland]);

  const topHollandIds = useMemo(() => {
    if (!latestHolland?.scores) return new Set();
    return new Set(
      [...rows]
        .filter((r) => r.fit != null)
        .sort((a, b) => b.fit - a.fit)
        .slice(0, 3)
        .map((r) => r.fieldId),
    );
  }, [rows, latestHolland]);

  const sorted = useMemo(() => {
    return [...rows].sort((a, b) => {
      if (sortBy === 'thpt') return (b.thptMedian ?? -1) - (a.thptMedian ?? -1);
      if (sortBy === 'tuition') return (b.tuitionMedian ?? -1) - (a.tuitionMedian ?? -1);
      if (sortBy === 'programs') return b.totalPrograms - a.totalPrograms;
      if (sortBy === 'holland') return (b.fit ?? -1) - (a.fit ?? -1);
      return 0;
    });
  }, [rows, sortBy]);

  const coverage = useMemo(
    () => computeCatalogCoverage(catalog.universities, catalog.majors),
    [catalog.universities, catalog.majors],
  );

  const scaleMin = metric === 'thpt' ? 12 : 0;
  const scaleMax = metric === 'thpt' ? 30 : Math.max(90, Math.ceil(Math.max(0, ...rows.map((r) => r.tuitionMax || 0)) / 10) * 10);
  const pos = (v) => Math.min(100, Math.max(0, ((v - scaleMin) / (scaleMax - scaleMin)) * 100));
  const ticks = metric === 'thpt'
    ? ['12đ', '18đ', '24đ', '30đ']
    : ['0 tr', `${Math.round(scaleMax / 3)} tr`, `${Math.round((scaleMax * 2) / 3)} tr`, `${scaleMax} tr`];

  function handleSort(nextSort) {
    setSortBy(nextSort);
    if (nextSort === 'thpt') setMetric('thpt');
    else if (nextSort === 'tuition') setMetric('tuition');
  }

  return (
    <>
      <section className="panel">
        <div className="to-insights-controls">
          <div>
            <h2 style={{ margin: 0 }}>
              Mặt bằng {metric === 'thpt' ? 'điểm chuẩn THPT (/30)' : 'học phí (triệu/năm)'} · {rows.length} nhóm ngành
            </h2>
            <span className="to-card-sub">
              Thanh hiển thị dải Thấp nhất – Trung vị – Cao nhất từ dữ liệu đã đối chiếu trong danh mục UniGate.
            </span>
          </div>
          <div className="metric-toggle" role="group" aria-label="Chọn chỉ số biểu đồ">
            <button type="button" className={metric === 'thpt' ? 'active' : ''} onClick={() => setMetric('thpt')}>
              Điểm chuẩn THPT
            </button>
            <button type="button" className={metric === 'tuition' ? 'active' : ''} onClick={() => setMetric('tuition')}>
              Học phí / năm
            </button>
          </div>
        </div>

        <div className="to-sort-row">
          <div className="to-sort-group" role="group" aria-label="Sắp xếp 23 lĩnh vực Bộ GD&ĐT">
            <span>Sắp xếp:</span>
            <button type="button" className={`to-pill ${sortBy === 'thpt' ? 'active' : ''}`} onClick={() => handleSort('thpt')}>
              Điểm chuẩn TB
            </button>
            <button type="button" className={`to-pill ${sortBy === 'tuition' ? 'active' : ''}`} onClick={() => handleSort('tuition')}>
              Học phí TB
            </button>
            <button type="button" className={`to-pill ${sortBy === 'programs' ? 'active' : ''}`} onClick={() => handleSort('programs')}>
              Số chương trình
            </button>
            {latestHolland && (
              <button type="button" className={`to-pill ${sortBy === 'holland' ? 'active' : ''}`} onClick={() => handleSort('holland')}>
                <Sparkles size={12} /> Hợp {latestHolland.code}
              </button>
            )}
          </div>
          {latestHolland && (
            <span className="to-card-sub" style={{ margin: 0 }}>
              Đang đánh dấu 3 nhóm ngành hợp nhất với mã <strong>{latestHolland.code}</strong> của bạn
            </span>
          )}
        </div>

        <div className="to-ruler" aria-hidden="true">
          <span>Nhóm ngành</span>
          <div className="to-ruler-ticks">
            {ticks.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>

        <div className="benchmark-chart" role="list" aria-label="Biểu đồ mặt bằng theo 23 lĩnh vực Bộ GD&ĐT">
          {sorted.map((row) => {
            const count = metric === 'thpt' ? row.thptCount : row.tuitionCount;
            const min = metric === 'thpt' ? row.thptMin : row.tuitionMin;
            const med = metric === 'thpt' ? row.thptMedian : row.tuitionMedian;
            const max = metric === 'thpt' ? row.thptMax : row.tuitionMax;
            const unit = metric === 'thpt' ? 'đ' : ' tr';
            const isTopHolland = topHollandIds.has(row.fieldId);

            return (
              <Link
                key={row.fieldId}
                to={`lookup?field=${row.fieldId}`}
                className={`to-bench-row ${isTopHolland ? 'is-holland-top' : ''}`}
                role="listitem"
              >
                <div className="benchmark-label">
                  <div className="to-bench-title-line">
                    <strong>{row.fieldId} · {row.name}</strong>
                    {isTopHolland && (
                      <span className="to-holland-tag">
                        <Sparkles size={10} /> Hợp {latestHolland.code} · {row.fit}%
                      </span>
                    )}
                  </div>
                  <span className="to-bench-sub">
                    {row.totalPrograms} chương trình · {count} có số liệu {metric === 'thpt' ? 'THPT' : 'học phí'}
                  </span>
                </div>

                <div className="benchmark-track-wrap">
                  {count > 0 ? (
                    <>
                      <div className="to-bench-track">
                        <span
                          className="to-bench-range"
                          style={{ left: `${pos(min)}%`, width: `${Math.max(2, pos(max) - pos(min))}%` }}
                        />
                        <span
                          className="to-bench-median"
                          style={{ left: `${pos(med)}%` }}
                          title={`Trung vị: ${med}${unit}`}
                        />
                      </div>
                      <div className="to-bench-vals">
                        <span>Thấp nhất {min}{unit}</span>
                        <strong>Trung vị {med}{unit}</strong>
                        <span>Cao nhất {max}{unit}</span>
                      </div>
                    </>
                  ) : (
                    <span className="muted">Chưa đủ dữ liệu đối chiếu</span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="panel to-coverage-panel" aria-label="Độ phủ dữ liệu danh mục UniGate">
        <div className="to-card-head">
          <div>
            <h2><Database size={17} /> Độ phủ dữ liệu tuyển sinh</h2>
            <span className="to-card-sub">
              Thống kê trực tiếp từ danh mục UniGate đang hoạt động — đối chiếu đề án & thông báo chính thức của trường.
            </span>
          </div>
          <Link to="sources" className="text-link" style={{ fontSize: 12.5 }}>
            Xem nguồn công bố →
          </Link>
        </div>

        <div className="to-coverage-kpis">
          <div className="to-coverage-kpi">
            <span>Cơ sở đào tạo</span>
            <strong>{coverage.totalUniversities}</strong>
            <small>{coverage.universityCount} Đại học · {coverage.collegeCount} Cao đẳng</small>
          </div>
          <div className="to-coverage-kpi">
            <span>Loại hình</span>
            <strong>{coverage.publicCount} / {coverage.privateCount}</strong>
            <small>{coverage.publicCount} công lập · {coverage.privateCount} tư thục</small>
          </div>
          <div className="to-coverage-kpi">
            <span>Ngành & chương trình</span>
            <strong>{coverage.totalMajors.toLocaleString('vi-VN')}</strong>
            <small>Phân bổ trên {rows.length} nhóm ngành</small>
          </div>
          <div className="to-coverage-kpi">
            <span>Nguồn đối chiếu</span>
            <strong>{coverage.metrics[0]?.percent ?? 0}%</strong>
            <small>{(coverage.metrics[0]?.count ?? 0).toLocaleString('vi-VN')} chương trình có nguồn</small>
          </div>
        </div>

        <div className="to-coverage-grid">
          {coverage.metrics.map((m) => (
            <div key={m.id} className="to-coverage-card">
              <div className="to-coverage-card-top">
                <span>{m.label}</span>
                <strong>{m.percent}%</strong>
              </div>
              <div className="to-coverage-bar" aria-hidden="true">
                <span style={{ width: `${m.percent}%` }} />
              </div>
              <small>
                {m.count.toLocaleString('vi-VN')} / {m.total.toLocaleString('vi-VN')} chương trình
              </small>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function SchoolMapView() {
  const { catalog } = useApp();
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);

  const [preset, setPreset] = useState('hcm');
  const [zoom, setZoom] = useState(MAP_PRESETS.hcm.zoom);
  const [typeFilter, setTypeFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState('');
  const [clusterFilter, setClusterFilter] = useState('');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState('HCMUT');
  const [selectedCampusIdx, setSelectedCampusIdx] = useState(0);

  const enriched = useMemo(
    () =>
      catalog.universities.map((u) => ({
        ...u,
        campuses: getSchoolCampuses(u),
        programCount: catalog.majors.filter((m) => m.universityId === u.id).length,
      })),
    [catalog],
  );

  const filtered = useMemo(
    () =>
      enriched.filter((u) => {
        if (typeFilter && u.institutionType !== typeFilter) return false;
        if (levelFilter && (u.educationLevel || 'university') !== levelFilter) return false;
        if (clusterFilter && !u.campuses.some((c) => c.cluster === clusterFilter)) return false;
        if (search) {
          const campusText = u.campuses.map((c) => `${c.name} ${c.area}`).join(' ');
          if (!normalize(`${u.name} ${u.id} ${u.province} ${campusText}`).includes(normalize(search))) return false;
        }
        return true;
      }),
    [enriched, typeFilter, levelFilter, clusterFilter, search],
  );

  const campusPins = useMemo(
    () =>
      filtered.flatMap((u) =>
        u.campuses
          .map((campus, campusIndex) => ({ school: u, campus, campusIndex }))
          .filter(({ campus }) => !clusterFilter || campus.cluster === clusterFilter),
      ),
    [filtered, clusterFilter],
  );

  const selected = filtered.find((u) => u.id === selectedId) || filtered[0] || null;
  const activeCampus = selected?.campuses[selectedCampusIdx] || selected?.campuses[0] || null;

  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return;
    const map = L.map(mapElRef.current, {
      center: MAP_PRESETS.hcm.center,
      zoom: MAP_PRESETS.hcm.zoom,
      zoomControl: true,
      scrollWheelZoom: true,
      zoomAnimation: false,
      fadeAnimation: false,
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);
    layerRef.current = L.layerGroup().addTo(map);
    map.on('zoomend', () => setZoom(map.getZoom()));
    mapRef.current = map;
    return () => {
      map.off('zoomend');
      map.stop();
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    layer.clearLayers();

    const zoomedIn = zoom >= 14;
    for (const { school, campus, campusIndex } of campusPins) {
      const isSelectedSchool = selected?.id === school.id;
      const isSelectedPin = isSelectedSchool && selectedCampusIdx === campusIndex;
      const pinKind =
        school.educationLevel === 'college' ? 'college' : school.institutionType === 'private' ? 'private' : 'public';
      const showLogo = zoomedIn || isSelectedSchool || campusPins.length <= 18;
      const logoUrl = showLogo ? schoolFaviconUrl(school) : '';
      const labelText = `${school.id}${school.campuses.length > 1 ? ` · CS${campusIndex + 1}` : ''}`;
      const html = showLogo
        ? `<div class="ug-leaflet-logo-pin kind-${pinKind} ${isSelectedPin ? 'active' : isSelectedSchool ? 'related' : ''}">${logoUrl ? `<img src="${logoUrl}" alt="" class="ug-logo-img" onerror="this.style.display='none'"/>` : ''}<span>${labelText}</span></div>`
        : `<div class="ug-leaflet-pin kind-${pinKind} dot-only"></div>`;
      const icon = L.divIcon({
        className: 'ug-leaflet-marker-wrap',
        html,
        iconSize: null,
      });
      const marker = L.marker([campus.lat, campus.lng], {
        icon,
        zIndexOffset: isSelectedPin ? 1000 : isSelectedSchool ? 600 : zoomedIn ? 200 : 0,
        title: `${school.id} · ${campus.name}`,
      });
      marker.bindTooltip(`<strong>${school.id}</strong> — ${campus.name}<br/>${campus.area}`, {
        direction: 'top',
        offset: [0, -10],
      });
      marker.on('click', () => {
        setSelectedId(school.id);
        setSelectedCampusIdx(campusIndex);
      });
      marker.addTo(layer);
    }
  }, [campusPins, selected?.id, selectedCampusIdx, zoom]);

  function jumpPreset(key) {
    setPreset(key);
    const p = MAP_PRESETS[key];
    if (mapRef.current && p) mapRef.current.setView(p.center, p.zoom, { animate: false });
  }

  function focusCampus(school, campusIndex = 0) {
    setSelectedId(school.id);
    setSelectedCampusIdx(campusIndex);
    const c = school.campuses[campusIndex] || school.campuses[0];
    if (mapRef.current && c) {
      mapRef.current.setView([c.lat, c.lng], 14, { animate: false });
    }
  }

  return (
    <div className="school-map-layout">
      <section className="panel school-map-stage">
        <div className="map-toolbar">
          <div className="metric-toggle" role="group" aria-label="Góc nhìn nhanh trên bản đồ">
            {Object.entries(MAP_PRESETS).map(([key, item]) => (
              <button key={key} type="button" className={preset === key ? 'active' : ''} onClick={() => jumpPreset(key)}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="map-filters">
            <select aria-label="Lọc loại hình trường trên bản đồ" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
              <option value="">Công lập & Tư thục</option>
              <option value="public">Trường công</option>
              <option value="private">Trường tư</option>
            </select>
            <select aria-label="Lọc bậc đào tạo trên bản đồ" value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)}>
              <option value="">Đại học & Cao đẳng</option>
              <option value="university">Đại học / Học viện</option>
              <option value="college">Cao đẳng</option>
            </select>
            <select
              aria-label="Lọc cụm khu vực"
              value={clusterFilter}
              onChange={(e) => {
                const next = e.target.value;
                setClusterFilter(next);
                const cl = SCHOOL_CLUSTERS[next];
                if (cl && mapRef.current) mapRef.current.setView([cl.lat, cl.lng], 13, { animate: true });
              }}
            >
              <option value="">Tất cả khu vực</option>
              {Object.entries(SCHOOL_CLUSTERS).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div
          className="leaflet-map-container"
          ref={mapElRef}
          role="region"
          aria-label="Bản đồ OpenStreetMap vị trí các trường đại học và cao đẳng"
        />

        <div className="map-legend">
          <span><i className="dot public" /> Đại học công lập</span>
          <span><i className="dot private" /> Đại học tư thục</span>
          <span><i className="dot college" /> Cao đẳng</span>
          <small>
            {filtered.length} trường · {campusPins.length} điểm cơ sở · Phóng to (zoom ≥14) để hiện logo & tên trường.
          </small>
        </div>
      </section>

      <aside className="school-map-sidebar">
        {selected && (
          <div className="panel map-selected-card">
            <span className={`school-badge school-${selected.id}`}>{selected.id}</span>
            <h3>{selected.name}</h3>
            <p className="muted">
              <MapPin size={14} /> {activeCampus?.area} · {selected.institutionType === 'private' ? 'Tư thục' : 'Công lập'} ·{' '}
              {selected.educationLevel === 'college' ? 'Cao đẳng' : 'Đại học'}
            </p>
            {selected.campuses.length > 1 && (
              <div className="map-campus-list">
                <small>Chọn cơ sở để phóng to ({selected.campuses.length} cơ sở):</small>
                {selected.campuses.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    className={selectedCampusIdx === idx ? 'active' : ''}
                    onClick={() => focusCampus(selected, idx)}
                  >
                    <strong>{c.name}</strong>
                    <span>{c.area}</span>
                  </button>
                ))}
              </div>
            )}
            <p className="caption">{selected.programCount} ngành / chương trình trong danh mục UniGate.</p>
            <div className="button-row">
              <Link to={`school?id=${encodeURIComponent(selected.id)}`} className="button primary">
                Mở trang trường <ArrowRight size={15} />
              </Link>
              <a className="button" href={googleMapsUrl(selected, activeCampus)} target="_blank" rel="noreferrer">
                Google Maps <ExternalLink size={13} />
              </a>
            </div>
          </div>
        )}

        <div className="panel map-school-list-panel">
          <div className="search-input">
            <Search size={17} />
            <input
              aria-label="Tìm trường trên bản đồ"
              placeholder="Tìm trường (VD: Bách khoa, Y Dược Cần Thơ)…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="map-school-list">
            {filtered.map((u) => (
              <button key={u.id} type="button" className={selected?.id === u.id ? 'active' : ''} onClick={() => focusCampus(u, 0)}>
                <strong>
                  {u.id}
                  {u.campuses.length > 1 ? ` · ${u.campuses.length} cơ sở` : ''}
                </strong>
                <span>{u.name.replace(/^Trường /, '')}</span>
                <small>{u.campuses.map((c) => c.area).join(' · ')}</small>
              </button>
            ))}
            {!filtered.length && <p className="muted">Không có trường khớp bộ lọc.</p>}
          </div>
        </div>
      </aside>
    </div>
  );
}

export default function Insights({ params = new URLSearchParams() }) {
  const initial = params.get('tab');
  const [tab, setTab] = useState(initial === 'map' ? 'map' : 'benchmarks');

  return (
    <>
      <PageTitle title="Bản đồ & Thống kê" />
      <div className="subpage-tabs" role="tablist" aria-label="Chọn góc nhìn">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'benchmarks'}
          className={tab === 'benchmarks' ? 'active' : ''}
          onClick={() => setTab('benchmarks')}
        >
          <BarChart3 size={15} /> Mặt bằng 23 lĩnh vực Bộ GD&ĐT
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'map'}
          className={tab === 'map' ? 'active' : ''}
          onClick={() => setTab('map')}
        >
          <MapPin size={15} /> Bản đồ trường
        </button>
      </div>
      {tab === 'benchmarks' ? <FieldBenchmarkView /> : <SchoolMapView />}
    </>
  );
}
