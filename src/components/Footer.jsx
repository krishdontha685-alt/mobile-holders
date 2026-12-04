export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img
            src="/images/brand/layergrip-logo.webp"
            alt="LAYERGRIP"
            className="h-14 w-auto [mix-blend-mode:screen]"
            draggable={false}
          />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone/55">
            Precision FDM mobile holders. Designed in CAD, sliced for load paths, printed in layers, and tested in motion.
          </p>
        </div>

        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">Explore</div>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a className="hover:text-laser" href="#collection">Collection</a></li>
            <li><a className="hover:text-laser" href="#studio">Live Customizer</a></li>
            <li><a className="hover:text-laser" href="#process">Engineering</a></li>
            <li><a className="hover:text-laser" href="#wild">In the Wild</a></li>
          </ul>
        </div>

        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">Lab Notes</div>
          <ul className="mt-4 space-y-3 font-mono text-[12px] text-bone/60">
            <li>0.16 mm layer height</li>
            <li>PLA+ · PETG · CF-PLA</li>
            <li>Zero screws · Print-in-place</li>
            <li><a className="text-bone/80 hover:text-laser" href="mailto:daakdrones08@gmail.com">daakdrones08@gmail.com</a></li>
            <li>Instagram: fly with daak</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-3 border-t border-white/10 px-4 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-mute sm:flex-row sm:justify-between sm:px-6">
        <span>© 2026 LAYERGRIP · Live class showcase build</span>
        <span className="text-laser/70">Engineered in layers</span>
      </div>
    </footer>
  );
}
