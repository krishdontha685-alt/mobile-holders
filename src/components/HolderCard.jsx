import { useState } from 'react';
import FallbackArt from './FallbackArt.jsx';
import { catalogLine, formatINR, formatMinutes, stockStatus } from '../data/holders.js';
import { useStore } from '../store/StoreContext.jsx';

const TONE = {
  in: 'text-laser',
  low: 'text-ember',
  out: 'text-mute line-through decoration-ember/60',
};

// A catalogue plate: photo, figure number, price, stock and shop actions.
export default function HolderCard({ holder, seed = 0, onOpen }) {
  const [imgFailed, setImgFailed] = useState(false);
  const { addLine, isWished, toggleWish } = useStore();
  const status = stockStatus(holder);
  const out = status.tone === 'out';
  const wished = isWished(holder.id);

  return (
    <div className="group relative flex h-full flex-col border border-white/10 bg-panel/60 p-3 transition-colors duration-300 hover:border-white/25">
      {['left-0 top-0 border-l border-t', 'right-0 top-0 border-r border-t', 'left-0 bottom-0 border-l border-b', 'right-0 bottom-0 border-r border-b'].map((c) => (
        <span
          key={c}
          aria-hidden
          className={`pointer-events-none absolute -m-px h-3 w-3 border-ember/0 transition-colors duration-300 group-hover:border-ember ${c}`}
        />
      ))}

      <button
        type="button"
        onClick={onOpen}
        aria-label={`${holder.name}. Open print specs`}
        className="block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-carbon"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-[#0E1015]">
          {!imgFailed ? (
            <img
              src={holder.image}
              alt=""
              loading="lazy"
              onError={() => setImgFailed(true)}
              className={`absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04] ${out ? 'grayscale' : ''}`}
            />
          ) : (
            <FallbackArt label={holder.short} accent={holder.accent} seed={seed} />
          )}
          <div className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/85">Fig. {holder.index}</div>
          {out && (
            <div className="absolute inset-x-0 bottom-0 bg-carbon/85 py-2 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-ember">
              Sold out · restock soon
            </div>
          )}
        </div>

        <div className="pt-4">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-xl font-semibold leading-tight">{holder.name}</h3>
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">{holder.category}</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-bone/60">{holder.tagline}</p>

          <div className="mt-4 grid grid-cols-3 border-t border-white/10 pt-4 font-mono text-[11px] text-mute">
            <div>
              <div className="text-[9px] uppercase tracking-[0.18em]">Print</div>
              <div className="mt-1 text-bone">{formatMinutes(holder.printMin)}</div>
            </div>
            <div>
              <div className="text-[9px] uppercase tracking-[0.18em]">Filament</div>
              <div className="mt-1 text-bone">{holder.filamentG} g</div>
            </div>
            <div className="text-right">
              <div className="text-[9px] uppercase tracking-[0.18em]">Price</div>
              <div className="mt-1 text-bone">{formatINR(holder.price)}</div>
            </div>
          </div>
        </div>
      </button>

      <div className="mt-4 flex items-center gap-2">
        <span className={`mr-auto font-mono text-[10px] uppercase tracking-[0.16em] ${TONE[status.tone]}`}>{status.label}</span>
        <button
          onClick={() => toggleWish(holder.id)}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${holder.short} from wishlist` : `Save ${holder.short} to wishlist`}
          className={`flex h-10 w-10 items-center justify-center rounded-full border text-[15px] transition ${
            wished ? 'border-ember bg-ember/15 text-ember' : 'border-white/20 text-bone/70 hover:border-ember hover:text-ember'
          }`}
        >
          {wished ? '♥' : '♡'}
        </button>
        <button
          onClick={() => addLine(catalogLine(holder), holder.stock)}
          disabled={out}
          className="h-10 rounded-full bg-bone px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-carbon transition hover:bg-ember disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-mute"
        >
          {out ? 'Sold out' : 'Add to bag'}
        </button>
      </div>
    </div>
  );
}
