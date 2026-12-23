import { useState, useEffect, useMemo, useRef } from 'react';
import { SERVICES } from '../data';
import { Scissors, Sparkles, Briefcase, Sliders, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ServicesProps {
  onSelectConfig: (configText: string) => void;
}

const GARMENT_RATES: Record<string, { label: string; base: number; imageLabel: string }> = {
  garnitur: { label: 'Garnitur Trzyczęściowy Bespoke', base: 5500, imageLabel: 'Garnitur' },
  plaszcz: { label: 'Sartorialny Płaszcz Kaszmirowy', base: 4900, imageLabel: 'Płaszcz' },
  suknia: { label: 'Suknia Wieczorowa Haute Couture', base: 4500, imageLabel: 'Suknia' },
  marynarka: { label: 'Kluczowa Marynarka Sportowa (Blazer)', base: 3400, imageLabel: 'Marynarka' }
};

const FABRIC_RATES: Record<string, { label: string; offset: number; desc: string }> = {
  merino: { label: 'Włoska Merino Super 130s', offset: 0, desc: 'Elegancka, sprężysta wełna całoroczna od Vitale Barberis.' },
  kaszmir: { label: 'Kaszmir Królewski od Piacenza (Dolina Piemont)', offset: 2500, desc: 'Niezrównany, puszysty i termoregulacyjny luksus.' },
  escorial: { label: 'Rzadka wełna Escorial z Nowej Zelandii', offset: 3100, desc: 'Niezwykle elastyczne, sprężyste i elitarne mikro-włókna.' },
  silkwool: { label: 'Wełna z domieszką Naturalnego Jedwabiu Loro Piana', offset: 1800, desc: 'Dyskretny, szlachetny połysk idealny na wieczorowe gale.' }
};

const LINING_RATES: Record<string, { label: string; offset: number; text: string }> = {
  cupro: { label: 'Bemberg Cupro (Oddychające)', offset: 150, text: 'Ekologiczna celuloza o strukturze jedwabiu.' },
  silk: { label: '100% Czysty Jedwab Jacquard', offset: 550, text: 'Najwyższa elegancja oraz personalizowany wzór.' }
};

const ADDONS_RATES: Record<string, { label: string; offset: number; tooltip: string }> = {
  stebnowanie: { label: 'Ręczne stebnowanie Milan (AMF Stitch)', offset: 400, tooltip: 'Charakterystyczne rzemieślnicze nakłucia na brzegach klap.' },
  monogram: { label: 'Ręcznie haftowany monogram osobisty', offset: 250, tooltip: 'Twoje inicjały wyhaftowane jedwabną nicią wewnątrz kieszeni.' },
  milanese: { label: 'Butonierka Milanese (ręcznie obszywana jedwabiem)', offset: 600, tooltip: 'Ścieg wypukły wykonany w uchodzący za szczyt krawiectwa sposób.' }
};

export default function Services({ onSelectConfig }: ServicesProps) {
  const [selectedGarment, setSelectedGarment] = useState('garnitur');
  const [selectedFabric, setSelectedFabric] = useState('merino');
  const [selectedLining, setSelectedLining] = useState('cupro');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['stebnowanie']);
  const [successAnimation, setSuccessAnimation] = useState(false);
  const redirectTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current !== null) {
        window.clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const garmentRates = GARMENT_RATES;
  const fabricRates = FABRIC_RATES;
  const liningRates = LINING_RATES;
  const addonsRates = ADDONS_RATES;

  const estimatedPrice = useMemo(() => {
    let price = GARMENT_RATES[selectedGarment]?.base || 5000;
    price += FABRIC_RATES[selectedFabric]?.offset || 0;
    price += LINING_RATES[selectedLining]?.offset || 0;
    for (const id of selectedAddons) {
      price += ADDONS_RATES[id]?.offset || 0;
    }
    return price;
  }, [selectedGarment, selectedFabric, selectedLining, selectedAddons]);

  const toggleAddon = (id: string) => {
    setSelectedAddons(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const handleExportToReservation = () => {
    const addonsText = selectedAddons.map(a => addonsRates[a]?.label).join(', ');
    const fullSpec = `Zaprojektowany w konfiguratorze: ${garmentRates[selectedGarment].label}. Tkanina: ${fabricRates[selectedFabric].label}. Podszewka: ${liningRates[selectedLining].label}. Detale: ${addonsText || 'Brak dodatków'}. Estymowany budżet: ~${estimatedPrice} PLN.`;

    onSelectConfig(fullSpec);
    setSuccessAnimation(true);
    if (redirectTimerRef.current !== null) {
      window.clearTimeout(redirectTimerRef.current);
    }
    redirectTimerRef.current = window.setTimeout(() => {
      setSuccessAnimation(false);
      const element = document.querySelector('#rezerwacja');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 900);
  };

  return (
    <section id="uslugi" className="py-24 bg-brand-pitch text-brand-cream relative">
      {/* Decorative background visual elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-[500px] h-[500px] bg-white/2 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-mono text-[10px] tracking-[0.4em] text-brand-gold uppercase mb-3">
            OFERTA & MOŻLIWOŚCI SARTORIALNE
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-brand-cream tracking-tight font-normal">
            Nasze Usługi i Artyzm Krawiecki
          </h2>
          <div className="sewing-line text-brand-cream/15 my-6 max-w-sm mx-auto" />
          <p className="font-sans text-stone-300 text-sm font-light">
            Szyjemy z miłości do geometrii i najwyższego materiałowego kunsztu. Wybierz gotową ścieżkę lub zaprojektuj własny budżet poniżej.
          </p>
        </div>

        {/* 3 Core Services layout - Responsive grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {SERVICES.map((serv) => {
            return (
              <div
                key={serv.id}
                id={`service-card-${serv.id}`}
                className="group relative bg-[#131312] border border-stone-900 hover:border-brand-gold/40 p-8 rounded-sm transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  {/* Decorative Icon */}
                  <div className="w-12 h-12 bg-stone-900 border border-stone-800 rounded-sm flex items-center justify-center text-brand-gold mb-6 group-hover:bg-brand-gold group-hover:text-brand-pitch transition-colors duration-500">
                    {serv.id === 'bespoke' && <Scissors className="w-5 h-5" />}
                    {serv.id === 'upcycling' && <Sparkles className="w-5 h-5" />}
                    {serv.id === 'business' && <Briefcase className="w-5 h-5" />}
                  </div>

                  {/* Title & Price */}
                  <h3 className="font-serif text-xl text-stone-100 font-medium mb-2 group-hover:text-brand-gold transition-colors">
                    {serv.title}
                  </h3>
                  <p className="font-sans text-[10px] tracking-widest text-brand-gold uppercase font-mono mb-4">
                    Szacowany budżet: <span className="font-semibold text-white">{serv.basePrice}</span>
                  </p>
                  
                  <p className="font-sans text-stone-400 text-xs leading-relaxed font-light mb-6">
                    {serv.longDesc}
                  </p>

                  {/* Divider */}
                  <div className="sewing-line text-stone-900/60 mb-6" />

                  {/* Features bullet list */}
                  <ul className="flex flex-col gap-2.5 mb-8">
                    {serv.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-stone-300 font-light">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card footer details */}
                <div className="flex justify-between items-center bg-[#1c1c1b] p-3.5 border border-stone-900/60 rounded-sm">
                  <div>
                    <p className="font-mono text-[9px] text-stone-500 uppercase tracking-wider">Czas realizacji</p>
                    <p className="font-sans text-xs text-stone-200 mt-0.5">{serv.durationEstimate}</p>
                  </div>
                  <button
                    onClick={() => {
                      const element = document.querySelector('#rezerwacja');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="flex items-center gap-1 text-[10px] font-semibold tracking-wider uppercase text-brand-gold hover:text-white transition-colors cursor-pointer"
                  >
                    Wybierz <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* INTERACTIVE SARTORIAL CONFIGURATOR */}
        <div
          id="konfigurator"
          className="bg-brand-pitch border border-brand-cream/10 rounded-sm p-6 md:p-12 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle accent vertical separator inside panel */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 sewing-line-vertical text-brand-cream/5 hidden lg:block" />

          {/* Heading intro with sliders icon */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-brand-cream/10 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-brand-gold/10 border border-brand-gold/20 rounded-full flex items-center justify-center text-brand-gold">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[9px] tracking-[0.3em] text-brand-gold uppercase block">KREATOR ON-LINE </span>
                <h3 className="font-serif text-2xl text-brand-cream font-medium leading-none">Interaktywny Konfigurator Sartorialny</h3>
              </div>
            </div>
            <p className="font-sans text-stone-400 text-xs max-w-sm leading-relaxed font-light">
              Określ podstawowe elementy i kunsztowne wykończenia, by poznać rzetelną wycenę pracy rzemieślników Atelier.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left Column: Choices */}
            <div className="flex flex-col gap-6" id="configs-variables">
              {/* Variable 1: Garment Type */}
              <div>
                <label className="font-mono text-[10px] tracking-widest text-brand-gold uppercase block mb-3">
                  1. Wybierz Rodzaj Odzieży
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(garmentRates).map(([id, item]) => (
                    <button
                      key={id}
                      onClick={() => setSelectedGarment(id)}
                      className={`text-left p-4 border rounded-sm transition-all duration-300 ${
                        selectedGarment === id
                          ? 'border-brand-gold bg-brand-gold/5 text-white'
                          : 'border-stone-900 hover:border-stone-800 bg-stone-900/30 text-stone-400'
                      }`}
                    >
                      <p className="font-serif text-sm font-medium text-brand-cream">{item.label}</p>
                      <p className="font-mono text-[9px] text-stone-500 uppercase mt-1">Cena bazowa: {item.base} PLN</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Variable 2: Premium Cloth */}
              <div>
                <label className="font-mono text-[10px] tracking-widest text-brand-gold uppercase block mb-3">
                  2. Wybierz Tkaninę (Surowiec zewnętrzny)
                </label>
                <div className="flex flex-col gap-2.5">
                  {Object.entries(fabricRates).map(([id, item]) => (
                    <button
                      key={id}
                      onClick={() => setSelectedFabric(id)}
                      className={`text-left px-4 py-3 border rounded-sm transition-all duration-300 flex justify-between items-center ${
                        selectedFabric === id
                          ? 'border-brand-gold/60 bg-stone-900 text-white'
                          : 'border-stone-900 hover:border-stone-800 bg-transparent text-stone-400'
                      }`}
                    >
                      <div className="max-w-md pr-4">
                        <p className="font-serif text-sm font-medium text-brand-cream">{item.label}</p>
                        <p className="font-sans text-[11px] text-stone-500 font-light mt-0.5">{item.desc}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono text-xs text-brand-gold">
                          {item.offset === 0 ? 'W cenie' : `+${item.offset} PLN`}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Variable 3: Lining */}
              <div>
                <label className="font-mono text-[10px] tracking-widest text-brand-gold uppercase block mb-3">
                  3. Wybierz Ekskluzywną Podszewkę
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(liningRates).map(([id, item]) => (
                    <button
                      key={id}
                      onClick={() => setSelectedLining(id)}
                      className={`text-left p-3.5 border rounded-sm transition-all duration-300 flex justify-between items-center ${
                        selectedLining === id
                          ? 'border-brand-gold bg-brand-gold/5 text-white'
                          : 'border-stone-900 hover:border-stone-800 bg-transparent text-stone-400'
                      }`}
                    >
                      <div>
                        <p className="font-serif text-sm font-medium text-brand-cream">{item.label}</p>
                      </div>
                      <p className="font-mono text-xs text-brand-gold shrink-0">+{item.offset} PLN</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Variable 4: Add-ons & Millimetric Finishes */}
              <div>
                <label className="font-mono text-[10px] tracking-widest text-brand-gold uppercase block mb-3">
                  4. Detale Rzemieślnicze (Wielokrotny wybór)
                </label>
                <div className="flex flex-col gap-2">
                  {Object.entries(addonsRates).map(([id, item]) => {
                    const isSelected = selectedAddons.includes(id);
                    return (
                      <button
                        key={id}
                        onClick={() => toggleAddon(id)}
                        className={`text-left px-4 py-3 border rounded-sm transition-all duration-300 flex justify-between items-center ${
                          isSelected
                            ? 'border-brand-gold bg-stone-900 text-white'
                            : 'border-stone-900 hover:border-stone-800 bg-transparent text-stone-400'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected ? 'border-brand-gold bg-brand-gold text-brand-pitch' : 'border-stone-700 bg-transparent'
                          }`}>
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-brand-pitch" />}
                          </div>
                          <div>
                            <p className="font-serif text-sm font-medium text-brand-cream">{item.label}</p>
                            <p className="font-sans text-[10px] text-stone-500 font-light mt-0.5">{item.tooltip}</p>
                          </div>
                        </div>
                        <p className="font-mono text-xs text-brand-gold shrink-0">+{item.offset} PLN</p>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Right Column: Visual Summary Desk */}
            <div className="bg-[#121211] border border-stone-900 p-8 rounded-sm flex flex-col justify-between" id="configs-dashboard">
              <div>
                <span className="font-mono text-[9px] tracking-widest text-brand-gold uppercase block mb-2">SPECYFIKACJA KRAWIECKA</span>
                <h4 className="font-serif text-lg text-brand-cream mb-6 pb-4 border-b border-stone-900">Twój Unikalny Wybór:</h4>
                
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between text-xs border-b border-stone-900 pb-2">
                    <span className="text-stone-400 font-light">Produkt:</span>
                    <span className="text-stone-200 font-medium">{garmentRates[selectedGarment]?.label}</span>
                  </div>
                  <div className="flex justify-between text-xs border-b border-stone-900 pb-2">
                    <span className="text-stone-400 font-light">Tkanina:</span>
                    <span className="text-stone-200 font-medium">{fabricRates[selectedFabric]?.label}</span>
                  </div>
                  <div className="flex justify-between text-xs border-b border-stone-900 pb-2">
                    <span className="text-stone-400 font-light">Ekskluzywna Podszewka:</span>
                    <span className="text-stone-200 font-medium">{liningRates[selectedLining]?.label}</span>
                  </div>
                  <div className="flex flex-col gap-1.5 border-b border-stone-900 pb-3">
                    <span className="text-stone-400 text-xs font-light">Wybrane wykończenia rzemieślnicze:</span>
                    {selectedAddons.length === 0 ? (
                      <span className="text-stone-500 font-serif text-xs italic">Brak dodatków rzemieślniczych</span>
                    ) : (
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {selectedAddons.map(id => (
                          <span key={id} className="text-[10px] bg-stone-900 text-brand-gold px-2 py-0.5 rounded-full border border-stone-800">
                            {addonsRates[id]?.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-4 p-4 bg-stone-950 rounded-sm border border-stone-900">
                    <p className="font-sans text-[10px] text-stone-500 uppercase tracking-wider font-light">Czas rzemieślniczy</p>
                    <p className="font-serif text-sm text-brand-gold mt-1">
                      Ok. {selectedGarment === 'garnitur' || selectedGarment === 'plaszcz' ? '45 - 60 godzin' : '30 - 45 godzin'} precyzyjnych prac krawieckich i pikowania
                    </p>
                  </div>
                </div>
              </div>

              {/* Estimate counters */}
              <div className="mt-8 pt-6 border-t border-stone-900">
                <div className="flex justify-between items-baseline mb-6">
                  <div>
                    <p className="font-mono text-[9px] text-stone-500 uppercase tracking-widest">SZACOWANA KWOTA NETTO</p>
                    <p className="font-sans text-[11px] text-stone-400 font-light mt-0.5">Ostateczna cena po miarach kontrolnych</p>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-3xl md:text-4xl text-brand-gold font-semibold">{estimatedPrice}</span>
                    <span className="text-xs text-stone-400 ml-1">PLN</span>
                  </div>
                </div>

                <AnimatePresence>
                  {successAnimation ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="w-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium py-4 rounded-sm text-center flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-bounce" />
                      Przeniesiono konfigurację! Przekierowanie do formularza...
                    </motion.div>
                  ) : (
                    <button
                      id="export-config-btn"
                      onClick={handleExportToReservation}
                      className="w-full font-sans text-xs font-semibold tracking-widest text-brand-pitch bg-brand-gold hover:bg-brand-gold/90 uppercase py-4.5 rounded-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-brand-gold/10"
                    >
                      Bądź wyjątkowy — Zarezerwuj tę konfigurację
                    </button>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
