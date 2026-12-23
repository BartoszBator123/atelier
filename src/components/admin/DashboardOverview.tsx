import { useAdmin } from '../../context/AdminContext';
import { Scissors, Calendar, Mail, Landmark, TrendingUp, Clock, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function DashboardOverview({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  const { appointments, orders, messages } = useAdmin();

  // Calculations for stats
  const totalOrders = orders.length;
  const pendingAppointments = appointments.filter(a => a.status === 'Pending').length;
  const unreadMessages = messages.filter(m => !m.isRead).length;
  
  const projectedRevenue = orders
    .filter(o => o.status !== 'Gotowy')
    .reduce((sum, o) => sum + o.price, 0);

  const formatRevenue = (num: number) => {
    return new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN', minimumFractionDigits: 0 }).format(num);
  };

  const stats = [
    {
      id: 'stat-orders',
      name: 'Zamówienia Aktywne',
      value: totalOrders,
      desc: 'Szytych kreacji w toku',
      icon: Scissors,
      color: 'text-brand-gold',
      bgColor: 'bg-brand-gold/5',
      borderColor: 'border-brand-gold/20'
    },
    {
      id: 'stat-appointments',
      name: 'Oczekujące Rezerwacje',
      value: pendingAppointments,
      desc: 'Wymagające zatwierdzenia',
      icon: Calendar,
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/5',
      borderColor: 'border-amber-500/20'
    },
    {
      id: 'stat-messages',
      name: 'Nieprzeczytane Zapytania',
      value: unreadMessages,
      desc: 'Nowe wiadomości klientów',
      icon: Mail,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/5',
      borderColor: 'border-blue-500/20'
    },
    {
      id: 'stat-revenue',
      name: 'Przychód w Procesie',
      value: formatRevenue(projectedRevenue),
      desc: 'Wartość zakontraktowana',
      icon: Landmark,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-500/5',
      borderColor: 'border-emerald-500/20'
    }
  ];

  // Recents list
  const recentAppointments = [...appointments].slice(0, 3);
  const recentOrders = [...orders].slice(0, 3);

  const getServiceLabel = (type: string) => {
    const map: Record<string, string> = {
      bespoke: 'Szycie Bespoke',
      upcycling: 'Poprawka Premium',
      business: 'Szafa Biznesowa',
      konsultacja: 'Konsultacja geometryczna',
    };
    return map[type] || type;
  };

  const getStatusBadge = (status: string) => {
    const map: Record<string, string> = {
      Pending: 'bg-amber-100 text-amber-800 border-amber-200',
      Confirmed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      Canceled: 'bg-red-100 text-red-800 border-red-200',
    };
    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium border ${map[status] || 'bg-gray-100 text-gray-800'}`}>
        {status === 'Pending' ? 'Oczekuje' : status === 'Confirmed' ? 'Zatwierdzona' : 'Anulowana'}
      </span>
    );
  };

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div className="bg-[#FAF8F5] border border-brand-pitch/5 p-6 md:p-8 rounded-sm">
        <h2 className="font-serif text-2xl md:text-3xl font-normal text-brand-pitch">
          Witaj z powrotem, Mistrzu Sartorialny
        </h2>
        <p className="font-sans text-xs text-stone-500 mt-1">
          Oto rzetelny podgląd Twojego Atelier na dzień dzisiejszy. Masz pełną kontrolę nad relacją krawiecką, zamówieniami i kalendarzem spotkań.
        </p>
      </div>

      {/* Grid of cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-brand-pitch/5 p-6 rounded-sm shadow-xs flex flex-col justify-between"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-mono text-[9px] text-stone-400 tracking-wider uppercase">
                    {stat.name}
                  </p>
                  <p className="font-serif text-2xl font-semibold text-brand-pitch mt-2">
                    {stat.value}
                  </p>
                </div>
                <div className={`w-10 h-10 rounded-sm border ${stat.borderColor} ${stat.bgColor} ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <p className="font-sans text-[10px] text-stone-500 mt-4 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-brand-gold" />
                <span>{stat.desc}</span>
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Main split sections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Recent appointments */}
        <div className="lg:col-span-6 bg-white border border-brand-pitch/5 p-6 rounded-sm">
          <div className="flex justify-between items-center pb-4 border-b border-stone-100 mb-6">
            <div>
              <p className="font-mono text-[9px] text-brand-gold tracking-widest uppercase">KALENDARZ</p>
              <h3 className="font-serif text-lg font-medium text-brand-pitch">Najnowsze Rezerwacje</h3>
            </div>
            <button
              onClick={() => setActiveTab('appointments')}
              className="font-sans text-[10px] font-semibold text-[#a47e3c] hover:text-brand-pitch uppercase tracking-wider flex items-center gap-0.5 cursor-pointer"
            >
              Wszystkie <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {recentAppointments.length === 0 ? (
              <p className="text-stone-400 text-xs font-sans text-center py-6">Brak nowych rezerwacji.</p>
            ) : (
              recentAppointments.map((app) => (
                <div key={app.id} className="p-4 bg-[#FAF8F5] border border-brand-pitch/5 rounded-sm flex justify-between items-center gap-4">
                  <div>
                    <h5 className="font-serif text-sm font-medium text-brand-pitch">{app.name}</h5>
                    <div className="flex flex-wrap gap-2 items-center text-[10px] text-stone-500 font-mono mt-1">
                      <span className="text-[#a47e3c] uppercase">{getServiceLabel(app.serviceType)}</span>
                      <span>•</span>
                      <span>{app.preferredDate} o godz. {app.preferredTime}</span>
                    </div>
                  </div>
                  <div className="shrink-0 flex flex-col items-end gap-1.5">
                    {getStatusBadge(app.status)}
                    <span className="font-mono text-[8px] text-stone-400">{app.id}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Tailoring Active Orders */}
        <div className="lg:col-span-6 bg-white border border-brand-pitch/5 p-6 rounded-sm">
          <div className="flex justify-between items-center pb-4 border-b border-stone-100 mb-6">
            <div>
              <p className="font-mono text-[9px] text-brand-gold tracking-widest uppercase">ZAMÓWIENIA W TOKU</p>
              <h3 className="font-serif text-lg font-medium text-brand-pitch">Artyzm w Realizacji</h3>
            </div>
            <button
              onClick={() => setActiveTab('orders')}
              className="font-sans text-[10px] font-semibold text-[#a47e3c] hover:text-brand-pitch uppercase tracking-wider flex items-center gap-0.5 cursor-pointer"
            >
              Zarządzaj <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {recentOrders.length === 0 ? (
              <p className="text-stone-400 text-xs font-sans text-center py-6">Brak aktywnych zamówień.</p>
            ) : (
              recentOrders.map((ord) => (
                <div key={ord.id} className="p-4 bg-[#FAF8F5] border border-brand-pitch/5 rounded-sm flex items-center justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-stone-400 bg-stone-100 px-1.5 py-0.5 rounded uppercase">{ord.id}</span>
                      <h5 className="font-serif text-sm font-medium text-brand-pitch truncate">{ord.clientName}</h5>
                    </div>
                    <p className="font-sans text-xs text-stone-600 mt-1 truncate">{ord.garmentType}</p>
                    <p className="font-sans text-[10px] text-stone-400 mt-0.5 truncate italic">{ord.fabric}</p>
                  </div>
                  
                  <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] tracking-wider uppercase font-mono font-medium border ${
                      ord.status === 'Gotowy'
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        : 'bg-brand-gold/15 text-[#a47e3c] border-brand-gold/30'
                    }`}>
                      {ord.status}
                    </span>
                    <span className="font-serif text-xs font-semibold text-brand-pitch">{formatRevenue(ord.price)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
