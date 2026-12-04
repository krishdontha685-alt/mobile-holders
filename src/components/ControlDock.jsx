import { useStore } from '../store/StoreContext.jsx';

// Floating dock: sound, site theme and wishlist. Lives bottom-left on every screen.
export default function ControlDock() {
  const { musicOn, toggleMusic, themeLabel, cycleTheme, wishCount, openBag } = useStore();

  const btn =
    'flex h-11 items-center gap-2 rounded-full px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-bone/80 transition hover:bg-white/10 hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember';

  return (
    <div
      role="toolbar"
      aria-label="Site controls"
      className="fixed bottom-5 left-4 z-40 flex items-center gap-1 rounded-full border border-white/12 bg-carbon/85 p-1 shadow-2xl backdrop-blur-md sm:left-6"
    >
      <button onClick={toggleMusic} aria-pressed={musicOn} className={btn}>
        <span className={`relative flex h-4 w-4 items-end justify-center gap-[2px] ${musicOn ? '' : 'opacity-50'}`} aria-hidden>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`w-[3px] rounded-sm bg-laser ${musicOn ? 'animate-pulse' : ''}`}
              style={{ height: `${40 + i * 25}%`, animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </span>
        {musicOn ? 'Sound on' : 'Sound off'}
      </button>

      <button onClick={cycleTheme} className={btn} title="Change the site look">
        <span className="h-3 w-3 rounded-full bg-ember ring-2 ring-laser/60" aria-hidden />
        {themeLabel}
      </button>

      <button onClick={() => openBag('wish')} className={btn} aria-label={`Wishlist, ${wishCount} saved`}>
        ♡ <span className="tabular-nums text-ember">{wishCount}</span>
      </button>
    </div>
  );
}
