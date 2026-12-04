import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import PhoneStand from './PhoneStand.jsx';

const LINES = [
  ['Engineered', 'in', 'Layers.'],
  ['Built', 'for', 'Every', 'Angle.'],
];

const SPECS = [
  { k: 'Layer height', v: '0.16 mm' },
  { k: 'Materials', v: 'PLA+ / PETG / CF-PLA' },
  { k: 'Assembly', v: 'Print-in-place' },
  { k: 'Screws', v: '0' },
];

const wordVariants = {
  hidden: { y: '105%' },
  show: (i) => ({
    y: '0%',
    transition: { delay: 0.2 + i * 0.08, duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  }),
};

// Angle readout sits on the drawing: a dimension arc from the desk to the phone.
function AngleArc({ angle }) {
  const r = 92;
  const hx = 200;
  const hy = 402;
  const rad = (angle * Math.PI) / 180;
  const ex = hx - r * Math.cos(rad);
  const ey = hy - r * Math.sin(rad);
  const label = { x: hx - (r + 22) * Math.cos(rad / 2), y: hy - (r + 22) * Math.sin(rad / 2) };
  return (
    <svg viewBox="0 0 400 500" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
      {/* desk line */}
      <line x1="30" x2="370" y1={hy} y2={hy} stroke="currentColor" strokeOpacity="0.25" strokeDasharray="2 4" />
      <text x="34" y={hy + 16} className="fill-current font-mono" fontSize="9" opacity="0.5">
        DESK SURFACE
      </text>
      {/* angle arc */}
      <path d={`M ${hx - r} ${hy} A ${r} ${r} 0 0 1 ${ex} ${ey}`} fill="none" stroke="#FF5722" strokeWidth="1.2" />
      <line x1={hx} y1={hy} x2={ex} y2={ey} stroke="#FF5722" strokeOpacity="0.35" strokeDasharray="3 3" />
      <text x={label.x} y={label.y} textAnchor="middle" fill="#FF5722" fontFamily="JetBrains Mono, monospace" fontSize="13">
        {angle}°
      </text>
      {/* height dimension */}
      <line x1="48" x2="48" y1="92" y2={hy} stroke="currentColor" strokeOpacity="0.25" />
      <line x1="42" x2="54" y1="92" y2="92" stroke="currentColor" strokeOpacity="0.4" />
      <line x1="42" x2="54" y1={hy} y2={hy} stroke="currentColor" strokeOpacity="0.4" />
      <text x="56" y="250" className="fill-current font-mono" fontSize="9" opacity="0.6">
        152 MM
      </text>
    </svg>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const [angle, setAngle] = useState(30);
  const [temp, setTemp] = useState(215.0);

  // Scrolling through the hero sweeps the phone from a low desk angle to a high one.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const t = Math.min(Math.max(v / 0.7, 0), 1);
    setAngle(Math.round(30 + t * 40));
  });

  return (
    <section id="top" ref={ref} className="relative border-b border-white/10 pt-24">
      <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:pb-24">
        {/* Meta strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
          <span>LG / Mobile holder system</span>
          <span className="text-bone/70">Series 02 · Rev C</span>
          <span className="hidden sm:inline">Showcase build 2026</span>
        </div>

        <div className="grid items-center gap-12 pt-12 lg:grid-cols-12 lg:gap-10 lg:pt-16">
          {/* Copy */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-[46px] font-semibold leading-[0.96] tracking-[-0.02em] sm:text-[72px] lg:text-[88px]">
              {LINES.map((words, li) => {
                let idx = li === 0 ? 0 : 3;
                return (
                  <span key={li} className="block">
                    {words.map((w) => {
                      const i = idx++;
                      const accent = w.endsWith('.') && li === 0;
                      return (
                        <span key={w} className="mr-[0.24em] inline-block overflow-hidden align-top pb-[0.06em]">
                          <motion.span
                            custom={i}
                            variants={wordVariants}
                            initial="hidden"
                            animate="show"
                            className={`inline-block ${accent ? 'text-ember' : ''}`}
                          >
                            {w}
                          </motion.span>
                        </span>
                      );
                    })}
                  </span>
                );
              })}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7 }}
              className="mt-8 max-w-md text-[17px] leading-relaxed text-bone/70"
            >
              Each holder is modelled around a real phone, sliced for the load it carries, and printed as one part.
              Nothing to tighten, nothing to glue.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.7 }}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="#collection"
                className="group inline-flex items-center justify-between gap-6 rounded-full bg-bone px-7 py-4 font-display text-[15px] font-semibold text-carbon transition hover:bg-ember focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
              >
                Explore the Collection
                <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
              </a>
              <a
                href="#studio"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-4 font-display text-[15px] font-semibold text-bone transition hover:border-laser hover:text-laser focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laser"
              >
                Launch Live Customizer
              </a>
            </motion.div>
          </div>

          {/* Drawing plate */}
          <motion.figure
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.25 }}
            className="relative lg:col-span-6"
          >
            <div className="relative aspect-[5/6] w-full overflow-hidden rounded-sm border border-white/12 bg-[#0E1015]">
              <div className="absolute inset-0 bg-build-plate bg-[length:24px_24px] opacity-70" />
              {/* crop marks */}
              {['left-2 top-2', 'right-2 top-2', 'left-2 bottom-2', 'right-2 bottom-2'].map((p) => (
                <span key={p} className={`absolute ${p} h-3 w-3 border-ember/70 ${p.includes('left') ? 'border-l' : 'border-r'} ${p.includes('top') ? 'border-t' : 'border-b'}`} />
              ))}

              <div className="absolute inset-x-[8%] inset-y-[6%]">
                <PhoneStand angle={angle} color="#FF5722" glow="#FF5722" className="absolute inset-0" />
                <AngleArc angle={angle} />
              </div>

              <div className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Fig. 01 · Side profile</div>
              <div className="absolute bottom-5 right-5 text-right font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                Scroll to change angle
              </div>
            </div>

            <div className="mt-3 flex justify-between font-mono text-[11px] text-mute">
              <span>
                Nozzle <span className="tabular-nums text-bone">{temp.toFixed(1)}°C</span>
              </span>
              <span>
                Viewing angle <span className="text-ember tabular-nums">{angle}°</span>
              </span>
            </div>
          </motion.figure>
        </div>

        {/* Spec row */}
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-16 grid grid-cols-2 border-t border-white/10 md:grid-cols-4"
        >
          {SPECS.map((s, i) => (
            <div key={s.k} className={`py-5 pr-4 ${i % 2 === 0 ? '' : 'pl-4 md:pl-0'} md:px-6 ${i > 0 ? 'md:border-l md:border-white/10' : ''}`}>
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">{s.k}</dt>
              <dd className="mt-2 font-display text-lg text-bone">{s.v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
