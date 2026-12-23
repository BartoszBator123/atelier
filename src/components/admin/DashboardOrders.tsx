import { useState, useEffect, FormEvent } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { Search, Plus, Filter, Compass, Check, Trash2, X, Sparkles, Landmark, Calendar, Edit3, Eye, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DashboardOrder } from '../../types';

export default function DashboardOrders() {
  const { orders, addOrder, updateOrderStatus, deleteOrder, updateOrder } = useAdmin();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [isAddOpen, setIsAddOpen] = useState(false);

  // New order inputs
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [garmentType, setGarmentType] = useState('Trzyczęściowy Garnitur Bespoke');
  const [fabric, setFabric] = useState('');
  const [price, setPrice] = useState('5500');
  const [status, setStatus] = useState('Pomiar');
  const [estCompletion, setEstCompletion] = useState('');

  // Edit order modal inputs
  const [selectedOrder, setSelectedOrder] = useState<DashboardOrder | null>(null);
  const [editClientName, setEditClientName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editGarmentType, setEditGarmentType] = useState('');
  const [editFabric, setEditFabric] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editStatus, setEditStatus] = useState('');
  const [editEstCompletion, setEditEstCompletion] = useState('');
  const [createError, setCreateError] = useState('');
  const [editError, setEditError] = useState('');

  // Lock body scroll and close on Escape when modal is active
  useEffect(() => {
    if (!selectedOrder) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedOrder(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedOrder]);

  const handleOpenEditModal = (ord: DashboardOrder) => {
    setEditError('');
    setSelectedOrder(ord);
    setEditClientName(ord.clientName);
    setEditEmail(ord.email || '');
    setEditPhone(ord.phone || '');
    setEditGarmentType(ord.garmentType);
    setEditFabric(ord.fabric);
    setEditPrice(String(ord.price));
    setEditStatus(ord.status);
    setEditEstCompletion(ord.estimatedCompletion);
  };

  const handleSaveEdit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;
    if (!editClientName.trim() || !editFabric.trim() || !editEstCompletion) {
      setEditError('Wypełnij kluczowe parametry: Imię Klienta, wybraną tkaninę i datę odbioru.');
      return;
    }

    setEditError('');
    updateOrder(selectedOrder.id, {
      clientName: editClientName.trim(),
      email: editEmail.trim(),
      phone: editPhone.trim(),
      garmentType: editGarmentType.trim(),
      fabric: editFabric.trim(),
      price: Number(editPrice) || selectedOrder.price,
      status: editStatus,
      estimatedCompletion: editEstCompletion,
    });

    setSelectedOrder(null);
  };

  const handleCreateOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !fabric.trim() || !estCompletion) {
      setCreateError('Wypełnij kluczowe parametry: Imię Klienta, wybraną tkaninę i datę odbioru.');
      return;
    }

    setCreateError('');
    addOrder({
      clientName,
      email,
      phone,
      garmentType,
      fabric,
      price: Number(price) || 3000,
      status,
      estimatedCompletion: estCompletion,
    });

    // Reset fields
    setClientName('');
    setEmail('');
    setPhone('');
    setFabric('');
    setPrice('5500');
    setStatus('Pomiar');
    setEstCompletion('');
    setIsAddOpen(false);
  };

  const statusList = ['Pomiar', 'Konstrukcja', 'Przymiarka', 'Wykończenie', 'Gotowy'];


  const filteredOrders = orders.filter(ord => {
    const matchesSearch = 
      ord.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ord.garmentType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ord.fabric.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ord.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || ord.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const formatRevenue = (num: number) => {
    return new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN', minimumFractionDigits: 0 }).format(num);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-100 pb-5">
        <div>
          <p className="font-mono text-[9px] text-brand-gold tracking-widest uppercase">ARTYZM W PROCESIE</p>
          <h2 className="font-serif text-2xl font-normal text-brand-pitch">Księga Zamówień Krawieckich</h2>
          <p className="font-sans text-xs text-stone-500 mt-1">Ustalaj statusy rzeźbienia garniturów i sukni na poszczególnych etapach rzemiosła haute couture.</p>
        </div>
        <button
          onClick={() => setIsAddOpen(!isAddOpen)}
          className="font-sans text-xs font-semibold tracking-widest uppercase px-5 py-3 bg-brand-pitch text-brand-cream hover:bg-brand-pitch/95 rounded-sm flex items-center gap-2 transition-all cursor-pointer shadow-md inline-flex self-start md:self-auto"
        >
          {isAddOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {isAddOpen ? 'ZAMKNIJ REJESTRATOR' : 'REJESTRUJ NOWE DZIEŁO'}
        </button>
      </div>

      {/* Manual Add Order Form */}
      <AnimatePresence>
        {isAddOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleCreateOrder} className="bg-white border border-brand-gold/25 p-6 md:p-8 rounded-sm gap-6 flex flex-col shadow-lg">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#a47e3c] uppercase border-b border-stone-100 pb-3">
                <Sparkles className="w-4 h-4 text-brand-gold" />
                <span>Ręczne księgowanie nowego zlecenia su misura</span>
              </div>
              {createError && (
                <div className="bg-red-50 border-l-2 border-red-500 p-3 rounded-sm text-xs text-red-700 font-sans">
                  {createError}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Client Name */}
                <div>
                  <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Klient *</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-4 py-2 bg-[#faf9f6] text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold"
                    placeholder="Wpisz imię i nazwisko"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold font-semibold">E-mail</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 bg-[#faf9f6] text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold"
                    placeholder="kontakt@premium.pl"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Telefon</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2 bg-[#faf9f6] text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold"
                    placeholder="+48 000 000 000"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Garment type */}
                <div>
                  <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Rodzaj Odzieży</label>
                  <select
                    value={garmentType}
                    onChange={(e) => setGarmentType(e.target.value)}
                    className="w-full px-3 py-2 bg-[#faf9f6]/95 text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none"
                  >
                    <option value="Trzyczęściowy Garnitur Ślubny">Trzyczęściowy Garnitur Ślubny</option>
                    <option value="Sartorialny Dwurzędowy Płaszcz Polo">Sartorialny Dwurzędowy Płaszcz Polo</option>
                    <option value="Jedwabna Suknia Smokingowa Evening">Jedwabna Suknia Smokingowa Evening</option>
                    <option value="Wełniany Blazer Sportowy Classic">Wełniany Blazer Sportowy Classic</option>
                    <option value="Dopasowana Szafa Kapsułowa (Capsule)">Dopasowana Szafa Kapsułowa (Capsule)</option>
                  </select>
                </div>

                {/* Fabric selected */}
                <div>
                  <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Tkanina z Próbnika *</label>
                  <input
                    type="text"
                    required
                    value={fabric}
                    onChange={(e) => setFabric(e.target.value)}
                    className="w-full px-4 py-2 bg-[#faf9f6] text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold"
                    placeholder="np. Wełna Loro Piana Super 150s"
                  />
                </div>

                {/* Price (Budzet) */}
                <div>
                  <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Wycena Kontraktowa (PLN) *</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-4 py-2 bg-[#faf9f6] text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Initial Status */}
                <div>
                  <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Początkowy status pracy</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-3 py-2 bg-[#faf9f6]/95 text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none"
                  >
                    {statusList.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                {/* Est Completion */}
                <div>
                  <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Estymowany Termin Odbioru *</label>
                  <input
                    type="date"
                    required
                    value={estCompletion}
                    onChange={(e) => setEstCompletion(e.target.value)}
                    className="w-full px-4 py-2 bg-[#faf9f6] text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-brand-gold hover:bg-brand-gold/90 text-brand-pitch font-mono text-xs font-semibold tracking-widest uppercase transition-colors rounded-sm cursor-pointer shadow-md text-center mt-3"
              >
                AUTORYZUJ I ZAKSIĘGUJ W BAZIE
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Query filters */}
      <div className="bg-white border border-brand-pitch/5 p-4 rounded-sm grid grid-cols-1 md:grid-cols-12 gap-3.5 shadow-xs">
        <div className="relative md:col-span-8">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Szukaj po nazwisku klienta, rodzaju tkaniny, fasonie ubioru, rzemieślniczym kodzie..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#faf9f6] text-xs text-brand-pitch rounded-sm border border-brand-pitch/10 focus:outline-none focus:border-brand-gold"
          />
        </div>

        <div className="relative md:col-span-4">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 bg-[#faf9f6]/95 text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none"
          >
            <option value="ALL">Wszystkie statusy krawieckie</option>
            {statusList.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Table view */}
      <div className="bg-white border border-brand-pitch/5 rounded-sm overflow-hidden shadow-xs">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-16 text-stone-400 font-sans text-xs">
            Brak skatalogowanych ubrań spełniających podane kryteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            {/* Desktop Table */}
            <table className="min-w-full divide-y divide-stone-100 hidden md:table">
              <thead className="bg-[#FAF8F5]">
                <tr>
                  <th className="px-6 py-3.5 text-left font-mono text-[9px] tracking-widest text-stone-500 uppercase font-semibold">Sygnatura / Klient</th>
                  <th className="px-6 py-3.5 text-left font-mono text-[9px] tracking-widest text-stone-500 uppercase font-semibold">Sartorialny Fason</th>
                  <th className="px-6 py-3.5 text-left font-mono text-[9px] tracking-widest text-stone-500 uppercase font-semibold">Surowiec wełniany</th>
                  <th className="px-6 py-3.5 text-left font-mono text-[9px] tracking-widest text-stone-500 uppercase font-semibold">Wart. Kontraktu</th>
                  <th className="px-6 py-3.5 text-left font-mono text-[9px] tracking-widest text-stone-500 uppercase font-semibold">Termin odbioru</th>
                  <th className="px-6 py-3.5 text-left font-mono text-[9px] tracking-widest text-stone-500 uppercase font-semibold">Krok Rzemieślniczy</th>
                  <th className="px-6 py-3.5 text-right font-mono text-[9px] tracking-widest text-stone-500 uppercase font-semibold">Zarządzaj</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-700 bg-white">
                {filteredOrders.map(ord => (
                  <tr key={ord.id} className="hover:bg-amber-500/[0.01] transition-colors">
                    {/* ID and Client Name */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="font-serif text-sm font-semibold text-brand-pitch">{ord.clientName}</span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="font-mono text-[9px] text-[#a47e3c] bg-stone-100 px-1.5 rounded-sm font-semibold">{ord.id}</span>
                          {ord.phone && <span className="text-[10px] text-stone-400 font-sans">{ord.phone}</span>}
                        </div>
                      </div>
                    </td>

                    {/* Garment type */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-sans text-xs text-brand-pitch font-medium">{ord.garmentType}</span>
                    </td>

                    {/* Fabric details */}
                    <td className="px-6 py-4">
                      <span className="font-sans text-xs text-stone-600 line-clamp-1 italic" title={ord.fabric}>{ord.fabric}</span>
                    </td>

                    {/* Price with Landmark style */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-serif text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-100 rounded-sm flex items-center gap-1 w-max">
                        <Landmark className="w-3 h-3 shrink-0" />
                        {formatRevenue(ord.price)}
                      </span>
                    </td>

                    {/* Estimated Completion date */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-sans text-xs text-stone-500 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                        {ord.estimatedCompletion}
                      </span>
                    </td>

                    {/* Milestone State Selector dropdown */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={ord.status}
                        onChange={(e) => updateOrderStatus(ord.id, e.target.value)}
                        className={`text-xs py-1 px-2.5 rounded-sm border font-mono tracking-wide uppercase font-semibold focus:outline-none focus:ring-0 ${
                          ord.status === 'Gotowy' || ord.status === 'Gotowe'
                            ? 'bg-emerald-100 border-emerald-200 text-emerald-800'
                            : (ord.status === 'Wykończenie' || ord.status === 'Do przymiarki' || ord.status === 'W trakcie' ? 'bg-amber-100 border-amber-200 text-amber-800' : 'bg-brand-gold/15 border-brand-gold/25 text-[#a47e3c]')
                        }`}
                      >
                        {['Pomiar', 'Konstrukcja', 'Przymiarka', 'Wykończenie', 'Gotowy', 'Nowe', 'W trakcie', 'Do przymiarki', 'Gotowe', 'Odebrane'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>

                    {/* Actions button */}
                    <td className="px-6 py-4 whitespace-nowrap text-right text-xs">
                      <div className="flex items-center justify-end gap-2 text-xs">
                        <button
                          onClick={() => handleOpenEditModal(ord)}
                          className="px-3 py-1.5 bg-brand-gold/10 hover:bg-brand-gold hover:text-brand-pitch border border-brand-gold/25 text-brand-pitch font-mono text-[9px] tracking-widest uppercase transition-colors rounded-sm cursor-pointer inline-flex items-center gap-1 font-semibold"
                          title="Podgląd i modyfikacja"
                        >
                          <Edit3 className="w-3 h-3 text-[#a47e3c]" />
                          SZCZEGÓŁY
                        </button>
                        <button
                          onClick={() => deleteOrder(ord.id)}
                          className="w-7 h-7 bg-stone-100 border border-stone-200 text-stone-700 hover:bg-red-600 hover:text-white hover:border-red-600 flex items-center justify-center rounded-sm transition-all shadow-xs cursor-pointer"
                          title="Usuń ubiór z kartoteki"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile View of Orders */}
            <div className="table md:hidden w-full divide-y divide-stone-100 px-4 py-2 bg-white">
              {filteredOrders.map(ord => (
                <div key={ord.id} className="py-4 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-serif text-base font-semibold text-brand-pitch">{ord.clientName}</h4>
                      <p className="font-mono text-[9px] text-[#a47e3c] mt-0.5">Sygnatura: {ord.id}</p>
                    </div>
                    <span className="font-serif text-sm font-semibold text-emerald-700">{formatRevenue(ord.price)}</span>
                  </div>

                  <div className="bg-[#FAF8F5] p-3 rounded-sm text-xs font-sans space-y-1.5 text-stone-700">
                    <p><strong>Fason:</strong> {ord.garmentType}</p>
                    <p className="italic text-stone-500"><strong>Zast. wełna:</strong> {ord.fabric}</p>
                    <p className="flex items-center gap-1 text-[11px] text-stone-500 pt-1">
                      <Calendar className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      Termin: {ord.estimatedCompletion}
                    </p>
                    <p className="text-[11px] font-mono font-semibold uppercase text-brand-gold">
                      Status: {ord.status}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      onClick={() => handleOpenEditModal(ord)}
                      className="flex-1 py-2 bg-brand-gold/15 hover:bg-brand-gold text-brand-pitch border border-brand-gold/25 font-sans text-[10px] font-semibold tracking-wider uppercase rounded-sm cursor-pointer text-center flex items-center justify-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      SZCZEGÓŁY i EDYCJA
                    </button>
                    <button
                      onClick={() => deleteOrder(ord.id)}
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

      {/* View & Edit Modal for Orders */}
      <AnimatePresence>
        {selectedOrder && (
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
                  <span className="font-mono text-[9px] text-brand-gold tracking-widest uppercase font-semibold">SZCZEGÓŁY UBIORU</span>
                  <h3 className="font-serif text-lg font-normal tracking-wide text-white mt-1">Zlecenie {selectedOrder.id}</h3>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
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
                
                {/* Visual client identifier card */}
                <div className="p-4 bg-brand-gold/5 border border-brand-gold/10 rounded-sm flex items-center gap-3.5 mb-2">
                  <div className="w-10 h-10 rounded-full bg-brand-pitch flex items-center justify-center text-brand-gold font-serif text-lg font-semibold border border-brand-gold/20 shrink-0">
                    {editClientName ? editClientName.charAt(0).toUpperCase() : 'C'}
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-brand-pitch">{editClientName || 'Nowy Kontrakt'}</h4>
                    <p className="font-sans text-[11px] text-stone-500">Zarejestrowano w Atelier sarto: {selectedOrder.createdAt}</p>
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
                      <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Nazwisko Klienta *</label>
                      <input
                        type="text"
                        required
                        value={editClientName}
                        onChange={(e) => setEditClientName(e.target.value)}
                        className="w-full px-4 py-2 bg-white text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold font-semibold">Adres E-mail</label>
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

                {/* Section 2: Specyfikacje sartorialne */}
                <div className="space-y-4">
                  <h4 className="font-mono text-[10px] tracking-widest text-[#a47e3c] font-semibold uppercase border-b border-stone-100 pb-1.5 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-brand-gold" />
                    Opis zlecenia & Specyfikacje konstrukcyjne
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                      <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Rodzaj Odzieży (Fason) *</label>
                      <input
                        type="text"
                        required
                        value={editGarmentType}
                        onChange={(e) => setEditGarmentType(e.target.value)}
                        className="w-full px-4 py-2 bg-white text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Cena Kontraktowa (PLN) *</label>
                      <input
                        type="number"
                        required
                        value={editPrice}
                        onChange={(e) => setEditPrice(e.target.value)}
                        className="w-full px-4 py-2 bg-white text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold">Tkanina wełniana / Podszewka / Guziki *</label>
                    <textarea
                      required
                      rows={2}
                      value={editFabric}
                      onChange={(e) => setEditFabric(e.target.value)}
                      className="w-full px-4 py-2 bg-white text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold resize-none leading-relaxed"
                      placeholder="np. Szafirowa Flisowa Wełna Hollands & Sherry"
                    />
                  </div>
                </div>

                {/* Section 3: Status i planowany termin */}
                <div className="space-y-4">
                  <h4 className="font-mono text-[10px] tracking-widest text-[#a47e3c] font-semibold uppercase border-b border-stone-100 pb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                    Etap rzemiosła & Szacowany odbiór dziania
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold font-semibold">Termin Odbioru (Edytowalny)</label>
                      <input
                        type="date"
                        required
                        value={editEstCompletion}
                        onChange={(e) => setEditEstCompletion(e.target.value)}
                        className="w-full px-4 py-2 bg-white text-xs text-brand-pitch border border-brand-pitch/10 rounded-sm focus:outline-none focus:border-brand-gold"
                      />
                    </div>

                    <div>
                      <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-1.5 font-semibold font-semibold">Krok Krawiecki (Główny)</label>
                      <select
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value)}
                        className="w-full px-3 py-2 bg-white text-xs text-brand-pitch border border-[#e2e2e0] rounded-sm focus:outline-none focus:border-brand-gold font-mono font-semibold"
                      >
                        {['Pomiar', 'Konstrukcja', 'Przymiarka', 'Wykończenie', 'Gotowy', 'Nowe', 'W trakcie', 'Do przymiarki', 'Gotowe', 'Odebrane'].map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Immediate clickable badges selector */}
                  <div>
                    <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase block mb-2 font-semibold">
                      Kliknij, aby szybko wybrać status zlecenia:
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Nowe', 'W trakcie', 'Do przymiarki', 'Gotowe', 'Odebrane'].map(st => {
                        const isSelected = editStatus === st;
                        return (
                          <button
                            type="button"
                            key={st}
                            onClick={() => setEditStatus(st)}
                            className={`px-3 py-1.5 rounded-sm border font-mono text-[9px] tracking-widest uppercase transition-all duration-150 cursor-pointer ${
                              isSelected
                                ? 'bg-brand-pitch border-brand-pitch text-white ring-2 ring-brand-gold/30 font-bold scale-105 shadow-md'
                                : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-600 font-medium'
                            }`}
                          >
                            {st}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Submit / Cancel Actions */}
                <div className="pt-5 border-t border-stone-100 flex items-center justify-end gap-3 bg-brand-cream/40 -mx-6 -mb-6 p-6">
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(null)}
                    className="font-sans text-[10px] font-bold tracking-widest uppercase px-6 py-3.5 bg-zinc-200 hover:bg-zinc-300 text-zinc-700 rounded-sm transition-colors cursor-pointer"
                  >
                    Zamknij
                  </button>
                  <button
                    type="submit"
                    className="font-sans text-[10px] font-bold tracking-widest uppercase px-8 py-3.5 bg-brand-pitch hover:bg-brand-pitch/90 text-brand-cream rounded-sm transition-colors cursor-pointer flex items-center gap-2 shadow"
                  >
                    <Save className="w-4 h-4 text-brand-gold" />
                    ZAPISZ ZMIANY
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
