import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { COLORS, HOLDERS, MATERIALS, PHONE_SIZES, formatMinutes } from '../data/holders.js';

const MATERIAL_KEYS = ['PLA+', 'PETG', 'CF-PLA'];

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-mute">{label}</span>
      {children}
    </label>
  );
}

const selectClass =
  'w-full appearance-none rounded-xl border border-white/10 bg-carbon px-4 py-3 font-mono text-[13px] text-bone outline-none transition focus:border-laser focus:shadow-[0_0_0_3px_rgba(0,229,255,.15)]';

// Deterministic-looking ticket numbers without any backend.
function makeTicket() {
  const n = Math.floor(1 + Math.random() * 998);
  return `#LG-2026-${String(n).padStart(3, '0')}`;
}

export default function DemoModal({ preset, onClose }) {
  const open = preset !== null && preset !== undefined;

  const [holderId, setHolderId] = useState(HOLDERS[0].id);
  const [colorId, setColorId] = useState('signal');
  const [material, setMaterial] = useState('PLA+');
  const [sizeId, setSizeId] = useState('standard');
  const [ticket, setTicket] = useState(null);
  const [copied, setCopied] = useState(false);

  // Apply preset whenever the modal opens (from a card, the studio or the nav)
  useEffect(() => {
    if (!open) return;
    const h = HOLDERS.find((x) => x.id === preset.holderId);
    if (h) {
      setHolderId(h.id);
      setMaterial(h.defaultMaterial);
    }
    if (preset.colorId) setColorId(preset.colorId);
    if (preset.material) setMaterial(preset.material);
    setTicket(null);
    setCopied(false);
  }, [open, preset]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const holder = HOLDERS.find((h) => h.id === holderId);
  const color = COLORS.find((c) => c.id === colorId);
  const size = PHONE_SIZES.find((s) => s.id === sizeId);
  const mat = MATERIALS[material];

  const estimate = useMemo(() => {
    const minutes = holder.printMin * size.mult * mat.weightMult;
    const grams = holder.filamentG * size.mult * mat.weightMult;
    return { minutes: Math.round(minutes), grams: Math.round(grams * 10) / 10 };
  }, [holder, size, mat]);

  const generate = () => setTicket({ id: makeTicket(), at: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) });

  const copyTicket = async () => {
    try {
      await navigator.clipboard.writeText(ticket.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-carbon/80 backdrop-blur-md" onClick={onClose} />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-title"
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="glass relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-panel/95 sm:rounded-3xl md:grid-cols-[1fr_1fr]"
          >
            {/* Left: configuration */}
            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-laser">Request a Demo Print</p>
                <h2 id="demo-title" className="mt-3 font-display text-3xl font-semibold">
                  Build your ticket
                </h2>
                <p className="mt-2 text-sm text-bone/55">Pick a model, finish and phone size. We print a sample and assign a ticket ID.</p>
              </div>

              <Field label="Favorite model">
                <select className={selectClass} value={holderId} onChange={(e) => { setHolderId(e.target.value); setTicket(null); }}>
                  {HOLDERS.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.index} · {h.name}
                    </option>
                  ))}
                </select>
              </Field>

              <div>
                <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Filament color</span>
                <div className="flex flex-wrap gap-2.5">
                  {COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setColorId(c.id)}
                      aria-label={c.name}
                      aria-pressed={c.id === colorId}
                      className={`h-9 w-9 rounded-full border border-white/20 transition ${c.id === colorId ? 'scale-110 ring-2 ring-laser ring-offset-2 ring-offset-panel' : 'hover:scale-105'}`}
                      style={{ background: c.hex }}
                    />
                  ))}
                </div>
                <div className="mt-2 font-mono text-[11px] text-bone/60">{color.name}</div>
              </div>

              <Field label="Material">
                <div className="grid grid-cols-3 gap-2">
                  {MATERIAL_KEYS.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMaterial(m)}
                      aria-pressed={m === material}
                      className={`rounded-xl border py-2.5 font-mono text-[12px] transition ${
                        m === material ? 'border-ember bg-ember text-carbon' : 'border-white/10 text-bone/70 hover:border-white/30'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </Field>

              <Field label="Phone size">
                <select className={selectClass} value={sizeId} onChange={(e) => { setSizeId(e.target.value); setTicket(null); }}>
                  {PHONE_SIZES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            {/* Right: ticket */}
            <div className="relative flex flex-col border-t border-white/10 p-6 sm:p-8 md:border-l md:border-t-0">
              <div className="absolute inset-0 bg-build-plate bg-[length:32px_32px] opacity-30" />
              <div className="relative flex flex-1 flex-col">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Estimate</span>
                  <button onClick={onClose} className="font-mono text-[11px] uppercase tracking-widest text-bone/60 hover:text-ember">
                    Close · Esc
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-carbon/60 p-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">Print time</div>
                    <div className="mt-2 font-display text-2xl tabular-nums">{formatMinutes(estimate.minutes)}</div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-carbon/60 p-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">Filament</div>
                    <div className="mt-2 font-display text-2xl tabular-nums">{estimate.grams} g</div>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-white/10 bg-carbon/60 p-4 font-mono text-[11px] text-bone/60">
                  <div className="flex justify-between"><span>Holder</span><span className="text-bone">{holder.short}</span></div>
                  <div className="mt-2 flex justify-between"><span>Finish</span><span className="text-bone">{color.name}</span></div>
                  <div className="mt-2 flex justify-between"><span>Material</span><span className="text-bone">{material}</span></div>
                  <div className="mt-2 flex justify-between"><span>Infill</span><span className="text-bone">{holder.infill}%</span></div>
                </div>

                <div className="mt-auto pt-8">
                  <AnimatePresence mode="wait">
                    {ticket ? (
                      <motion.div
                        key="ticket"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="rounded-2xl border border-laser/40 bg-laser/[0.05] p-5 shadow-[0_0_40px_-10px_rgba(0,229,255,.4)]"
                      >
                        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-laser">Custom Print Ticket ID</div>
                        <div className="mt-2 font-display text-4xl font-semibold tracking-wider">{ticket.id}</div>
                        <div className="mt-2 font-mono text-[11px] text-bone/55">Issued {ticket.at} · Queue position pending</div>
                        <div className="mt-4 flex gap-2">
                          <button onClick={copyTicket} className="flex-1 rounded-full border border-laser/50 py-2.5 font-mono text-[11px] uppercase tracking-widest text-laser hover:bg-laser/10">
                            {copied ? 'Copied' : 'Copy ID'}
                          </button>
                          <button onClick={generate} className="flex-1 rounded-full border border-white/15 py-2.5 font-mono text-[11px] uppercase tracking-widest text-bone/70 hover:border-white/40">
                            Regenerate
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.button
                        key="gen"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={generate}
                        className="w-full rounded-full bg-ember py-4 font-display text-[15px] font-semibold text-carbon transition hover:shadow-[0_0_40px_-6px_rgba(255,87,34,.8)]"
                      >
                        Generate Ticket ID
                      </motion.button>
                    )}
                  </AnimatePresence>
                  <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
                    Demo sample only · Showcase build
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
