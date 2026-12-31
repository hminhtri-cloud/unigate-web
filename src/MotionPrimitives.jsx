import React, { useEffect, useState } from 'react';
import { GripVertical } from 'lucide-react';

export function AnimatedNumber({ value, suffix = '' }) {
  const target = Number(value);
  const [display, setDisplay] = useState(Number.isFinite(target) ? target : 0);

  useEffect(() => {
    if (!Number.isFinite(target)) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(target);
      return;
    }
    const start = performance.now();
    const duration = 520;
    let rafId = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(target * eased));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    setDisplay(0);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  return <>{display.toLocaleString('vi-VN')}{suffix}</>;
}

export function DraggableKpiGrid({ storageKey, items, ariaLabel }) {
  const [order, setOrder] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      if (Array.isArray(saved) && saved.length === items.length && items.every((it) => saved.includes(it.id))) {
        return saved;
      }
    } catch {}
    return items.map((it) => it.id);
  });
  const [dragId, setDragId] = useState(null);
  const [overId, setOverId] = useState(null);

  const byId = new Map(items.map((it) => [it.id, it]));
  const orderedItems = order.map((id) => byId.get(id)).filter(Boolean);
  for (const it of items) if (!orderedItems.some((x) => x.id === it.id)) orderedItems.push(it);

  function handleDrop(targetId) {
    if (!dragId || dragId === targetId) {
      setDragId(null);
      setOverId(null);
      return;
    }
    const next = orderedItems.map((it) => it.id);
    const fromIdx = next.indexOf(dragId);
    const toIdx = next.indexOf(targetId);
    if (fromIdx >= 0 && toIdx >= 0) {
      [next[fromIdx], next[toIdx]] = [next[toIdx], next[fromIdx]];
      setOrder(next);
      try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch {}
    }
    setDragId(null);
    setOverId(null);
  }

  return (
    <section className="kpi-grid-4" aria-label={ariaLabel}>
      {orderedItems.map((item) => (
        <article
          key={item.id}
          className={`panel kpi-tile draggable-kpi ${item.warn ? 'kpi-tile-warn' : ''} ${dragId === item.id ? 'dragging' : ''} ${overId === item.id && dragId !== item.id ? 'drag-over' : ''}`}
          draggable
          title="Kéo thả để đổi vị trí thẻ chỉ số"
          onDragStart={() => setDragId(item.id)}
          onDragOver={(e) => { e.preventDefault(); if (overId !== item.id) setOverId(item.id); }}
          onDrop={() => handleDrop(item.id)}
          onDragEnd={() => { setDragId(null); setOverId(null); }}
        >
          <span className="kpi-drag-hint" aria-hidden="true"><GripVertical size={15} /></span>
          <span className="kpi-label">{item.label}</span>
          <strong className="kpi-value">
            {typeof item.value === 'number' ? <AnimatedNumber value={item.value} suffix={item.suffix || ''} /> : item.value}
          </strong>
          <small>{item.sub}</small>
        </article>
      ))}
    </section>
  );
}
