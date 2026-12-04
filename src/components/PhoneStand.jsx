import { motion } from 'framer-motion';

/**
 * Side-profile CSS render of a phone in a printed holder.
 * angle: viewing angle in degrees (15–75) measured from the desk.
 * display: rear display bay on the back of the stand.
 * speaker: smart-speaker ring beside the arm.
 * engraving: short text printed on the lip.
 */
export default function PhoneStand({
  angle = 55,
  color = '#FF5722',
  glow = '#FF5722',
  display = false,
  speaker = false,
  engraving = '',
  className = '',
}) {
  return (
    <div
      className={`${className.includes('absolute') ? '' : 'relative'} ${className}`}
      style={{ perspective: 1000 }}
      aria-label={`Phone in holder at ${angle} degrees`}
    >
      <div className="relative h-full w-full" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(10deg) rotateY(-12deg)' }}>
        <div
          className="absolute bottom-[10%] left-1/2 h-6 w-[70%] -translate-x-1/2 rounded-[50%] opacity-60 blur-xl"
          style={{ background: glow }}
        />

        {/* Smart speaker ring, fixed beside the hinge */}
        {speaker && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}
            className="absolute bottom-[17%] right-[6%] h-[92px] w-[92px] rounded-full border border-white/15 bg-gradient-to-b from-[#2a2d36] to-[#07080b] shadow-2xl"
          >
            <div className="absolute inset-[18px] rounded-full bg-[radial-gradient(circle,#0c0d11,#000)]" />
            <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-laser shadow-[0_0_14px_3px_rgba(0,229,255,.55)]" />
            <div
              className="absolute inset-x-[10px] bottom-[-6px] h-[10px] rounded-b-full"
              style={{ background: `linear-gradient(180deg, ${color}, #050608)` }}
            />
          </motion.div>
        )}

        <div className="absolute bottom-[17%] left-1/2 h-0 w-0">
          {/* Base plate */}
          <div
            className="absolute -left-[78px] top-0 h-[26px] w-[156px]"
            style={{
              clipPath: 'polygon(6% 0, 94% 0, 100% 100%, 0 100%)',
              background: `linear-gradient(180deg, ${color}, #050608)`,
              filter: `drop-shadow(0 14px 18px ${glow}55)`,
            }}
          />

          {/* Phone + holder arm rotates around the hinge */}
          <motion.div
            className="absolute -left-[62px] bottom-0 h-[250px] w-[124px]"
            style={{ transformOrigin: '50% 100%' }}
            initial={{ rotate: -90 }}
            animate={{ rotate: angle - 90 }}
            transition={{ type: 'spring', stiffness: 90, damping: 14, mass: 1.1 }}
          >
            {/* Rear display bay: sits behind the phone, on the stand's back */}
            {display && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute -right-[34px] top-[36px] h-[92px] w-[52px] rounded-[10px] border border-white/20 bg-[#05070a] p-[5px] shadow-[0_18px_30px_-12px_rgba(0,0,0,.9)]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-[6px] bg-gradient-to-b from-[#0a2a33] to-[#03070a]">
                  <div className="absolute inset-x-1 top-1.5 font-mono text-[7px] leading-none text-laser">12:45</div>
                  <div className="absolute inset-x-1 bottom-2 h-[3px] rounded bg-ember/80" />
                  <div className="absolute inset-x-1 bottom-4 h-[2px] rounded bg-bone/30" />
                </div>
              </motion.div>
            )}

            {/* Phone body */}
            <div className="absolute inset-x-[6px] bottom-[14px] top-0 overflow-hidden rounded-[20px] border border-white/15 bg-gradient-to-b from-[#2b2e38] to-[#0a0b0f] p-[6px] shadow-[0_30px_60px_-20px_rgba(0,0,0,.9)]">
              <div className="relative h-full w-full overflow-hidden rounded-[15px] bg-gradient-to-br from-[#0d2f39] via-[#0a1a22] to-[#05080c]">
                <div className="absolute left-1/2 top-2.5 h-2 w-9 -translate-x-1/2 rounded-full bg-black" />
                <div className="absolute inset-x-3 top-10 space-y-2">
                  <div className="h-2 w-2/3 rounded bg-laser/50" />
                  <div className="h-1.5 w-1/2 rounded bg-bone/25" />
                  <div className="h-1.5 w-3/4 rounded bg-bone/15" />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-laser/10 to-transparent" />
              </div>
            </div>

            {/* Printed grip lip */}
            <div
              className="absolute inset-x-[-2px] bottom-[-6px] flex h-[14px] items-center justify-center rounded-b-[10px] rounded-t-[4px]"
              style={{ background: `linear-gradient(180deg, ${color}, #050608)`, boxShadow: 'inset 0 1px 0 rgba(255,255,255,.25)' }}
            >
              {engraving?.trim() && (
                <span className="max-w-full truncate px-2 font-mono text-[8px] uppercase tracking-[0.2em] text-black/70">
                  {engraving.trim().slice(0, 14)}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
