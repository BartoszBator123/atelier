import { useState, useEffect, FormEvent } from 'react';
import { BookingForm } from '../types';
import { ATELIER_INFO } from '../data';
import { Clock, MapPin, Mail, Phone, ArrowUpRight, Scissors, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAdmin } from '../context/AdminContext';

interface ContactProps {
  prefilledNotes?: string;
  onClearPrefilledNotes?: () => void;
}

export default function Contact({ prefilledNotes, onClearPrefilledNotes }: ContactProps) {
  const { addAppointment } = useAdmin();
  const [form, setForm] = useState<BookingForm>({
    name: '',
    email: '',
    phone: '',
    serviceType: 'bespoke',
    preferredDate: '',
    preferredTime: '11:00',
    notes: '',
    monogramInput: '',
    fabricPreference: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Synchronize prefilledNotes from the Sartorialny Configurator
  useEffect(() => {
    if (prefilledNotes) {
      setForm(prev => ({
        ...prev,
        notes: prefilledNotes,
        serviceType: 'bespoke'
      }));
    }
  }, [prefilledNotes]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Imię i nazwisko jest wymagane';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Wpisz poprawny adres e-mail';
    if (!form.phone.trim() || form.phone.length < 9) errs.phone = 'Wpisz poprawny numer telefonu (min. 9 cyfr)';
    if (!form.preferredDate) errs.preferredDate = 'Data jest wymagana';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      addAppointment({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        serviceType: form.serviceType,
        preferredDate: form.preferredDate,
        preferredTime: form.preferredTime,
        notes: form.notes || '',
        status: 'Pending'
      });
      setIsSubmitted(true);
      if (onClearPrefilledNotes) {
        onClearPrefilledNotes();
      }
    }
  };

  const handleResetForm = () => {
    setForm({
      name: '',
      email: '',
      phone: '',
      serviceType: 'bespoke',
      preferredDate: '',
      preferredTime: '11:00',
      notes: '',
      monogramInput: '',
      fabricPreference: ''
    });
    setIsSubmitted(false);
  };

  const triggerCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ATELIER_INFO.address);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      setIsCopied(false);
    }
  };
  return (
    <section id="rezerwacja" className="py-24 bg-brand-cream text-brand-pitch relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Opening details & map placeholder */}
          <div className="lg:col-span-5 flex flex-col justify-between" id="contact-info-panel">
            <div>
              <p className="font-mono text-[10px] tracking-[0.4em] text-brand-gold uppercase mb-3">
                LOKALIZACJA I REZERWACJA WIZYT
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-brand-pitch tracking-tight font-normal mb-6">
                Zapraszamy do naszego Atelier Śródmieście
              </h2>
              <p className="font-sans text-stone-600 text-xs md:text-sm font-light leading-relaxed mb-8">
                Pracujemy wyłącznie w trybie rezerwowanych konsultacji osobistych, gwarantując każdemu klientowi absolutną prywatność i niepodzielną uwagę krawców miarowych.
              </p>

              {/* Coordinates List details */}
              <div className="flex flex-col gap-6 mb-8">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-sm bg-brand-pitch text-brand-gold flex items-center justify-center shrink-0">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-brand-pitch">Siedziba fizyczna</h4>
                    <p className="font-sans text-xs text-stone-600 mt-1">{ATELIER_INFO.address}</p>
                    <button
                      onClick={triggerCopyAddress}
                      className="font-mono text-[10px] tracking-wider uppercase text-brand-gold hover:text-brand-pitch transition-colors mt-2 text-left cursor-pointer"
                    >
                      {isCopied ? '✓ Skopiowano pomyślnie!' : 'Skopiuj adres do GPS'}
                    </button>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-sm bg-brand-pitch text-brand-gold flex items-center justify-center shrink-0">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-brand-pitch">Zadzwoń do nas</h4>
                    <p className="font-sans text-xs text-stone-600 mt-1">{ATELIER_INFO.phone}</p>
                    <p className="font-mono text-[9px] text-stone-400 mt-0.5">Sekretariat Atelier (10:00 - 18:00)</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-sm bg-brand-pitch text-brand-gold flex items-center justify-center shrink-0">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-brand-pitch">Napisz e-mail</h4>
                    <p className="font-sans text-xs text-stone-600 mt-1">{ATELIER_INFO.email}</p>
                  </div>
                </div>
              </div>

              {/* Hours timeline list */}
              <div className="bg-white/70 backdrop-blur-xs border border-brand-pitch/5 p-6 rounded-sm shadow-sm mb-8">
                <h4 className="font-serif text-sm font-semibold text-brand-pitch mb-4 inline-flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-gold" />
                  Godziny przyjmowania gości
                </h4>
                <div className="flex flex-col gap-2.5">
                  {ATELIER_INFO.hours.map((h, i) => (
                    <div key={i} className="flex justify-between text-xs font-light">
                      <span className="text-stone-500 font-sans">{h.days}:</span>
                      <span className="text-brand-pitch font-mono font-medium">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Simulated elegant vector map of Warszawa Śródmieście */}
            <div className="bg-[#FAF8F5] border border-brand-pitch/5 p-4 rounded-sm min-h-[180px] flex flex-col justify-between relative overflow-hidden" id="map-placeholder">
              {/* Abstract luxury street grid pattern background */}
              <div className="absolute inset-0 opacity-[0.22] pointer-events-none select-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 0,50 L 500,50 M 0,120 L 500,120 M 100,0 L 100,300 M 260,0 L 260,300 M 340,0 L 340,300 M 0,220 L 500,220" stroke="currentColor" strokeWidth="2" strokeDasharray="4" className="text-brand-pitch" />
                  <path d="M 0,0 L 350,300 M 500,0 L 200,300" stroke="currentColor" strokeWidth="1" className="text-[#a47e3c]" />
                  <circle cx="260" cy="120" r="12" fill="#d4af37" opacity="0.4" />
                  <circle cx="260" cy="120" r="4" fill="#a47e3c" />
                </svg>
              </div>

              <div className="z-10 bg-white/90 backdrop-blur-xs p-3.5 rounded-sm border border-brand-pitch/5 shadow-xs max-w-[240px]">
                <p className="font-serif text-xs font-semibold text-brand-pitch">Atelier Igła & Nitka</p>
                <p className="font-sans text-[10px] text-stone-500 mt-0.5">ul. Mysia 5, Warszawa</p>
              </div>

              <div className="z-10 flex justify-between items-center pt-8">
                <span className="font-mono text-[9px] text-stone-400 font-light">Lokalizacja Śródmieście</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=ul.+Mysia+5,+00-496+Warszawa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[10px] font-semibold text-brand-gold hover:text-brand-pitch inline-flex items-center gap-1 uppercase tracking-widest"
                >
                  Otwórz w Google Maps <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interaction Form */}
          <div className="lg:col-span-7" id="contact-form-panel">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white border border-brand-pitch/5 p-8 md:p-12 rounded-sm shadow-xl flex flex-col justify-between min-h-[500px]"
                  id="booking-success-message"
                >
                  <div className="text-center py-6 flex flex-col items-center">
                    <div className="w-16 h-16 bg-brand-gold/10 border border-brand-gold/20 text-brand-gold rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.3em] text-brand-gold uppercase block mb-1">
                      WITAJ W GRONIE KLIENTÓW PREMIUM
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-medium tracking-tight text-brand-pitch mb-4">
                      Wstępna rezerwacja złożona!
                    </h3>
                    <p className="font-sans text-stone-600 text-xs md:text-sm max-w-md font-light leading-relaxed mb-8">
                      Dziękujemy, <strong>{form.name}</strong>. Koordynator naszego Atelier przeanalizuje Twój wniosek i skontaktuje się telefonicznie w ciągu najbliższych 3 godzin roboczych, by ostatecznie zatwierdzić spotkanie w dniu <strong>{form.preferredDate}</strong> o godzinie <strong>{form.preferredTime}</strong>.
                    </p>

                    {/* Summary card design */}
                    <div className="w-full max-w-sm bg-brand-pitch text-brand-cream p-6 rounded-sm text-left border border-brand-pitch/5">
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-mono text-[9px] text-brand-gold tracking-widest uppercase">
                          SARTORIAL VOUCHER
                        </span>
                        <Scissors className="w-4 h-4 text-brand-gold/40" />
                      </div>
                      <div className="sewing-line text-brand-cream/10 mb-4" />
                      <div className="flex flex-col gap-2">
                        <div className="flex justify-between text-[11px] font-light">
                          <span className="text-stone-400">Klient:</span>
                          <span className="text-brand-cream font-medium">{form.name}</span>
                        </div>
                        <div className="flex justify-between text-[11px] font-light">
                          <span className="text-stone-400">Usługa:</span>
                          <span className="text-brand-cream font-medium">Bespoke Tailoring</span>
                        </div>
                        <div className="flex justify-between text-[11px] font-light">
                          <span className="text-stone-400">Spotkanie:</span>
                          <span className="text-brand-gold font-mono font-medium">{form.preferredDate} @ {form.preferredTime}</span>
                        </div>
                        {form.notes && (
                          <div className="mt-3 pt-3 border-t border-brand-cream/10">
                            <span className="text-stone-500 text-[9px] uppercase tracking-widest block mb-1">Uwagi z konfiguratora:</span>
                            <span className="text-stone-300 font-sans text-[11px] leading-relaxed block pl-2 border-l border-brand-gold/40 italic line-clamp-3">
                              {form.notes}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleResetForm}
                    className="w-full mt-6 font-sans text-xs font-semibold tracking-widest text-[#a47e3c] hover:text-[#7a5626] border border-brand-gold/40 hover:border-brand-gold text-center py-4 rounded-sm uppercase transition-all duration-300 cursor-pointer"
                  >
                    Złóż kolejną rezerwację
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                  className="bg-white border border-brand-pitch/5 p-8 md:p-12 rounded-sm shadow-xl flex flex-col gap-6"
                  noValidate
                  id="booking-consultation-form"
                >
                  <div className="border-b border-stone-100 pb-4">
                    <h3 className="font-serif text-xl font-medium tracking-tight text-brand-pitch">
                      Karta rezerwacji sartorialnej
                    </h3>
                    <p className="font-sans text-stone-500 text-xs font-light mt-1">
                      Wypełnij poniższe pola, by zabezpieczyć czas naszych mistrzów krawieckich.
                    </p>
                  </div>

                  {/* Form fields layout */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Input name */}
                    <div>
                      <label htmlFor="form-name" className="font-mono text-[10px] tracking-widest text-brand-pitch/60 uppercase block mb-1.5 font-semibold">
                        Imię i Nazwisko *
                      </label>
                      <input
                        type="text"
                        id="form-name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={`w-full px-4 py-3 bg-[#faf9f6] text-xs text-brand-pitch rounded-sm border focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all ${
                          errors.name ? 'border-red-400 bg-red-50/10' : 'border-brand-pitch/10'
                        }`}
                        placeholder="Napisz imię i nazwisko"
                      />
                      {errors.name && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.name}</p>}
                    </div>

                    {/* Input Phone */}
                    <div>
                      <label htmlFor="form-phone" className="font-mono text-[10px] tracking-widest text-brand-pitch/60 uppercase block mb-1.5 font-semibold">
                        Numer Telefonu *
                      </label>
                      <input
                        type="tel"
                        id="form-phone"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={`w-full px-4 py-3 bg-[#faf9f6] text-xs text-brand-pitch rounded-sm border focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all ${
                          errors.phone ? 'border-red-400 bg-red-50/10' : 'border-brand-pitch/10'
                        }`}
                        placeholder="+48 000 000 000"
                      />
                      {errors.phone && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Input Email */}
                  <div>
                    <label htmlFor="form-email" className="font-mono text-[10px] tracking-widest text-brand-pitch/60 uppercase block mb-1.5 font-semibold">
                      Adres E-mail *
                    </label>
                    <input
                      type="email"
                      id="form-email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={`w-full px-4 py-3 bg-[#faf9f6] text-xs text-brand-pitch rounded-sm border focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all ${
                        errors.email ? 'border-red-400 bg-red-50/10' : 'border-brand-pitch/10'
                      }`}
                      placeholder="klient-premium@domain.pl"
                    />
                    {errors.email && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.email}</p>}
                  </div>

                  {/* Service Selection dropdown */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label htmlFor="form-service" className="font-mono text-[10px] tracking-widest text-brand-pitch/60 uppercase block mb-1.5 font-semibold">
                        Główny cel usługi *
                      </label>
                      <select
                        id="form-service"
                        value={form.serviceType}
                        onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                        className="w-full px-4 py-3 bg-[#faf9f6]/90 border border-brand-pitch/10 text-xs text-brand-pitch rounded-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                      >
                        <option value="bespoke">Szycie Miarowe Bespoke</option>
                        <option value="upcycling">Poprawki Premium & Upcycling</option>
                        <option value="business">Szafa Biznesowa Capsule</option>
                        <option value="konsultacja">Ogólne doradztwo wizerunku</option>
                      </select>
                    </div>

                    {/* Date picker */}
                    <div>
                      <label htmlFor="form-date" className="font-mono text-[10px] tracking-widest text-brand-pitch/60 uppercase block mb-1.5 font-semibold">
                        Dzień spotkania *
                      </label>
                      <input
                        type="date"
                        id="form-date"
                        value={form.preferredDate}
                        onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                        className={`w-full px-4 py-3 bg-[#faf9f6] text-xs text-brand-pitch rounded-sm border focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold ${
                          errors.preferredDate ? 'border-red-400' : 'border-brand-pitch/10'
                        }`}
                      />
                      {errors.preferredDate && <p className="text-red-500 text-[10px] font-sans mt-1">{errors.preferredDate}</p>}
                    </div>

                    {/* Time dropdown */}
                    <div>
                      <label htmlFor="form-time" className="font-mono text-[10px] tracking-widest text-brand-pitch/60 uppercase block mb-1.5 font-semibold">
                        Preferowana Godzina *
                      </label>
                      <select
                        id="form-time"
                        value={form.preferredTime}
                        onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                        className="w-full px-4 py-3 bg-[#faf9f6]/90 border border-brand-pitch/10 text-xs text-brand-pitch rounded-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                      >
                        <option value="10:00">10:00</option>
                        <option value="11:00">11:00</option>
                        <option value="12:30">12:30</option>
                        <option value="14:00">14:00</option>
                        <option value="15:30">15:30</option>
                        <option value="17:00">17:00</option>
                        <option value="18:00">18:00 (Ostatnia miara)</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes & Prefilled data */}
                  <div>
                    <label htmlFor="form-notes" className="font-mono text-[10px] tracking-widest text-brand-pitch/60 uppercase block mb-1.5 font-semibold">
                      Uwagi, dopasowanie, tkaniny i wymiary
                    </label>
                    <textarea
                      id="form-notes"
                      rows={4}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="w-full px-4 py-3 bg-[#faf9f6] text-xs text-brand-pitch rounded-sm border border-brand-pitch/10 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold placeholder-stone-400 font-light"
                      placeholder="Opisz swoje wymagania lub zaimportuj konfigurację z naszego Sartorialnego Konfiguratora powyżej..."
                    />
                    {prefilledNotes && (
                      <div className="mt-2 text-emerald-600 flex items-center gap-1 text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Zaimportowano automatycznie parametry z Twojego kreatora.</span>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    id="submit-form-btn"
                    className="w-full text-center font-sans text-xs font-semibold tracking-widest text-brand-cream bg-brand-pitch hover:bg-brand-pitch/90 py-4 uppercase rounded-sm transition-all duration-300 mt-2 cursor-pointer shadow-md"
                  >
                    WYŚLIJ ELEKTRONICZNĄ REZERWACJĘ
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
