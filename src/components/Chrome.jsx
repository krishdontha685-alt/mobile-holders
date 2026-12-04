import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';

export const SECTIONS = [
  { id: 'collection', no: '01', label: 'Collection' },
  { id: 'studio', no: '02', label: 'Studio' },
  { id: 'process', no: '03', label: 'Process' },
  { id: 'wild', no: '04', label: 'In the Wild' },
  { id: 'contact', no: '05', label: 'Contact' },
];

// Thin orange line at the top that shows how far down the page you are.
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scale = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div aria-hidden style={{ scaleX: scale }} className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-ember" />;
}

// Fixed section index on wide screens. Highlights the section in view.
export function SectionRail() {
  const [active, setActive] = useState(SECTIONS[0].id);

  useEffect(() => {
    const observers = SECTIONS.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const io = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActive(id),
        { rootMargin: '-45% 0px -50% 0px' }
      );
      io.observe(el);
      return io;
    });
    return () => observers.forEach((io) => io?.disconnect());
  }, []);

  return (
    <nav aria-label="Page sections" className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <ul className="flex flex-col items-end gap-5">
        {SECTIONS.map((s) => {
          const on = active === s.id;
          return (
            <li key={s.id}>
              <a href={`#${s.id}`} className="group flex items-center gap-3" aria-current={on ? 'true' : undefined}>
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-opacity duration-300 ${
                    on ? 'text-bone opacity-100' : 'text-mute opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {s.label}
                </span>
                <span
                  className={`font-mono text-[11px] transition-colors ${on ? 'text-ember' : 'text-mute group-hover:text-bone'}`}
                >
                  {s.no}
                </span>
                <span className={`h-px transition-all duration-300 ${on ? 'w-10 bg-ember' : 'w-4 bg-white/25 group-hover:w-8'}`} />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// Appears after you scroll away from the hero.
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-[calc(1.5rem+9.5rem)] z-40 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-carbon/90 font-mono text-[16px] text-bone transition hover:border-ember hover:text-ember focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember"
        >
          ↑
        </motion.button>
      )}
    </AnimatePresence>
  );
}
