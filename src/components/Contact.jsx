import { useState } from 'react';

const EMAIL = 'daakdrones08@gmail.com';
const INSTAGRAM = 'fly with daak';

async function copyText(text, setDone) {
  try {
    await navigator.clipboard.writeText(text);
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  } catch {
    setDone(false);
  }
}

function ContactRow({ label, value, href, actionLabel }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">{label}</div>
        <div className="mt-2 break-all font-display text-2xl text-bone sm:text-3xl">{value}</div>
      </div>
      <div className="flex gap-2">
        {href && (
          <a
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noreferrer"
            className="inline-flex h-11 items-center rounded-full bg-bone px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-carbon transition hover:bg-ember focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
          >
            {actionLabel}
          </a>
        )}
        <button
          onClick={() => copyText(value, setCopied)}
          className="inline-flex h-11 items-center rounded-full border border-white/25 px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-bone transition hover:border-laser hover:text-laser focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laser"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 border-t border-white/10 py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-laser">05 — Contact</p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
            Talk to the <span className="text-ember">lab.</span>
          </h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-bone/65">
            Questions about a holder, a demo sample, or a custom design? Send a message by email or find us on Instagram.
          </p>
        </div>

        <div className="lg:col-span-7">
          <ContactRow label="Email" value={EMAIL} href={`mailto:${EMAIL}`} actionLabel="Send email" />
          <ContactRow label="Instagram" value={INSTAGRAM} actionLabel="" />
          <div className="border-t border-white/10" />
        </div>
      </div>
    </section>
  );
}
