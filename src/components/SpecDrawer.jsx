import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { catalogLine, formatINR, formatMinutes, MATERIALS, stockStatus } from '../data/holders.js';
import FallbackArt from './FallbackArt.jsx';
import { useStore } from '../store/StoreContext.jsx';

function Spec({ label, value, sub }) {
  return (
    <div className="border border-white/10 bg-white/[0.02] p-4">
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">{label}</div>
      <div className="mt-2 font-display text-2xl font-semibold text-bone">{value}</div>
      {sub && <div className="mt-1 font-mono text-[11px] text-bone/50">{sub}</div>}
    </div>
  );
}

export default function SpecDrawer({ holder, onClose, onRequestDemo }) {
  const [imgFailed, setImgFailed] = useState(false);
  const { addLine, isWished, toggleWish } = useStore();

  useEffect(() => setImgFailed(false), [holder?.id]);

  useEffect(() => {
    if (!holder) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [holder, onClose]);

  return (
    <AnimatePresence>
      {holder && (
        <motion.div key="drawer-root" className="fixed inset-0 z-[60]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-carbon/70 backdrop-blur-sm" onClick={onClose} />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`${holder.name} specifications`}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 32 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-white/10 bg-panel shadow-2xl"
          >
            <div className="relative h-56 shrink-0 overflow-hidden">
              {!imgFailed ? (
                <img src={holder.image} alt="" onError={() => setImgFailed(true)} className="h-full w-full object-cover" />
              ) : (
                <FallbackArt label={holder.name} accent={holder.accent} />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-panel to-transparent" />
              <button
                onClick={onClose}
                className="absolute right-4 top-4 rounded-full border border-white/20 bg-carbon/70 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest hover:border-laser hover:text-laser"
              >
                Close · Esc
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-8 p-6 sm:p-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-laser">
                  {holder.index} — {holder.category}
                </p>
                <h3 className="mt-3 font-display text-3xl font-semibold leading-tight">{holder.name}</h3>
                <p className="mt-3 text-bone/65">{holder.description}</p>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-4 border-y border-white/10 py-5">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Price</div>
                  <div className="mt-1 font-display text-3xl tabular-nums">{formatINR(holder.price)}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Availability</div>
                  <div className={`mt-1 font-mono text-[12px] uppercase tracking-[0.12em] ${stockStatus(holder).tone === 'out' ? 'text-ember' : 'text-laser'}`}>
                    {stockStatus(holder).label}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Spec label="Print Time" value={formatMinutes(holder.printMin)} sub="0.16 mm · 0.4 mm nozzle" />
                <Spec label="Filament Weight" value={`${holder.filamentG} g`} sub="Per holder" />
                <Spec label="Infill" value={`${holder.infill}%`} sub="Gyroid, adaptive" />
                <Spec label="Material" value={holder.defaultMaterial} sub={holder.materials.join(' / ')} />
              </div>

              <div>
                <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Recommended material</div>
                <div className="space-y-3">
                  {holder.materials.map((m) => (
                    <div key={m} className="flex items-start gap-3 border border-white/10 p-3">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-ember" />
                      <div>
                        <div className="font-mono text-[12px] text-bone">{m}</div>
                        <div className="text-[13px] text-bone/55">{MATERIALS[m].blurb}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Use-case scenarios</div>
                <ul className="flex flex-wrap gap-2">
                  {holder.useCases.map((u) => (
                    <li key={u} className="rounded-full border border-laser/30 bg-laser/5 px-3 py-1.5 font-mono text-[11px] text-laser">
                      {u}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto grid gap-3 pt-4 sm:grid-cols-2">
                <button
                  onClick={() => addLine(catalogLine(holder), holder.stock)}
                  disabled={holder.stock <= 0}
                  className="h-14 rounded-full bg-bone font-display text-[15px] font-semibold text-carbon transition hover:bg-ember disabled:bg-white/10 disabled:text-mute"
                >
                  {holder.stock > 0 ? 'Add to bag' : 'Sold out'}
                </button>
                <button
                  onClick={() => toggleWish(holder.id)}
                  className="h-14 rounded-full border border-white/25 font-display text-[15px] font-semibold text-bone transition hover:border-ember hover:text-ember"
                >
                  {isWished(holder.id) ? '♥ Saved to wishlist' : '♡ Save to wishlist'}
                </button>
                <a
                  href="#studio"
                  onClick={onClose}
                  className="h-14 content-center rounded-full border border-laser/50 text-center font-display text-[15px] font-semibold leading-[56px] text-laser transition hover:bg-laser/10"
                >
                  Configure Design
                </a>
                <button
                  onClick={() => onRequestDemo(holder.id)}
                  className="h-14 rounded-full border border-ember/60 font-display text-[15px] font-semibold text-ember transition hover:bg-ember hover:text-carbon"
                >
                  Request Demo Sample
                </button>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
