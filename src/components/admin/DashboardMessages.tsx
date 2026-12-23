import { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { Search, Mail, MailOpen, Trash2, Check, Sparkles, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function DashboardMessages() {
  const { messages, markMessageAsRead, deleteMessage } = useAdmin();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeMessage, setActiveMessage] = useState<string | null>(null);

  const filteredMessages = messages.filter(msg => {
    return (
      msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.message.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const handleReadMessage = (id: string) => {
    markMessageAsRead(id);
    setActiveMessage(id === activeMessage ? null : id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-100 pb-5">
        <div>
          <p className="font-mono text-[9px] text-brand-gold tracking-widest uppercase">ZAPYTANIA</p>
          <h2 className="font-serif text-2xl font-normal text-brand-pitch">Skrzynka Odbiorcza</h2>
          <p className="font-sans text-xs text-stone-500 mt-1">Czytaj zapytania od klientów o próbki wełen, specjalne fasony ślubne oraz konsultacje szyte na miarę.</p>
        </div>
        <div className="flex items-center gap-2 bg-blue-50 px-4 py-2.5 border border-blue-100 text-blue-700 text-[11px] font-mono rounded-sm">
          <Mail className="w-4 h-4" />
          <span>NIEPRZECZYTANE: {messages.filter(m => !m.isRead).length}</span>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white border border-brand-pitch/5 p-4 rounded-sm shadow-xs">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Szukaj po nadawcy, tytule maila, słowach kluczowych (np. jedwab, flanela)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#faf9f6] text-xs text-brand-pitch rounded-sm border border-brand-pitch/10 focus:outline-none focus:border-brand-gold"
          />
        </div>
      </div>

      {/* Message List Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Message List */}
        <div className="lg:col-span-5 bg-white border border-brand-pitch/5 rounded-sm overflow-hidden h-[540px] flex flex-col shadow-xs">
          <div className="bg-[#FAF8F5] px-4 py-3 border-b border-stone-100 font-mono text-[10px] tracking-wider text-stone-500 font-semibold">
            LISTA ZAPYTAŃ ({filteredMessages.length})
          </div>
          
          <div className="divide-y divide-stone-100 overflow-y-auto flex-1">
            {filteredMessages.length === 0 ? (
              <p className="p-8 text-center text-stone-400 text-xs font-sans">Brak wiadomości w skrzynce.</p>
            ) : (
              filteredMessages.map(msg => (
                <div
                  key={msg.id}
                  onClick={() => handleReadMessage(msg.id)}
                  className={`p-4 cursor-pointer transition-colors text-left flex justify-between gap-3 ${
                    activeMessage === msg.id
                      ? 'bg-brand-gold/5 border-l-2 border-brand-gold'
                      : !msg.isRead
                      ? 'bg-amber-500/[0.02] border-l-2 border-amber-400'
                      : 'hover:bg-stone-50'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <h4 className={`font-serif text-sm truncate ${!msg.isRead ? 'font-bold text-brand-pitch' : 'font-medium text-stone-800'}`}>
                        {msg.name}
                      </h4>
                      <span className="font-mono text-[9px] text-stone-400 shrink-0">{msg.date}</span>
                    </div>
                    <p className={`font-sans text-xs mt-0.5 truncate ${!msg.isRead ? 'font-medium text-brand-punch' : 'text-stone-600'}`}>
                      {msg.subject}
                    </p>
                    <p className="font-sans text-[11px] text-stone-400 mt-1 truncate">
                      {msg.message}
                    </p>
                  </div>

                  <div className="flex flex-col justify-between items-end shrink-0">
                    {!msg.isRead ? (
                      <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    ) : (
                      <MailOpen className="w-3.5 h-3.5 text-stone-300" />
                    )}
                    <span className="font-mono text-[8px] text-stone-400 uppercase mt-2">{msg.id}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Side: Message Body Preview */}
        <div className="lg:col-span-7 bg-white border border-brand-pitch/5 rounded-sm p-6 shadow-xs h-[540px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {activeMessage ? (
              (() => {
                const msg = messages.find(m => m.id === activeMessage);
                if (!msg) return null;
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col h-full justify-between"
                  >
                    <div className="space-y-5 overflow-y-auto pr-2">
                      <div className="border-b border-stone-100 pb-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[9px] text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded uppercase font-semibold">
                            {msg.id}
                          </span>
                          <span className="font-mono text-[10px] text-stone-400 flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {msg.date}
                          </span>
                        </div>

                        <h3 className="font-serif text-xl font-semibold text-brand-pitch mt-3">
                          {msg.subject}
                        </h3>

                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 text-xs text-stone-500 mt-3 font-sans">
                          <p>
                            Nadawca: <strong className="text-brand-pitch">{msg.name}</strong>
                          </p>
                          <p>
                            E-mail: <strong className="text-brand-pitch hover:underline"><a href={`mailto:${msg.email}`}>{msg.email}</a></strong>
                          </p>
                        </div>
                      </div>

                      {/* Main Message content text */}
                      <div className="bg-[#FAF8F5] p-5 border border-brand-pitch/5 rounded-sm">
                        <p className="font-sans text-stone-700 text-xs md:text-sm leading-relaxed whitespace-pre-line font-light">
                          {msg.message}
                        </p>
                      </div>

                      {/* Response helpful guidance */}
                      <div className="p-4 bg-brand-gold/5 border border-brand-gold/20 rounded-sm">
                        <span className="font-mono text-[9px] text-brand-gold tracking-widest uppercase block mb-1 font-semibold">
                          PROCEDURA SARTORIALNA
                        </span>
                        <p className="font-sans text-[11px] text-stone-500 leading-normal">
                          Skopiuj e-mail klienta, aby sporządzić wyczerpującą i kulturalną odpowiedź, lub zadzwoń bezpośrednio, by zaprosić gościa do Atelier w celu zdjęcia miar do papierowego szablonu modelowego.
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-stone-100 flex justify-between items-center bg-white">
                      <a
                        href={`mailto:${msg.email}?subject=Odp: ${encodeURIComponent(msg.subject)}`}
                        className="font-sans text-[10px] font-semibold tracking-widest uppercase px-5 py-3 bg-brand-pitch text-brand-cream hover:bg-brand-pitch/90 rounded-sm transition-colors cursor-pointer"
                      >
                        Odpowiedz mailowo
                      </a>
                      <button
                        onClick={() => {
                          deleteMessage(msg.id);
                          setActiveMessage(null);
                        }}
                        className="font-mono text-[9px] tracking-widest uppercase px-4 py-2.5 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-sm transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Skasuj
                      </button>
                    </div>
                  </motion.div>
                );
              })()
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center text-stone-400 py-12 p-4">
                <Mail className="w-12 h-12 text-stone-200 mb-4 stroke-1" />
                <h4 className="font-serif text-lg font-medium text-stone-600">Skrzynka Podglądu</h4>
                <p className="font-sans text-xs text-stone-500 mt-2 max-w-sm font-light">
                  Wybierz dowolne zapytanie z listy po lewej stronie, aby otworzyć całą treść korespondencji krawieckiej, sprawdzić dane nadawcy oraz status wiadomości.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
