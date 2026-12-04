import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Intro from './components/Intro.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Collection from './components/Collection.jsx';
import Studio from './components/Studio.jsx';
import Engineering from './components/Engineering.jsx';
import InTheWild from './components/InTheWild.jsx';
import Contact from './components/Contact.jsx';
import DemoModal from './components/DemoModal.jsx';
import Footer from './components/Footer.jsx';
import BagDrawer from './components/BagDrawer.jsx';
import ControlDock from './components/ControlDock.jsx';
import Assistant from './components/Assistant.jsx';
import { BackToTop, ScrollProgress, SectionRail } from './components/Chrome.jsx';
import { useStore } from './store/StoreContext.jsx';

function Toast() {
  const { toast } = useStore();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="pointer-events-none fixed bottom-20 left-1/2 z-[90] -translate-x-1/2 border border-laser/40 bg-carbon/95 px-5 py-3 font-mono text-[12px] uppercase tracking-[0.14em] text-bone shadow-2xl"
        >
          {toast.message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  // demo = null (closed) or a preset object, e.g. { holderId, colorId, material, angle }
  const [demo, setDemo] = useState(null);

  const openDemo = useCallback((preset = {}) => setDemo(preset), []);
  const closeDemo = useCallback(() => setDemo(null), []);

  return (
    <div className="relative min-h-screen bg-carbon text-bone">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-build-plate bg-[length:48px_48px] opacity-60" />

      <a
        href="#collection"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[95] focus:bg-ember focus:px-4 focus:py-2 focus:text-carbon"
      >
        Skip to content
      </a>

      <Intro />
      <ScrollProgress />
      <Nav onRequestDemo={() => openDemo({})} />
      <SectionRail />
      <BackToTop />
      <ControlDock />

      <main>
        <Hero />
        <Collection onRequestDemo={openDemo} />
        <Studio onRequestDemo={openDemo} />
        <Engineering />
        <InTheWild />
        <Contact />
      </main>
      <Footer />

      <BagDrawer />
      <Assistant />
      <Toast />
      <DemoModal preset={demo} onClose={closeDemo} />
    </div>
  );
}
