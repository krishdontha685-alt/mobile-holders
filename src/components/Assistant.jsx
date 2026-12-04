import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { QUICK_REPLIES, answer, extractName } from '../lib/assistant.js';
import { useStore } from '../store/StoreContext.jsx';

const NAME_KEY = 'lg-visitor-name';

function readName() {
  try {
    return localStorage.getItem(NAME_KEY) || '';
  } catch {
    return '';
  }
}

function saveName(name) {
  try {
    if (name) localStorage.setItem(NAME_KEY, name);
    else localStorage.removeItem(NAME_KEY);
  } catch {
    /* storage blocked: the name is kept for this visit only */
  }
}

function Bubble({ from, text, chips, onChip }) {
  const me = from === 'me';
  return (
    <div className={`flex flex-col ${me ? 'items-end' : 'items-start'}`}>
      <div
        className={`max-w-[88%] whitespace-pre-line px-4 py-2.5 text-[14px] leading-relaxed ${
          me ? 'bg-ember text-carbon' : 'border border-white/12 bg-white/[0.04] text-bone'
        }`}
      >
        {text}
      </div>
      {chips && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {chips.map((c) => (
            <button
              key={c}
              onClick={() => onChip(c)}
              className="border border-laser/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-laser transition hover:bg-laser/10"
            >
              {c}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Assistant() {
  const { cartCount, wishCount } = useStore();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(readName);
  const [awaitingName, setAwaitingName] = useState(() => !readName());
  const [messages, setMessages] = useState(() => {
    const n = readName();
    return n
      ? [{ from: 'bot', text: `Welcome back, ${n}. What would you like to know?`, chips: QUICK_REPLIES }]
      : [{ from: 'bot', text: "Hi, I'm the LAYERGRIP assistant. What's your name?" }];
  });
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef(null);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, typing, open]);

  const push = (msg, delay = 450) => {
    setTyping(true);
    const t = setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, msg]);
    }, delay);
    timers.current.push(t);
  };

  const confirmName = (n) => {
    setName(n);
    saveName(n);
    setAwaitingName(false);
    push({
      from: 'bot',
      text: `Nice to meet you, ${n}. Ask me about prices, stock, print specs, custom designs or shipping. You can also say "my name is" again to change it.`,
      chips: QUICK_REPLIES,
    });
  };

  const send = (raw) => {
    const text = raw.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: 'me', text }]);
    setDraft('');

    if (awaitingName) {
      const n = extractName(text, { atPrompt: true }) || (/^(skip|guest|no)$/i.test(text) ? 'Guest' : null);
      if (n) confirmName(n);
      else push({ from: 'bot', text: "Could you give me just your name? For example: Asha. Or type \"skip\"." }, 300);
      return;
    }

    const newName = extractName(text);
    if (newName) {
      confirmName(newName);
      return;
    }
    if (/change (my )?name|forget me|reset/i.test(text)) {
      setAwaitingName(true);
      setName('');
      saveName('');
      push({ from: 'bot', text: "Sure. What should I call you?" }, 300);
      return;
    }

    const res = answer(text, { name, cartCount, wishCount });
    push({ from: 'bot', text: res.text, chips: res.chips });
  };

  const reset = () => {
    setName('');
    saveName('');
    setAwaitingName(true);
    setMessages([{ from: 'bot', text: "Chat cleared. What's your name?" }]);
  };

  return (
    <>
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.4 }}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="lg-assistant"
        className="fixed bottom-6 right-6 z-50 flex h-12 items-center gap-2 rounded-full bg-bone px-5 font-mono text-[11px] uppercase tracking-[0.14em] text-carbon shadow-2xl transition hover:bg-ember focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laser"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-laser opacity-70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-laser" />
        </span>
        {open ? 'Close' : 'Ask LAYERGRIP'}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.section
            id="lg-assistant"
            role="dialog"
            aria-label="LAYERGRIP assistant"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-20 right-4 z-50 flex h-[min(580px,72vh)] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden border border-white/12 bg-panel shadow-2xl sm:right-6"
          >
            <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div>
                <div className="font-display text-[16px]">LAYERGRIP assistant</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
                  {name ? `Talking with ${name}` : 'Online · answers from the site'}
                </div>
              </div>
              <button onClick={reset} className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute hover:text-ember">
                Reset
              </button>
            </header>

            <div ref={listRef} className="noscroll flex flex-1 flex-col gap-4 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.map((m, i) => (
                <Bubble key={i} from={m.from} text={m.text} chips={m.chips} onChip={send} />
              ))}
              {typing && (
                <div className="flex gap-1 px-1 py-2" aria-label="Assistant is typing">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-laser" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(draft);
              }}
              className="flex gap-2 border-t border-white/10 p-3"
            >
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={awaitingName ? 'Type your name…' : 'Ask about prices, stock, custom designs…'}
                aria-label="Message"
                maxLength={200}
                className="h-11 min-w-0 flex-1 border border-white/15 bg-carbon px-3 text-[14px] text-bone outline-none placeholder:text-mute focus:border-laser"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                className="h-11 bg-bone px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-carbon transition hover:bg-ember disabled:bg-white/10 disabled:text-mute"
              >
                Send
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
