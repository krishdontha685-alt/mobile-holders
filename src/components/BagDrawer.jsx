import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HOLDERS, formatINR, stockStatus, catalogLine } from '../data/holders.js';
import { useStore } from '../store/StoreContext.jsx';

const REPLY_TO = 'daakdrones08@gmail.com';

function buildReservation(cart, total) {
  const ref = `LG-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 900))}`;
  const lines = cart.map((i) => `- ${i.name} × ${i.qty} @ ${formatINR(i.unitPrice)}${i.summary ? ` (${i.summary})` : ''}`);
  const body = [
    `Reservation request ${ref}`,
    '',
    ...lines,
    '',
    `Estimated total: ${formatINR(total)} (shipping confirmed by email)`,
    '',
    'Please confirm availability and payment instructions.',
  ].join('\n');
  return {
    ref,
    href: `mailto:${REPLY_TO}?subject=${encodeURIComponent(`LAYERGRIP reservation ${ref}`)}&body=${encodeURIComponent(body)}`,
  };
}

function Tabs({ tab, setTab, cartCount, wishCount }) {
  const item = (id, label, n) => (
    <button
      role="tab"
      aria-selected={tab === id}
      onClick={() => setTab(id)}
      className={`flex-1 border-b-2 py-4 font-mono text-[11px] uppercase tracking-[0.18em] transition ${
        tab === id ? 'border-ember text-bone' : 'border-transparent text-mute hover:text-bone'
      }`}
    >
      {label} <span className="text-ember tabular-nums">{n}</span>
    </button>
  );
  return <div role="tablist" className="flex border-b border-white/10">{item('cart', 'Bag', cartCount)}{item('wish', 'Wishlist', wishCount)}</div>;
}

function CartTab() {
  const { cart, cartTotal, setQty, removeLine, clearCart, notify } = useStore();
  const [reservation, setReservation] = useState(null);

  if (cart.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-10 text-center">
        <div className="font-display text-2xl">Your bag is empty</div>
        <p className="max-w-xs text-sm text-bone/55">Add a holder from the collection, or build a custom one in the studio.</p>
      </div>
    );
  }

  const send = () => {
    const r = buildReservation(cart, cartTotal);
    setReservation(r);
    window.location.href = r.href;
    notify(`Reservation ${r.ref} drafted in your mail app`);
  };

  return (
    <>
      <ul className="flex-1 divide-y divide-white/10 overflow-y-auto">
        {cart.map((i) => (
          <li key={i.id} className="flex gap-4 p-5">
            <div className="min-w-0 flex-1">
              <div className="font-display text-[15px] leading-snug">{i.name}</div>
              {i.summary && <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">{i.summary}</div>}
              <div className="mt-3 flex items-center gap-2">
                <button aria-label="Decrease quantity" onClick={() => setQty(i.id, i.qty - 1)} className="h-8 w-8 rounded-full border border-white/20 font-mono hover:border-laser">−</button>
                <span className="w-6 text-center font-mono tabular-nums">{i.qty}</span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQty(i.id, i.qty + 1)}
                  disabled={i.maxQty != null && i.qty >= i.maxQty}
                  className="h-8 w-8 rounded-full border border-white/20 font-mono hover:border-laser disabled:opacity-30"
                >
                  +
                </button>
                <button onClick={() => removeLine(i.id)} className="ml-3 font-mono text-[10px] uppercase tracking-widest text-mute hover:text-ember">
                  Remove
                </button>
              </div>
            </div>
            <div className="text-right font-mono text-sm tabular-nums">{formatINR(i.qty * i.unitPrice)}</div>
          </li>
        ))}
      </ul>

      <div className="space-y-4 border-t border-white/10 p-5">
        <div className="flex items-baseline justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">Subtotal</span>
          <span className="font-display text-2xl tabular-nums">{formatINR(cartTotal)}</span>
        </div>
        <p className="font-mono text-[10px] leading-relaxed text-mute">
          No payment is taken here. Shipping and payment are confirmed by email after you send a reservation request.
        </p>
        <button
          onClick={send}
          className="h-14 w-full rounded-full bg-ember font-display text-[15px] font-semibold text-carbon transition hover:brightness-110"
        >
          Send reservation request
        </button>
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-mute">
          <button onClick={clearCart} className="hover:text-ember">Clear bag</button>
          {reservation && <span className="text-laser">Ref {reservation.ref}</span>}
        </div>
      </div>
    </>
  );
}

function WishTab() {
  const { wish, toggleWish, setNotify, addLine, notify } = useStore();

  if (wish.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-10 text-center">
        <div className="font-display text-2xl">No saved holders</div>
        <p className="max-w-xs text-sm text-bone/55">Tap the ♡ on any holder to save it. Sold-out items can notify you when restocked.</p>
      </div>
    );
  }

  return (
    <ul className="flex-1 divide-y divide-white/10 overflow-y-auto">
      {wish.map((w) => {
        const h = HOLDERS.find((x) => x.id === w.productId);
        if (!h) return null;
        const status = stockStatus(h);
        const out = status.tone === 'out';
        return (
          <li key={w.productId} className="flex gap-4 p-5">
            <div className="min-w-0 flex-1">
              <div className="font-display text-[15px] leading-snug">{h.name}</div>
              <div className="mt-1 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em]">
                <span className="text-bone/80">{formatINR(h.price)}</span>
                <span className={status.tone === 'out' ? 'text-ember' : status.tone === 'low' ? 'text-laser' : 'text-mute'}>{status.label}</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {!out ? (
                  <button
                    onClick={() => addLine(catalogLine(h), h.stock)}
                    className="h-9 rounded-full bg-bone px-4 font-mono text-[10px] uppercase tracking-widest text-carbon hover:bg-ember"
                  >
                    Add to bag
                  </button>
                ) : (
                  <label className="flex cursor-pointer items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-bone/80">
                    <input
                      type="checkbox"
                      checked={!!w.notify}
                      onChange={(e) => {
                        setNotify(h.id, e.target.checked);
                        notify(e.target.checked ? `We'll note you for ${h.short}` : 'Restock alert off');
                      }}
                      className="accent-ember"
                    />
                    Notify when back
                  </label>
                )}
                <button onClick={() => toggleWish(h.id)} className="font-mono text-[10px] uppercase tracking-widest text-mute hover:text-ember">
                  Remove
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function BagDrawer() {
  const { bag, closeBag, cartCount, wishCount } = useStore();
  const [tab, setTab] = useState('cart');

  useEffect(() => {
    if (bag) setTab(bag);
  }, [bag]);

  useEffect(() => {
    if (!bag) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeBag();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [bag, closeBag]);

  return (
    <AnimatePresence>
      {bag && (
        <motion.div key="bag" className="fixed inset-0 z-[75]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-carbon/70 backdrop-blur-sm" onClick={closeBag} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Bag and wishlist"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 32 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-panel shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 pt-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-laser">LAYERGRIP · Your bag</span>
              <button onClick={closeBag} className="rounded-full border border-white/20 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest hover:border-ember">
                Close
              </button>
            </div>
            <div className="px-5">
              <Tabs tab={tab} setTab={setTab} cartCount={cartCount} wishCount={wishCount} />
            </div>
            {tab === 'cart' ? <CartTab /> : <WishTab />}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
