import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { CATEGORIES, HOLDERS } from '../data/holders.js';
import HolderCard from './HolderCard.jsx';
import SpecDrawer from './SpecDrawer.jsx';

const SORTS = {
  featured: { label: 'Featured', fn: (a, b) => Number(a.index) - Number(b.index) },
  low: { label: 'Price ↑', fn: (a, b) => a.price - b.price },
  high: { label: 'Price ↓', fn: (a, b) => b.price - a.price },
};

export default function Collection({ onRequestDemo }) {
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('featured');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selected, setSelected] = useState(null);

  const counts = useMemo(() => {
    const out = {};
    CATEGORIES.forEach((c) => {
      out[c] = c === 'All' ? HOLDERS.length : HOLDERS.filter((h) => h.category === c).length;
    });
    return out;
  }, []);

  const visible = useMemo(() => {
    return HOLDERS.filter((h) => (filter === 'All' || h.category === filter) && (!inStockOnly || h.stock > 0)).sort(SORTS[sort].fn);
  }, [filter, sort, inStockOnly]);

  return (
    <section id="collection" className="relative scroll-mt-20 py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-laser">01 — The Collection</p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
              Eight holders. <span className="text-mute">Each one prints as a single part.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-bone/75">
              <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} className="h-4 w-4 accent-ember" />
              In stock only
            </label>
            <label className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-bone/75">
              Sort
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="h-10 rounded-full border border-white/20 bg-carbon px-4 font-mono text-[11px] uppercase text-bone outline-none focus:border-laser"
              >
                {Object.entries(SORTS).map(([k, s]) => (
                  <option key={k} value={k}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <LayoutGroup>
          <div role="tablist" aria-label="Filter holders" className="noscroll -mx-4 mt-10 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {CATEGORIES.map((c) => {
              const active = c === filter;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(c)}
                  className={`relative h-10 shrink-0 rounded-full px-4 font-mono text-[11px] uppercase tracking-[0.16em] transition ${
                    active ? 'text-carbon' : 'text-bone/60 hover:text-bone'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-laser"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative">
                    {c} <span className="opacity-60">{counts[c]}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <motion.div layout className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((h, i) => (
              <motion.div
                key={h.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <HolderCard holder={h} seed={i} onOpen={() => setSelected(h)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="mt-12 font-mono text-[12px] uppercase tracking-[0.16em] text-mute">
            Nothing matches this filter. Try another category or turn off “In stock only”.
          </p>
        )}

        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
          Showing {visible.length} of {HOLDERS.length} designs · Tap a holder for full print specs
        </p>
      </div>

      <SpecDrawer
        holder={selected}
        onClose={() => setSelected(null)}
        onRequestDemo={(holderId) => {
          setSelected(null);
          onRequestDemo({ holderId });
        }}
      />
    </section>
  );
}
