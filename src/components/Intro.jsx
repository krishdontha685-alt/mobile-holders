import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { playTick, startMusic } from '../lib/sound.js';
import { useStore } from '../store/StoreContext.jsx';

const LOGO_SRC = '/images/brand/layergrip-logo.webp';
const SEEN_KEY = 'layergrip-intro-seen';
const LAYERS = 14;
const RUN_MS = 5200;
const CAPTION = 'Engineered in layers';

function seenBefore() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    /* storage blocked: the intro simply shows again */
  }
}

// Phases: gate (choose sound) -> print (cinematic layer build) -> done.
// Audio needs a click, so the gate is where the user opts into music.
export default function Intro() {
  const { setMusicOn } = useStore();
  const [phase, setPhase] = useState(() => (seenBefore() ? 'done' : 'gate'));
  const [progress, setProgress] = useState(0);
  const soundOn = useRef(false);

  const finish = useCallback(() => {
    markSeen();
    setPhase('done');
  }, []);

  const begin = (withSound) => {
    soundOn.current = withSound;
    if (withSound) {
      // Called straight from the click, so the browser allows audio to start.
      startMusic();
      setMusicOn(true);
    }
    setPhase('print');
  };

  // Lock scroll while the intro is on screen, and restore it afterwards.
  useEffect(() => {
    if (phase === 'done') return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  // Print sequence: nozzle clicks per layer and a progress counter.
  useEffect(() => {
    if (phase !== 'print') return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const total = reduce ? 300 : RUN_MS;
    const timers = [];
    if (!reduce) {
      for (let i = 0; i < LAYERS; i += 1) {
        timers.push(setTimeout(() => soundOn.current && playTick(), 300 + i * 230));
      }
    }
    const started = performance.now();
    let raf;
    const step = (now) => {
      const p = Math.min((now - started) / (total * 0.82), 1);
      setProgress(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    timers.push(setTimeout(finish, total));

    const onKey = (e) => e.key === 'Escape' && finish();
    window.addEventListener('keydown', onKey);
    return () => {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey);
    };
  }, [phase, finish]);

  const rows = Array.from({ length: LAYERS }, (_, i) => (i / (LAYERS - 1)) * 100);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] overflow-hidden bg-carbon"
          exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="absolute inset-0 bg-build-plate bg-[length:48px_48px] opacity-50" />

          {phase === 'gate' && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full flex-col items-center justify-center px-6 text-center"
            >
              <img src={LOGO_SRC} alt="LAYERGRIP" draggable={false} className="w-[min(70vw,420px)] select-none [mix-blend-mode:screen]" />
              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.3em] text-mute">Best experienced with sound</p>
              <div className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => begin(true)}
                  autoFocus
                  className="flex-1 rounded-full bg-ember px-6 py-4 font-display text-[15px] font-semibold text-carbon transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laser"
                >
                  Power on with sound ♪
                </button>
                <button
                  onClick={() => begin(false)}
                  className="flex-1 rounded-full border border-white/25 px-6 py-4 font-display text-[15px] font-semibold text-bone transition hover:border-laser hover:text-laser focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laser"
                >
                  Silent
                </button>
              </div>
            </motion.div>
          )}

          {phase === 'print' && (
            <div className="relative flex h-full flex-col items-center justify-center">
              {/* The build plate: layers lay down one by one */}
              <div className="absolute inset-x-0 top-[22%] h-[56%]">
                {rows.map((top, i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ delay: 0.3 + i * 0.23, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    style={{ top: `${top}%` }}
                    className="absolute inset-x-[8%] h-px origin-left bg-laser/50 shadow-[0_0_10px_rgba(0,229,255,.35)]"
                  />
                ))}
                {/* Nozzle head stepping through the layers */}
                <motion.div
                  aria-hidden
                  initial={{ top: '0%', opacity: 0 }}
                  animate={{ top: rows.map((r) => `${r}%`), opacity: 1 }}
                  transition={{ duration: (LAYERS * 230) / 1000, ease: 'linear', delay: 0.3 }}
                  className="absolute inset-x-[8%] h-[2px] bg-ember shadow-[0_0_22px_5px_rgba(255,87,34,.55)]"
                />
              </div>

              {/* Logo prints in from below, blur clearing as it lands */}
              <motion.img
                src={LOGO_SRC}
                alt="LAYERGRIP"
                draggable={false}
                initial={{ clipPath: 'inset(100% 0 0 0)', filter: 'blur(14px)', scale: 1.06, opacity: 0 }}
                animate={{ clipPath: 'inset(0% 0 0 0)', filter: 'blur(0px)', scale: 1, opacity: 1 }}
                transition={{ duration: 1.5, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-[min(78vw,560px)] select-none [mix-blend-mode:screen]"
              />

              <div className="relative mt-8 flex flex-wrap justify-center font-mono text-[12px] uppercase tracking-[0.32em] text-bone/70">
                {CAPTION.split('').map((c, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.9 + i * 0.045 }}
                  >
                    {c === ' ' ? ' ' : c}
                  </motion.span>
                ))}
              </div>

              <div className="absolute bottom-8 left-6 right-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
                <span>Printing · 0.16 mm</span>
                <span className="tabular-nums text-bone">{String(progress).padStart(3, '0')}%</span>
              </div>

              <button
                onClick={finish}
                className="absolute bottom-16 right-6 rounded-md px-3 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bone/60 transition hover:text-ember focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember"
              >
                Skip
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
