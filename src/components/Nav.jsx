import { useEffect, useState } from 'react';
import { SECTIONS } from './Chrome.jsx';
import { useStore } from '../store/StoreContext.jsx';

export function Logo() {
  // The supplied logo has a pure-black field; screen blend drops it onto the carbon background.
  return (
    <img
      src="/images/brand/layergrip-logo.webp"
      alt="LAYERGRIP"
      draggable={false}
      className="h-10 w-auto select-none [mix-blend-mode:screen] sm:h-11"
    />
  );
}

export default function Nav({ onRequestDemo }) {
  const { cartCount, openBag } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color] duration-300 ${
        scrolled || open ? 'border-b border-white/10 bg-carbon/95' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#top" aria-label="LAYERGRIP, back to top" className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember">
          <Logo />
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="font-mono text-[12px] uppercase tracking-[0.16em] text-bone/65 transition hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember"
              >
                <span className="mr-2 text-mute">{s.no}</span>
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={() => openBag('cart')}
            aria-label={`Open bag, ${cartCount} items`}
            className="flex h-11 items-center gap-2 rounded-full border border-white/20 px-4 font-mono text-[11px] uppercase tracking-[0.16em] transition hover:border-laser hover:text-laser focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember"
          >
            Bag <span className="rounded-full bg-ember px-1.5 text-[10px] text-carbon tabular-nums">{cartCount}</span>
          </button>
          <button
            onClick={onRequestDemo}
            className="hidden h-11 items-center rounded-full border border-ember px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-ember transition hover:bg-ember hover:text-carbon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember sm:inline-flex"
          >
            Request Demo Sample
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 items-center rounded-full border border-white/20 px-5 font-mono text-[11px] uppercase tracking-[0.16em] md:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 bg-carbon md:hidden">
          <ul className="flex flex-col px-5 py-3">
            {SECTIONS.map((s) => (
              <li key={s.id} className="border-b border-white/10">
                <a href={`#${s.id}`} onClick={() => setOpen(false)} className="flex items-center justify-between py-5 font-display text-2xl">
                  {s.label}
                  <span className="font-mono text-sm text-mute">{s.no}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="px-5 pb-6 pt-4">
            <button
              onClick={() => {
                setOpen(false);
                onRequestDemo();
              }}
              className="h-14 w-full rounded-full bg-ember font-display text-[15px] font-semibold text-carbon"
            >
              Request Demo Sample
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
