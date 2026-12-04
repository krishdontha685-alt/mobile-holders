import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { PROCESS_STEPS, STATS } from '../data/holders.js';

function CountUp({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  );
}

export default function Engineering() {
  const [active, setActive] = useState(0);
  const step = PROCESS_STEPS[active];

  return (
    <section id="process" className="relative scroll-mt-20 py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-laser">03 — The FDM Engineering Story</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          How we print it. <span className="text-mute">Every layer is a decision.</span>
        </h2>

        {/* Timeline */}
        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <ol className="relative space-y-3">
            <div className="absolute left-[27px] top-4 bottom-4 w-px bg-white/10" />
            <motion.div
              className="absolute left-[27px] top-4 w-px origin-top bg-gradient-to-b from-ember to-laser"
              animate={{ height: `calc(${(active / (PROCESS_STEPS.length - 1)) * 100}% )` }}
              transition={{ type: 'spring', stiffness: 120, damping: 22 }}
            />
            {PROCESS_STEPS.map((s, i) => {
              const on = i === active;
              const done = i < active;
              return (
                <li key={s.id}>
                  <button
                    onClick={() => setActive(i)}
                    aria-current={on}
                    className={`group relative flex w-full items-center gap-5 rounded-2xl border p-5 text-left transition duration-300 ${
                      on ? 'border-laser/40 bg-laser/[0.04]' : 'border-transparent hover:border-white/10 hover:bg-white/[0.02]'
                    }`}
                  >
                    <span
                      className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border font-mono text-sm transition duration-300 ${
                        on
                          ? 'border-ember bg-ember text-carbon shadow-[0_0_30px_-4px_rgba(255,87,34,.8)]'
                          : done
                          ? 'border-laser/50 bg-carbon text-laser'
                          : 'border-white/15 bg-carbon text-mute'
                      }`}
                    >
                      {s.id}
                    </span>
                    <span>
                      <span className={`block font-display text-xl font-semibold ${on ? 'text-bone' : 'text-bone/60'}`}>{s.title}</span>
                      <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{s.metric}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="glass relative min-h-[360px] overflow-hidden rounded-3xl p-8 sm:p-10">
            <div className="absolute inset-0 bg-build-plate bg-[length:32px_32px] opacity-40" />
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-ember">Step {step.id} / 04</div>
              <h3 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">{step.title}</h3>
              <p className="mt-5 max-w-lg leading-relaxed text-bone/65">{step.detail}</p>
              <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-laser/30 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-laser">
                <span className="h-1.5 w-1.5 rounded-full bg-laser" />
                {step.metric}
              </div>
            </motion.div>

            <div className="relative mt-14 flex gap-2">
              {PROCESS_STEPS.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setActive(i)}
                  aria-label={`Go to step ${s.id}`}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i <= active ? 'bg-ember' : 'bg-white/10'}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-carbon p-6 sm:p-8">
              <div className="font-display text-5xl font-semibold tracking-tight text-bone sm:text-6xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-3 font-mono text-[12px] uppercase tracking-[0.16em] text-ember">{s.label}</div>
              <p className="mt-3 text-sm text-bone/50">{s.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
