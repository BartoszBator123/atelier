import { useState, useEffect, FormEvent } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { Calendar, Search, Filter, Phone, Mail, Clock, Check, X, Trash2, CalendarCheck, Edit3, Save, Sparkles, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DashboardAppointment } from '../../types';

export default function DashboardAppointments() {
  const { appointments, updateAppointmentStatus, deleteAppointment, updateAppointment } = useAdmin();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [serviceFilter, setServiceFilter] = useState('ALL');

  // Edit states
  const [selectedApp, setSelectedApp] = useState<DashboardAppointment | null>(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editServiceType, setEditServiceType] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editTime, setEditTime] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editStatus, setEditStatus] = useState('');
  const [editError, setEditError] = useState('');

  // Lock body scroll and close on Escape when modal is active
  useEffect(() => {
    if (!selectedApp) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedApp(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedApp]);

  const handleOpenEditModal = (app: DashboardAppointment) => {
    setEditError('');
    setSelectedApp(app);
    setEditName(app.name);
    setEditEmail(app.email || '');
    setEditPhone(app.phone || '');
    setEditServiceType(app.serviceType);
    setEditDate(app.preferredDate);
    setEditTime(app.preferredTime);
    setEditNotes(app.notes || '');
    setEditStatus(app.status);
  };

  const handleSaveEdit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedApp) return;
    if (!editName.trim() || !editDate || !editTime) {
      setEditError('Uzupełnij wymagane pola: Dane Gościa, Datę oraz Godzinę konsultacji.');
      return;
    }

    setEditError('');
    updateAppointment(selectedApp.id, {
      name: editName.trim(),
      email: editEmail.trim(),
      phone: editPhone.trim(),
      serviceType: editServiceType,
      preferredDate: editDate,
      preferredTime: editTime,
      notes: editNotes.trim(),
      status: editStatus,
    });

    setSelectedApp(null);
  };


  const getServiceLabel = (type: string) => {
    const map: Record<string, string> = {
      bespoke: 'Szycie Bespoke',
      upcycling: 'Poprawki Premium',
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
    const labelMap: Record<string, string> = {
      Pending: 'Oczekuje',
      Confirmed: 'Zatwierdzona',
      Canceled: 'Anulowana'
    };
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-sm text-xs font-mono tracking-wider uppercase border font-medium ${map[status] || 'bg-gray-100 text-gray-800'}`}>
        {labelMap[status] || status}
      </span>
    );
  };

  const filteredAppointments = appointments.filter(app => {
    const matchesSearch = 
      app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.phone.includes(searchTerm) ||
      (app.notes && app.notes.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'ALL' || app.status === statusFilter;
    const matchesService = serviceFilter === 'ALL' || app.serviceType === serviceFilter;

    return matchesSearch && matchesStatus && matchesService;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-100 pb-5">
        <div>
          <p className="font-mono text-[9px] text-brand-gold tracking-widest uppercase">REZERWACJE</p>
          <h2 className="font-serif text-2xl font-normal text-brand-pitch">Kalendarz Konsultacji</h2>
          <p className="font-sans text-xs text-stone-500 mt-1">Zatwierdzaj przymiarki i terminy konsultacyjne oraz kontroluj uwagi spływające od gości.</p>
        </div>
        <div className="flex items-center gap-2 bg-brand-gold/10 px-4 py-2.5 rounded-sm text-[11px] font-mono text-brand-gold">
          <CalendarCheck className="w-4 h-4" />
          <span>REZERWACJE RAZEM: {appointments.length}</span>
        </div>
      </div>

      {/* Search and Filters bar */}
      <div className="bg-white border border-brand-pitch/5 p-4 rounded-sm grid grid-cols-1 md:grid-cols-12 gap-3.5 shadow-xs">
        {/* Search */}
        <div className="relative md:col-span-6">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Szukaj po nazwisku, mailu, telefonie, uwagach..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#faf9f6] text-xs text-brand-pitch rounded-sm border border-brand-pitch/10 focus:outline-none focus:border-brand-gold"
          />
        </div>

        {/* Service type filter */}
        <div className="relative md:col-span-3">
          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="w-full px-3 py-2 bg-[#faf9f6]/95 text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none"
          >
            <option value="ALL">Wszystkie usługi</option>
            <option value="bespoke">Bespoke Tailoring</option>
            <option value="upcycling">Premium Upcycling</option>
            <option value="business">Szafa Biznesowa Capsule</option>
            <option value="konsultacja">Konsultacja wizerunkowa</option>
          </select>
        </div>

        {/* Status filter */}
        <div className="relative md:col-span-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 bg-[#faf9f6]/95 text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none"
          >
            <option value="ALL">Statusy (Wszystkie)</option>
            <option value="Pending">Oczekujące</option>
            <option value="Confirmed">Zatwierdzone</option>
            <option value="Canceled">Anulowane</option>
          </select>
        </div>
      </div>

      {/* Main Table or Grid of cards for responsive view */}
      <div className="bg-white border border-brand-pitch/5 rounded-sm overflow-hidden shadow-xs">
        {filteredAppointments.length === 0 ? (
          <div className="text-center py-16 text-stone-400 font-sans text-xs">
            Nie odnaleziono rezerwacji spełniających kryteria wyszukiwania.
          </div>
        ) : (
          <div className="overflow-x-auto">
            {/* Desktop Table View */}
            <table className="min-w-full divide-y divide-stone-100 hidden md:table">
              <thead className="bg-[#FAF8F5]">
                <tr>
                  <th scope="col" className="px-6 py-3.5 text-left font-mono text-[9px] tracking-widest text-stone-500 uppercase font-semibold">Dane gościa / Id</th>
                  <th scope="col" className="px-6 py-3.5 text-left font-mono text-[9px] tracking-widest text-stone-500 uppercase font-semibold">Termin konsultacji</th>
                  <th scope="col" className="px-6 py-3.5 text-left font-mono text-[9px] tracking-widest text-stone-500 uppercase font-semibold">Usługa / Cel</th>
                  <th scope="col" className="px-6 py-3.5 text-left font-mono text-[9px] tracking-widest text-stone-500 uppercase font-semibold">Status</th>
                  <th scope="col" className="px-6 py-3.5 text-left font-mono text-[9px] tracking-widest text-stone-500 uppercase font-semibold">Notatki krawieckie</th>
                  <th scope="col" className="px-6 py-3.5 text-right font-mono text-[9px] tracking-widest text-stone-500 uppercase font-semibold">Akcje</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-700 bg-white">
                {filteredAppointments.map((app) => (
                  <tr key={app.id} className="hover:bg-amber-500/[0.01] transition-colors">
                    {/* Guest info */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="font-serif text-sm font-semibold text-brand-pitch">{app.name}</span>
                        <span className="font-mono text-[9px] text-stone-400 mt-0.5">{app.id}</span>
                        <div className="flex gap-2.5 items-center mt-1.5 text-[10px] text-stone-500 font-sans">
                          <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-brand-gold" /> {app.phone}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-brand-gold" /> {app.email}</span>
                        </div>
                      </div>
                    </td>

                    {/* DateTime */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="font-sans text-xs text-brand-pitch font-medium">{app.preferredDate}</span>
                        <span className="font-mono text-[10px] text-stone-500 mt-0.5 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#a47e3c]" /> {app.preferredTime}
                        </span>
                      </div>
                    </td>

                    {/* Service */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-sans text-xs text-brand-pitch font-medium bg-[#FAF8F5] border border-brand-pitch/5 px-2.5 py-1 rounded-sm">
                        {getServiceLabel(app.serviceType)}
                      </span>
                    </td>

                    {/* Status badge */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(app.status)}
                    </td>

                    {/* Notes */}
                    <td className="px-6 py-4 max-w-xs">
                      <p className="font-sans text-[11px] text-stone-500 line-clamp-2 leading-relaxed" title={app.notes}>
                        {app.notes || 'Brak uwag w konfiguracji.'}
                      </p>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 whitespace-nowrap text-right text-xs">
                      <div className="flex items-center justify-end gap-2 text-xs">
                        {/* Szczegóły button */}
                        <button
                          onClick={() => handleOpenEditModal(app)}
                          className="px-2.5 py-1.5 bg-brand-gold/10 hover:bg-brand-gold hover:text-brand-pitch border border-brand-gold/25 text-brand-pitch font-mono text-[9px] tracking-widest uppercase transition-colors rounded-sm cursor-pointer inline-flex items-center gap-1 font-semibold"
                          title="Podgląd i pełna edycja"
                        >
                          <Edit3 className="w-3 h-3 text-[#a47e3c]" />
                          SZCZEGÓŁY
                        </button>

                        {app.status === 'Pending' && (
                          <button
                            onClick={() => updateAppointmentStatus(app.id, 'Confirmed')}
                            className="w-7 h-7 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 hover:bg-emerald-500 hover:text-white flex items-center justify-center rounded-sm transition-all shadow-xs cursor-pointer"
                            title="Zatwierdź rezerwację"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {app.status !== 'Canceled' && (
                          <button
                            onClick={() => updateAppointmentStatus(app.id, 'Canceled')}
                            className="w-7 h-7 bg-red-500/10 border border-red-500/20 text-red-700 hover:bg-red-50 hover:text-white flex items-center justify-center rounded-sm transition-all shadow-xs cursor-pointer"
                            title="Anuluj rezerwację"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          onClick={() => deleteAppointment(app.id)}
                          className="w-7 h-7 bg-stone-100 border border-stone-200 text-stone-700 hover:bg-red-600 hover:text-white hover:border-red-600 flex items-center justify-center rounded-sm transition-all shadow-xs cursor-pointer"
                          title="Skasuj rekord"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile Cards View */}
            <div className="table md:hidden w-full divide-y divide-stone-100 px-4 py-2 bg-white">
              {filteredAppointments.map((app) => (
                <div key={app.id} className="py-4 space-y-3.5">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-serif text-base font-semibold text-brand-pitch">{app.name}</h4>
                      <p className="font-mono text-[9px] text-stone-400 mt-0.5">{app.id}</p>
                    </div>
                    {getStatusBadge(app.status)}
                  </div>

                  <div className="bg-[#FAF8F5] p-3 rounded-sm space-y-2 text-xs font-sans">
                    <p className="flex items-center gap-1.5 text-stone-600">
                      <Clock className="w-3.5 h-3.5 text-brand-gold" />
                      <span>{app.preferredDate} o godz. {app.preferredTime}</span>
                    </p>
                    <p className="text-stone-700">
                      <strong>Usługa:</strong> {getServiceLabel(app.serviceType)}
                    </p>
                    {app.notes && (
                      <p className="text-stone-500 italic text-[11px] leading-relaxed border-l-2 border-brand-gold/30 pl-2">
                        "{app.notes}"
                      </p>
                    )}
                  </div>

                  <div className="flex gap-4 items-center text-[11px] text-stone-500">
                    <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-brand-gold" /> {app.phone}</span>
                    <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-brand-gold text-ellipsis overflow-hidden" /> {app.email}</span>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      onClick={() => handleOpenEditModal(app)}
                      className="flex-1 py-2 bg-brand-gold/15 hover:bg-brand-gold text-brand-pitch border border-brand-gold/25 font-sans text-[10px] font-semibold tracking-wider uppercase rounded-sm cursor-pointer text-center flex items-center justify-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      SZCZEGÓŁY i EDYCJA
                    </button>
                    <button
                      onClick={() => deleteAppointment(app.id)}
                      className="p-2 bg-red-50 text-red-600 border border-red-100 rounded-sm cursor-pointer hover:bg-red-600 hover:text-white"
                      title="Skasuj"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* View & Edit Modal for Appointments */}
      <AnimatePresence>
        {selectedApp && (
          <div className="fixed inset-0 bg-brand-pitch/80 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-brand-cream border border-brand-gold/30 rounded-sm w-full max-w-2xl overflow-hidden shadow-2xl my-8 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-brand-pitch text-brand-cream p-6 border-b border-brand-gold/20 flex justify-between items-center">
                <div>
                  <span className="font-mono text-[9px] text-brand-gold tracking-widest uppercase font-semibold">SZCZEGÓŁY KONSULTACJI</span>
                  <h3 className="font-serif text-lg font-normal tracking-wide text-white mt-1">Rezerwacja {selectedApp.id}</h3>
                </div>
                <button
                  onClick={() => setSelectedApp(null)}
                  className="text-stone-400 hover:text-brand-gold transition-colors p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Form Content */}
              <form onSubmit={handleSaveEdit} className="p-6 md:p-8 space-y-6">
                {editError && (
                  <div className="bg-red-50 border-l-2 border-red-500 p-3 rounded-sm text-xs text-red-700 font-sans">
                    {editError}
                  </div>
                )}
                
                {/* Visual booking card */}
                <div className="p-4 bg-brand-gold/5 border border-brand-gold/10 rounded-sm flex items-center gap-3.5 mb-2">
                  <div className="w-10 h-10 rounded-full bg-brand-pitch flex items-center justify-center text-brand-gold font-serif text-lg font-semibold border border-brand-gold/20 shrink-0">
                    {editName ? editName.charAt(0).toUpperCase() : 'G'}
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-brand-pitch">{editName || 'Rezerwacja Gościnna'}</h4>
                    <p className="font-sans text-[11px] text-stone-500">Złożono w systemie sarto: {selectedApp.createdAt}</p>
                  </div>
                </div>

                {/* Section 1: Klient i kontakt */}
                <div className="space-y-4">
                  <h4 className="font-mono text-[10px] tracking-widest text-[#a47e3c] font-semibold uppercase border-b border-stone-100 pb-1.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
                    Dane kontaktowe klienta
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Imię i nazwisko *</label>
                      <input
                        type="text"
                        required
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full px-4 py-2 bg-white text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Adres E-mail</label>
                      <input
                        type="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        className="w-full px-4 py-2 bg-white text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Telefon kontaktowy</label>
                      <input
                        type="tel"
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        className="w-full px-4 py-2 bg-white text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2: Termin i rodzaj usługi */}
                <div className="space-y-4">
                  <h4 className="font-mono text-[10px] tracking-widest text-[#a47e3c] font-semibold uppercase border-b border-stone-100 pb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                    Terminacja & Rodzaj Konsultacji
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Data konsultacji *</label>
                      <input
                        type="date"
                        required
                        value={editDate}
                        onChange={(e) => setEditDate(e.target.value)}
                        className="w-full px-4 py-2 bg-white text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Godzina konsultacji *</label>
                      <input
                        type="time"
                        required
                        value={editTime}
                        onChange={(e) => setEditTime(e.target.value)}
                        className="w-full px-4 py-2 bg-white text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Rodzaj Prawidłowego Pakietu *</label>
                      <select
                        value={editServiceType}
                        onChange={(e) => setEditServiceType(e.target.value)}
                        className="w-full py-2 px-3 bg-white text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold font-sans font-medium"
                      >
                        <option value="bespoke">Szycie Bespoke</option>
                        <option value="upcycling">Poprawki Premium</option>
                        <option value="business">Szafa Biznesowa</option>
                        <option value="konsultacja">Konsultacja geometryczna</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section 3: Status i Wymagania gościa */}
                <div className="space-y-4">
                  <h4 className="font-mono text-[10px] tracking-widest text-[#a47e3c] font-semibold uppercase border-b border-stone-100 pb-1.5 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-brand-gold" />
                    Wymagania, Uwagi gościa & Status prawny
                  </h4>

                  <div>
                    <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Notatki krawieckie / Wymiary / Wymagania klienta</label>
                    <textarea
                      rows={2}
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      className="w-full px-4 py-2 px-4 bg-white text-xs text-brand-pitch border border-[#e2e2e0] rounded-sm focus:outline-none focus:border-brand-gold resize-none leading-relaxed"
                      placeholder="Wprowadź uwagi zebrane podczas rozmowy..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold font-semibold font-semibold">Status Rezerwacji (Lista Wyboru)</label>
                      <select
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value)}
                        className="w-full px-3 py-2 bg-white text-xs text-brand-pitch border border-[#e2e2e0] rounded-sm focus:outline-none focus:border-brand-gold font-mono uppercase tracking-wide font-semibold"
                      >
                        <option value="Pending">Oczekuje (Pending)</option>
                        <option value="Confirmed">Zatwierdzona (Confirmed)</option>
                        <option value="Canceled">Anulowana (Canceled)</option>
                      </select>
                    </div>

                    {/* Quick status button badges */}
                    <div>
                      <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-2 font-semibold">Szybki etap akceptacji:</label>
                      <div className="flex gap-1.5">
                        {[
                          { val: 'Pending', label: 'Czekaj', style: 'border-[#a47e3c] text-[#a47e3c] bg-stone-100' },
                          { val: 'Confirmed', label: 'Zatwierdź', style: 'border-emerald-600 text-emerald-600' },
                          { val: 'Canceled', label: 'Anuluj', style: 'border-red-600 text-red-600' }
                        ].map((item) => {
                          const isSelected = editStatus === item.val;
                          return (
                            <button
                              type="button"
                              key={item.val}
                              onClick={() => setEditStatus(item.val)}
                              className={`flex-1 py-1.5 px-2 border rounded-sm font-mono text-[9px] tracking-widest uppercase transition-all cursor-pointer text-center ${
                                isSelected
                                  ? 'bg-brand-pitch border-brand-pitch text-white font-bold ring-2 ring-brand-gold/30 scale-105 shadow-md'
                                  : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-600 font-medium'
                              }`}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom buttons inside modal */}
                <div className="pt-5 border-t border-stone-100 flex items-center justify-end gap-3 bg-brand-cream/40 -mx-6 -mb-6 p-6">
                  <button
                    type="button"
                    onClick={() => setSelectedApp(null)}
                    className="font-sans text-[10px] font-bold tracking-widest uppercase px-6 py-3.5 bg-zinc-200 hover:bg-zinc-300 text-zinc-700 rounded-sm transition-colors cursor-pointer"
                  >
                    Anuluj
                  </button>
                  <button
                    type="submit"
                    className="font-sans text-[10px] font-bold tracking-widest uppercase px-8 py-3.5 bg-brand-pitch hover:bg-brand-pitch/90 text-brand-cream rounded-sm transition-colors cursor-pointer flex items-center gap-2 shadow"
                  >
                    <Save className="w-4 h-4 text-brand-gold" />
                    ZAPISZ REZERWACJĘ
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
