import { useState, lazy, Suspense, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Services from './components/Services';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { Sparkles, PhoneCall } from 'lucide-react';
import { AdminProvider, useAdmin } from './context/AdminContext';

const Dashboard = lazy(() => import('./components/admin/Dashboard'));

function AppContent() {
  const { viewState } = useAdmin();
  const [prefilledNotes, setPrefilledNotes] = useState<string>('');
  const [activePromo, setActivePromo] = useState(true);

  const handleSelectConfig = useCallback((configText: string) => {
    setPrefilledNotes(configText);
  }, []);

  const handleClearNotes = useCallback(() => {
    setPrefilledNotes('');
  }, []);

  // Conditional rendering on sub-view state
  if (viewState === 'admin') {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-brand-cream text-brand-pitch flex items-center justify-center">
            <div className="text-center space-y-3">
              <div className="w-8 h-8 border-2 border-brand-gold border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="font-mono text-[10px] tracking-[0.3em] text-brand-gold uppercase">
                Ładowanie panelu Atelier...
              </p>
            </div>
          </div>
        }
      >
        <Dashboard />
      </Suspense>
    );
  }

  return (
    <div className="bg-brand-cream min-h-screen text-brand-pitch font-sans antialiased overflow-x-hidden selection:bg-brand-gold selection:text-white">

      {/* Top Quiet Luxury Announcement Banner */}
      <AnimatePresence initial={false}>
        {activePromo && (
          <motion.div
            id="top-lounge-banner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="bg-brand-pitch border-b border-brand-gold/10 text-brand-gold text-[11px] tracking-[0.25em] font-mono py-2.5 px-6 text-center select-none relative z-55 flex items-center justify-center gap-3 overflow-hidden"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-gold hidden sm:inline" />
            <span>KAMPANIA SARTORIALNA RAZ DO ROKU: REZERWACJA ONLINE -10% NA DODATKI</span>
            <button
              onClick={() => setActivePromo(false)}
              className="text-stone-400 hover:text-white transition-colors uppercase font-sans text-[9px] hover:underline shrink-0 ml-4 border-l border-stone-800/60 pl-4 cursor-pointer"
            >
              Ukryj
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Header / Navigation */}
      <Header />

      {/* Main Sections Body */}
      <main className="relative z-10 w-full">

        {/* HERO SECTION */}
        <Hero />

        {/* SEC 1: O NAS / PHILOSOPHY - Sand & Dark contrast */}
        <Philosophy />

        {/* SEC 2: SERVICES & THE POWERFUL BESPOKE BUDGET CALCULATOR */}
        <Services onSelectConfig={handleSelectConfig} />

        {/* SEC 3: INTERACTIVE 3-STEP TIMELINE PROCESS */}
        <Process />

        {/* SEC 4: FILTERABLE LUXURY PORTFOLIO LIGHTBOX */}
        <Portfolio />

        {/* SEC 5: CUSTOMER SATISFACTION SOCIAL PROOF */}
        <Testimonials />

        {/* SEC 6: CONTACT FORM WITH PREFILLED DATA HOOK */}
        <Contact
          prefilledNotes={prefilledNotes}
          onClearPrefilledNotes={handleClearNotes}
        />

        {/* Floating Concierge / VIP Assistant Utility */}
        <div id="vip-concierge-float" className="fixed bottom-6 right-6 z-40 hidden sm:flex flex-col items-end gap-3 pointer-events-none">
          <motion.a
            href="tel:+48226219080"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.45 }}
            className="pointer-events-auto bg-brand-pitch/95 backdrop-blur-md border border-brand-gold/20 text-white px-4 py-3 rounded-lg shadow-2xl max-w-xs flex items-center gap-3 transition-colors duration-300 hover:border-brand-gold"
          >
            <div className="w-9 h-9 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
              <PhoneCall className="w-4 h-4" />
            </div>
            <div>
              <p className="font-serif text-sm font-semibold text-stone-100 leading-snug">VIP Concierge</p>
              <p className="font-sans text-[10px] text-stone-300 mt-0.5 leading-snug">
                Szybki telefon: <strong>+48 22 621 90 80</strong>
              </p>
            </div>
          </motion.a>
        </div>

      </main>

      {/* FOOTER & CREDENTIALS */}
      <Footer />

    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AdminProvider>
        <AppContent />
      </AdminProvider>
    </MotionConfig>
  );
}

