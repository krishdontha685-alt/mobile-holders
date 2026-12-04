import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { HOLDERS } from '../data/holders.js';

export const THEMES = [
  { id: 'blueprint', label: 'Blueprint' },
  { id: 'neon', label: 'Neon Lab' },
  { id: 'ember', label: 'Ember Shop' },
];

const StoreContext = createContext(null);

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: the site still works, nothing is kept */
  }
}

let counter = 0;
const newId = () => `${Date.now().toString(36)}-${(counter++).toString(36)}`;

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => read('lg-cart', []));
  const [wish, setWish] = useState(() => read('lg-wish', []));
  const [theme, setTheme] = useState(() => read('lg-theme', 'blueprint'));
  const [musicOn, setMusicOn] = useState(false);
  const [bag, setBag] = useState(null); // null | 'cart' | 'wish'
  const [toast, setToast] = useState(null);

  useEffect(() => write('lg-cart', cart), [cart]);
  useEffect(() => write('lg-wish', wish), [wish]);
  useEffect(() => {
    write('lg-theme', theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const notify = useCallback((message) => setToast({ message, id: newId() }), []);

  const addLine = useCallback(
    (line, maxQty = null) => {
      const existing = cart.find((i) => i.key === line.key);
      if (existing && maxQty != null && existing.qty >= maxQty) {
        notify(`Only ${maxQty} left in stock`);
        return false;
      }
      setCart((items) =>
        existing
          ? items.map((i) => (i.key === line.key ? { ...i, qty: i.qty + 1 } : i))
          : [...items, { ...line, id: newId(), qty: 1, maxQty }]
      );
      notify(`${line.name} added to bag`);
      return true;
    },
    [cart, notify]
  );

  const setQty = useCallback((id, qty) => {
    setCart((items) =>
      items.map((i) => {
        if (i.id !== id) return i;
        const cap = i.maxQty ?? 99;
        return { ...i, qty: Math.min(Math.max(qty, 1), cap) };
      })
    );
  }, []);

  const removeLine = useCallback((id) => setCart((items) => items.filter((i) => i.id !== id)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const isWished = useCallback((productId) => wish.some((w) => w.productId === productId), [wish]);

  const toggleWish = useCallback(
    (productId) => {
      const on = wish.some((w) => w.productId === productId);
      setWish((list) => (on ? list.filter((w) => w.productId !== productId) : [...list, { productId, notify: false }]));
      const holder = HOLDERS.find((h) => h.id === productId);
      notify(on ? `${holder?.short ?? 'Item'} removed from wishlist` : `${holder?.short ?? 'Item'} saved to wishlist`);
    },
    [wish, notify]
  );

  const setNotify = useCallback((productId, flag) => {
    setWish((list) => list.map((w) => (w.productId === productId ? { ...w, notify: flag } : w)));
  }, []);

  const cycleTheme = useCallback(() => {
    setTheme((t) => {
      const i = THEMES.findIndex((x) => x.id === t);
      return THEMES[(i + 1) % THEMES.length].id;
    });
  }, []);

  const value = useMemo(
    () => ({
      cart,
      wish,
      theme,
      themeLabel: THEMES.find((t) => t.id === theme)?.label,
      cycleTheme,
      musicOn,
      setMusicOn,
      toggleMusic: () => setMusicOn((v) => !v),
      bag,
      openBag: (tab = 'cart') => setBag(tab),
      closeBag: () => setBag(null),
      toast,
      notify,
      addLine,
      setQty,
      removeLine,
      clearCart,
      isWished,
      toggleWish,
      setNotify,
      cartCount: cart.reduce((n, i) => n + i.qty, 0),
      cartTotal: cart.reduce((n, i) => n + i.qty * i.unitPrice, 0),
      wishCount: wish.length,
    }),
    [cart, wish, theme, cycleTheme, musicOn, bag, toast, notify, addLine, setQty, removeLine, clearCart, isWished, toggleWish, setNotify]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
