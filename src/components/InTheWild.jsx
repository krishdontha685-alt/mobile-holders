import { useState } from 'react';
import { USE_CASE_SHOTS } from '../data/holders.js';
import FallbackArt from './FallbackArt.jsx';

// Bento layout: first tile is large, the rest fill the grid.
const SPANS = [
  'md:col-span-2 md:row-span-2 min-h-[420px]',
  'min-h-[200px]',
  'min-h-[200px]',
  'md:col-span-2 min-h-[200px]',
  'min-h-[200px]',
];

function Tile({ shot, index }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-panel ${SPANS[index]}`}>
      {!failed ? (
        <img
          src={shot.image}
          alt={shot.title}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      ) : (
        <FallbackArt label={shot.title} seed={index} accent={index % 2 ? '#00E5FF' : '#FF5722'} />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/40 to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 p-6">
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-laser">{shot.model}</div>
        <div className="mt-2 font-display text-2xl font-semibold">{shot.title}</div>
        <p className="mt-2 max-w-md translate-y-2 text-sm text-bone/70 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          {shot.caption}
        </p>
      </figcaption>
    </figure>
  );
}

export default function InTheWild() {
  return (
    <section id="wild" className="relative scroll-mt-20 py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-laser">04 — In the Wild</p>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          Real desks. Real angles. <span className="text-mute">Real use.</span>
        </h2>
        <div className="mt-14 grid gap-5 md:grid-cols-4">
          {USE_CASE_SHOTS.map((shot, i) => (
            <Tile key={shot.id} shot={shot} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
