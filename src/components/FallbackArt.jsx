// Shown automatically when a photo in /public/images is missing.
// Keeps the grid looking intentional until real print photos are dropped in.
export default function FallbackArt({ label, accent = '#FF5722', seed = 0 }) {
  const lines = Array.from({ length: 14 });
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0E0F13]">
      <div className="absolute inset-0 bg-build-plate bg-[length:28px_28px] opacity-80" />
      <div
        className="absolute -inset-10 blur-3xl opacity-70"
        style={{
          background: `radial-gradient(circle at ${30 + seed * 9}% 45%, ${accent}40, transparent 60%)`,
        }}
      />
      <svg viewBox="0 0 200 200" className="absolute left-1/2 top-1/2 h-3/5 w-3/5 -translate-x-1/2 -translate-y-1/2">
        <g fill="none" stroke={accent} strokeWidth="0.8">
          {lines.map((_, i) => (
            <path
              key={i}
              d={`M16 ${34 + i * 9} Q100 ${26 + i * 9 + (i % 2 ? 14 : -14)} 184 ${34 + i * 9}`}
              opacity={0.18 + (i / lines.length) * 0.5}
            />
          ))}
        </g>
      </svg>
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-bone/60">
        <span className="truncate">{label}</span>
        <span className="shrink-0 text-laser/70">photo pending</span>
      </div>
    </div>
  );
}
