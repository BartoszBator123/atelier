import { useState, useEffect } from 'react';
import { useAdmin } from '../../context/AdminContext';
import Login from './Login';
import DashboardOverview from './DashboardOverview';
import DashboardAppointments from './DashboardAppointments';
import DashboardOrders from './DashboardOrders';
import DashboardMessages from './DashboardMessages';
import {
  Scissors,
  LayoutDashboard,
  Calendar,
  Layers,
  Mail,
  LogOut,
  Sparkles,
  Menu,
  X,
  ArrowLeft,
  Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Dashboard() {
  const { isLoggedIn, logout, setViewState, appointments, messages } = useAdmin();
  const [activeTab, setActiveTab] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Auto close mobile menu on tab change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [activeTab]);

  // Secure routing check: if not logged in, render the beautiful login screen.
  if (!isLoggedIn) {
    return <Login />;
  }

  const menuItems = [
    { id: 'overview', name: 'Podsumowanie', icon: LayoutDashboard },
    {
      id: 'appointments',
      name: 'Rezerwacje',
      icon: Calendar,
      badge: appointments.filter(a => a.status === 'Pending').length || undefined
    },
    { id: 'orders', name: 'Zlecenia Krawieckie', icon: Layers },
    {
      id: 'messages',
      name: 'Wiadomości',
      icon: Mail,
      badge: messages.filter(m => !m.isRead).length || undefined
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-brand-pitch flex flex-col md:flex-row font-sans">
      
      {/* 1. Header for Mobile view */}
      <header className="md:hidden bg-brand-pitch text-brand-cream py-4 px-6 border-b border-brand-gold/15 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full border border-brand-gold/40 flex items-center justify-center text-brand-gold">
            <Scissors className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-serif text-sm tracking-widest uppercase font-semibold">Igła & Nitka</h1>
            <p className="text-[8px] text-brand-gold uppercase tracking-[0.2em] -mt-0.5">Admin</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setViewState('public')}
            className="text-[10px] uppercase font-mono tracking-wider font-semibold text-[#a47e3c] hover:text-white"
          >
            Strona
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-stone-300 hover:text-brand-gold focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* 2. Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="fixed inset-0 bg-brand-pitch/98 z-20 md:hidden flex flex-col justify-between p-8"
          >
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <span className="font-serif text-lg tracking-[0.1em] text-brand-cream uppercase font-semibold">PANEL ATELIER</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-stone-400">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center justify-between p-4 rounded-sm border ${
                        activeTab === item.id
                          ? 'border-brand-gold/50 bg-brand-gold/10 text-brand-gold'
                          : 'border-transparent text-stone-300 hover:bg-stone-900/40'
                      }`}
                    >
                      <span className="flex items-center gap-3.5 text-sm font-medium">
                        <Icon className="w-5 h-5 shrink-0" />
                        {item.name}
                      </span>
                      {item.badge && (
                        <span className="bg-brand-gold text-brand-pitch font-mono text-[9px] font-bold px-2 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-stone-800">
              <button
                onClick={() => setViewState('public')}
                className="w-full py-3.5 bg-stone-900 font-sans text-xs tracking-widest text-[#a47e3c] text-center uppercase font-bold"
              >
                Wyjdź do strony głównej
              </button>
              <button
                onClick={logout}
                className="w-full py-3.5 bg-red-950/40 text-red-400 text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" /> Wyloguj panel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Permanent elegant Sidebar for Desktop View */}
      <aside className="hidden md:flex md:w-64 lg:w-72 bg-brand-pitch text-brand-cream flex-col justify-between border-r border-brand-gold/15 sticky top-0 h-screen shrink-0 relative z-10">
        {/* Top brand header */}
        <div className="p-6 lg:p-8">
          <div className="flex items-center gap-3.5 pb-6 border-b border-brand-cream/10">
            <div className="w-10 h-10 border border-brand-gold/40 rounded-full flex items-center justify-center text-brand-gold shadow-lg shrink-0">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif text-base tracking-[0.15em] text-white uppercase font-bold leading-none">
                Igła & Nitka
              </h1>
              <p className="font-mono text-[8px] tracking-[0.3em] text-brand-gold uppercase mt-1">
                Atelier Krawieckie
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="mt-8 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-sm transition-all text-left uppercase tracking-wider font-mono text-[10px] ${
                    activeTab === item.id
                      ? 'bg-brand-gold/10 border-l-2 border-brand-gold text-brand-gold'
                      : 'text-stone-400 hover:bg-stone-900 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    {item.name}
                  </span>
                  {item.badge && (
                    <span className="bg-brand-gold text-brand-pitch font-mono text-[8.5px] font-bold px-2 py-0.5 rounded-sm">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer details */}
        <div className="p-6 lg:p-8 space-y-4 border-t border-brand-cream/10">
          <button
            onClick={() => setViewState('public')}
            className="w-full py-3 border border-brand-gold/20 hover:border-brand-gold hover:bg-brand-gold/5 text-stone-300 hover:text-white font-mono text-[9px] tracking-wider uppercase rounded-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-brand-gold" />
            Powrót do strony
          </button>

          <button
            onClick={logout}
            className="w-full py-3 bg-red-950/20 text-red-400 hover:bg-red-900/20 hover:text-red-300 font-mono text-[9px] tracking-wider uppercase rounded-sm flex items-center justify-center gap-2 transition-all cursor-pointer border border-transparent hover:border-red-500/20"
          >
            <LogOut className="w-3.5 h-3.5" />
            Wyloguj panel
          </button>

          {/* System line */}
          <div className="pt-2 text-center text-[8px] text-stone-600 font-mono tracking-widest">
            SARTORIAL SERVICE V4
          </div>
        </div>
      </aside>

      {/* 4. Main content workspace area */}
      <main className="flex-1 p-6 md:p-8 lg:p-12 overflow-y-auto max-w-7xl mx-auto w-full relative">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-gold/[0.02] rounded-full filter blur-[100px] pointer-events-none" />

        {/* Conditional tab body layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.25 }}
            className="relative z-10"
          >
            {activeTab === 'overview' && <DashboardOverview setActiveTab={setActiveTab} />}
            {activeTab === 'appointments' && <DashboardAppointments />}
            {activeTab === 'orders' && <DashboardOrders />}
            {activeTab === 'messages' && <DashboardMessages />}
          </motion.div>
        </AnimatePresence>
      </main>

    </div>
  );
}
