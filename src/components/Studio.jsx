import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import PhoneStand from './PhoneStand.jsx';
import { COLORS, CUSTOM, MATERIALS, customPrice, formatINR, formatMinutes } from '../data/holders.js';
import { useStore } from '../store/StoreContext.jsx';

const SCENES = [
  { from: 15, to: 30, label: 'Reading & recipes', note: 'Low angle for hands-on reading and cooking.' },
  { from: 31, to: 45, label: 'Video calls', note: 'Eye-level framing for calls and meetings.' },
  { from: 46, to: 60, label: 'Gaming & streaming', note: 'Mid-tilt for controls and chat overlays.' },
  { from: 61, to: 75, label: 'Movies & hands-free', note: 'Near-upright for watching on a table.' },
];

const MATERIAL_KEYS = ['PLA+', 'PETG', 'CF-PLA'];
const HEX = /^#[0-9a-f]{6}$/i;

function Bar({ label, value, color }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
        <span className="text-bone/60">{label}</span>
        <span className="tabular-nums text-bone">{value}%</span>
      </div>
      <div className="h-1.5 overflow-hidden bg-white/10">
        <motion.div className="h-full" style={{ background: color }} animate={{ width: `${value}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
      </div>
    </div>
  );
}

function Toggle({ on, onChange, label, price }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={`flex w-full items-center justify-between gap-4 border px-4 py-3.5 text-left transition ${
        on ? 'border-ember bg-ember/10' : 'border-white/12 hover:border-white/30'
      }`}
    >
      <span>
        <span className="block font-display text-[15px]">{label}</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">{formatINR(price)}</span>
      </span>
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition ${on ? 'bg-ember' : 'bg-white/15'}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-carbon transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
      </span>
    </button>
  );
}

export default function Studio({ onRequestDemo }) {
  const { addLine } = useStore();
  const [hex, setHex] = useState('#FF5722');
  const [hexDraft, setHexDraft] = useState('#FF5722');
  const [material, setMaterial] = useState('PLA+');
  const [angle, setAngle] = useState(45);
  const [width, setWidth] = useState(78);
  const [display, setDisplay] = useState(false);
  const [speaker, setSpeaker] = useState(false);
  const [engraving, setEngraving] = useState('');

  const mat = MATERIALS[material];
  const scene = SCENES.find((s) => angle >= s.from && angle <= s.to);
  const preset = COLORS.find((c) => c.hex.toLowerCase() === hex.toLowerCase());
  const colorName = preset ? preset.name : `Custom ${hex.toUpperCase()}`;

  const price = useMemo(
    () => customPrice({ material, widthMm: width, display, speaker, engraving }),
    [material, width, display, speaker, engraving]
  );
  const minutes = Math.round((150 + (display ? 35 : 0) + (speaker ? 60 : 0) + (engraving.trim() ? 8 : 0)) * mat.weightMult);
  const grams = Math.round((34 + (display ? 9 : 0) + (speaker ? 16 : 0)) * mat.weightMult * 10) / 10;

  const setColorFromDraft = (value) => {
    setHexDraft(value);
    if (HEX.test(value)) setHex(value.length === 7 ? value : hex);
  };

  const summary = `${material} · ${width}mm${display ? ' · rear display' : ''}${speaker ? ' · speaker' : ''}${engraving.trim() ? ` · “${engraving.trim()}”` : ''}`;

  const addToBag = () => {
    const config = { hex, material, angle, width, display, speaker, engraving: engraving.trim() };
    addLine(
      {
        key: `custom:${JSON.stringify(config)}`,
        productId: null,
        name: `Custom holder · ${colorName}`,
        unitPrice: price,
        summary,
        image: null,
      },
      null
    );
  };

  return (
    <section id="studio" className="relative scroll-mt-20 border-y border-white/10 bg-panel/40 py-28" style={{ '--accent': hex }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-laser">02 — Studio · Made to order</p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
              Any colour. Any width. <span style={{ color: hex }} className="transition-colors duration-500">Your holder.</span>
            </h2>
            <p className="mt-5 text-bone/60">
              Mix any filament colour, set the phone width, add a rear display or speaker ring and engrave a short name.
              The price updates as you go. Custom holders are printed to order in {CUSTOM.leadTime}.
            </p>
          </div>
          <div className="border border-white/12 bg-carbon px-5 py-4 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
            Design code <div className="mt-1 text-[12px] text-bone normal-case tracking-normal">LG-{hex.slice(1).toUpperCase()}-{material}-{width}</div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          {/* Controls */}
          <div className="space-y-9 border border-white/10 bg-carbon/60 p-6 sm:p-8">
            <fieldset>
              <legend className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Filament · {colorName}</legend>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                {COLORS.map((c) => {
                  const active = c.hex.toLowerCase() === hex.toLowerCase();
                  return (
                    <button
                      key={c.id}
                      onClick={() => {
                        setHex(c.hex);
                        setHexDraft(c.hex);
                      }}
                      aria-pressed={active}
                      aria-label={c.name}
                      title={c.name}
                      className="group flex flex-col items-center gap-2"
                    >
                      <span
                        className={`h-11 w-11 rounded-full border border-white/20 transition duration-300 ${active ? 'scale-110 ring-2 ring-offset-2 ring-offset-carbon' : 'group-hover:scale-105'}`}
                        style={{ background: c.hex, boxShadow: active ? `0 0 26px ${c.glow}` : 'none', '--tw-ring-color': c.hex }}
                      />
                      <span className={`font-mono text-[9px] uppercase leading-tight tracking-wider ${active ? 'text-bone' : 'text-mute'}`}>
                        {c.name.replace('Translucent ', '').replace('Matte ', '')}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-5 flex items-center gap-3">
                <label className="flex items-center gap-3 border border-white/15 px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-bone/80">
                  Any colour
                  <input
                    type="color"
                    value={HEX.test(hex) ? hex : '#ff5722'}
                    onChange={(e) => {
                      setHex(e.target.value);
                      setHexDraft(e.target.value);
                    }}
                    className="h-7 w-10 cursor-pointer border-0 bg-transparent p-0"
                    aria-label="Pick any filament colour"
                  />
                </label>
                <input
                  value={hexDraft}
                  onChange={(e) => setColorFromDraft(e.target.value)}
                  aria-label="Hex colour code"
                  maxLength={7}
                  className="h-10 w-32 border border-white/15 bg-carbon px-3 font-mono text-[12px] uppercase text-bone outline-none focus:border-laser"
                />
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Material</legend>
              <div className="grid grid-cols-3 gap-2 border border-white/10 p-1">
                {MATERIAL_KEYS.map((m) => {
                  const active = m === material;
                  return (
                    <button
                      key={m}
                      onClick={() => setMaterial(m)}
                      aria-pressed={active}
                      className={`h-10 font-mono text-[12px] transition ${active ? 'bg-bone text-carbon' : 'text-bone/60 hover:text-bone'}`}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-sm text-bone/55">{mat.blurb}</p>
              <div className="mt-5 space-y-4">
                <Bar label="Durability" value={mat.durability} color={hex} />
                <Bar label="Heat resistance" value={mat.heat} color={hex} />
                <Bar label="Stiffness" value={mat.stiffness} color={hex} />
              </div>
            </fieldset>

            <fieldset>
              <div className="mb-4 flex items-end justify-between">
                <legend className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Viewing angle</legend>
                <span className="font-display text-4xl font-semibold tabular-nums" style={{ color: hex }}>{angle}°</span>
              </div>
              <input
                type="range"
                min={15}
                max={75}
                step={1}
                value={angle}
                onChange={(e) => setAngle(Number(e.target.value))}
                aria-label="Viewing angle in degrees"
                className="studio-range w-full"
                style={{ '--fill': `${((angle - 15) / 60) * 100}%`, '--thumb': hex }}
              />
              <div className="mt-2 flex justify-between font-mono text-[10px] text-mute">
                <span>15°</span><span>45°</span><span>75°</span>
              </div>
              <div className="mt-4 border border-white/10 bg-carbon/50 p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Scenario</div>
                <div className="mt-1 font-display text-lg">{scene?.label}</div>
                <div className="text-sm text-bone/55">{scene?.note}</div>
              </div>
            </fieldset>

            <fieldset>
              <div className="mb-4 flex items-end justify-between">
                <legend className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Phone width</legend>
                <span className="font-display text-3xl tabular-nums">{width} mm</span>
              </div>
              <input
                type="range"
                min={CUSTOM.widthMin}
                max={CUSTOM.widthMax}
                step={1}
                value={width}
                onChange={(e) => setWidth(Number(e.target.value))}
                aria-label="Phone width in millimetres"
                className="studio-range w-full"
                style={{ '--fill': `${((width - CUSTOM.widthMin) / (CUSTOM.widthMax - CUSTOM.widthMin)) * 100}%`, '--thumb': hex }}
              />
              <div className="mt-2 flex justify-between font-mono text-[10px] text-mute">
                <span>{CUSTOM.widthMin} mm</span>
                <span>Included up to {CUSTOM.widthIncluded} mm</span>
                <span>{CUSTOM.widthMax} mm</span>
              </div>
            </fieldset>

            <fieldset className="space-y-3">
              <legend className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Add-ons</legend>
              <Toggle on={display} onChange={setDisplay} label="Rear display bay" price={CUSTOM.addons.display} />
              <Toggle on={speaker} onChange={setSpeaker} label="Smart-speaker ring" price={CUSTOM.addons.speaker} />
              <label className="block pt-2">
                <span className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                  Engraving · up to 14 characters <span>{formatINR(CUSTOM.engraving)}</span>
                </span>
                <input
                  value={engraving}
                  onChange={(e) => setEngraving(e.target.value.slice(0, 14))}
                  placeholder="Your name or tag"
                  className="h-12 w-full border border-white/15 bg-carbon px-4 font-mono text-[13px] uppercase text-bone outline-none placeholder:normal-case placeholder:text-mute focus:border-laser"
                />
              </label>
            </fieldset>
          </div>

          {/* Preview */}
          <div className="relative flex min-h-[560px] flex-col overflow-hidden border border-white/10 bg-carbon lg:sticky lg:top-24 lg:self-start">
            <div className="absolute inset-0 bg-build-plate bg-[length:40px_40px] opacity-50" />
            <div className="absolute inset-x-0 bottom-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${hex}, transparent)` }} />

            <div className="relative flex items-center justify-between p-5 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
              <span>Fig. 02 · Side profile</span>
              <span className="text-laser">Live preview</span>
            </div>

            <div className="relative flex-1">
              <PhoneStand
                angle={angle}
                color={hex}
                glow={hex}
                display={display}
                speaker={speaker}
                engraving={engraving}
                className="absolute inset-x-6 top-0 bottom-10"
              />
            </div>

            <div className="relative grid grid-cols-2 gap-px border-t border-white/10 bg-white/10 font-mono text-[11px] sm:grid-cols-4">
              <Readout label="Material" value={material} />
              <Readout label="Print" value={formatMinutes(minutes)} />
              <Readout label="Filament" value={`${grams} g`} />
              <Readout label="Scenario" value={scene?.label ?? '—'} />
            </div>

            <div className="relative space-y-3 p-5">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Total</span>
                <span className="font-display text-3xl tabular-nums">{formatINR(price)}</span>
              </div>
              <button
                onClick={addToBag}
                className="h-14 w-full rounded-full font-display text-[15px] font-semibold text-carbon transition hover:brightness-110"
                style={{ background: hex, boxShadow: `0 0 40px -10px ${hex}` }}
              >
                Add custom design to bag
              </button>
              <button
                onClick={() => onRequestDemo({ colorId: COLORS.find((c) => c.hex === hex)?.id, material, angle })}
                className="h-12 w-full rounded-full border border-white/25 font-display text-[14px] text-bone transition hover:border-ember hover:text-ember"
              >
                Request Demo Sample
              </button>
              <p className="font-mono text-[10px] text-mute">Made to order · {CUSTOM.leadTime} · Add as many designs as you like.</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .studio-range { -webkit-appearance: none; appearance: none; height: 4px; background: linear-gradient(90deg, var(--thumb) var(--fill), rgba(255,255,255,.12) var(--fill)); outline: none; }
        .studio-range::-webkit-slider-thumb { -webkit-appearance: none; width: 20px; height: 20px; border-radius: 9999px; background: var(--thumb); border: 3px solid #0B0C10; box-shadow: 0 0 0 1px var(--thumb); cursor: pointer; }
        .studio-range::-moz-range-thumb { width: 20px; height: 20px; border-radius: 9999px; background: var(--thumb); border: 3px solid #0B0C10; cursor: pointer; }
      `}</style>
    </section>
  );
}

function Readout({ label, value }) {
  return (
    <div className="bg-carbon px-4 py-4">
      <div className="text-[9px] uppercase tracking-[0.2em] text-mute">{label}</div>
      <div className="mt-1 truncate text-bone">{value}</div>
    </div>
  );
}
