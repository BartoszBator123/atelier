import { useState, useEffect } from 'react';
import { PORTFOLIO_ITEMS } from '../data';
import { PortfolioItem } from '../types';
import { Maximize2, X, Scissors, Award, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'garnitury' | 'okrycia' | 'suknie'>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedItem]);

  const categories = [
    { id: 'all', label: 'Wszystkie Kreacje' },
    { id: 'garnitury', label: 'Sartorialne Garnitury' },
    { id: 'okrycia', label: 'Luksusowe Płaszcze' },
    { id: 'suknie', label: 'Haute Couture / Suknie' },
  ] as const;

  const filteredItems = activeCategory === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === activeCategory);
  return (
    <section id="portfolio" className="py-24 bg-brand-pitch text-brand-cream relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-baseline justify-between gap-6 mb-16">
          <div>
            <p className="font-mono text-[10px] tracking-[0.4em] text-brand-gold uppercase mb-3">
              GALERIA KREACJI I DZIEŁ SZTUKI
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-brand-cream tracking-tight font-normal">
              Nasze Sartorialne Realizacje
            </h2>
          </div>
          <p className="font-sans text-stone-400 text-xs md:text-sm font-light max-w-md">
            Każdy szew to ślad ludzkiej dłoni, a każda podszewka to osobisty podpis właściciela. Odkryj próbkę kunsztu krawców Atelier Igła & Nitka.
          </p>
        </div>

        {/* Categories filtration tab list */}
        <div className="flex flex-wrap gap-2.5 mb-12 border-b border-brand-cream/10 pb-6" id="portfolio-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`font-sans text-xs tracking-widest uppercase px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-brand-gold text-brand-pitch font-semibold'
                  : 'text-stone-400 hover:text-white hover:bg-stone-900/60'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery grid of portfolios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="portfolio-grid">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              id={`portfolio-card-${item.id}`}
              onClick={() => setSelectedItem(item)}
              className="group cursor-pointer bg-stone-900/40 rounded-sm overflow-hidden border border-stone-900 hover:border-brand-gold/45 transition-all duration-500 relative flex flex-col justify-between"
            >
              {/* Image Container with Hover Scale */}
              <div className="relative aspect-[3/4] overflow-hidden bg-[#121211]">
                <img
                  src={item.image}
                  alt={item.title}
                  width={900}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover select-none pointer-events-none group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Micro hover details */}
                <div className="absolute inset-0 bg-brand-pitch/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 text-center">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex flex-col items-center">
                    <Maximize2 className="w-8 h-8 text-brand-gold mb-3" />
                    <span className="font-serif text-sm italic text-stone-200">Zbadaj parametry krawieckie</span>
                  </div>
                </div>

                <span className="absolute top-4 left-4 bg-brand-pitch/80 backdrop-blur-xs border border-brand-cream/10 text-[9px] tracking-widest text-brand-gold px-3 py-1 uppercase rounded-sm font-mono">
                  {item.categoryLabel}
                </span>
              </div>

              {/* Card Label info */}
              <div className="p-5 border-t border-stone-800/60 bg-stone-950/40">
                <h3 className="font-serif text-base text-stone-100 font-medium group-hover:text-brand-gold transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="font-sans text-stone-400 text-xs line-clamp-2 leading-relaxed font-light mb-3">
                  {item.description}
                </p>
                <div className="flex gap-2.5 items-center font-mono text-[9px] text-stone-500 uppercase tracking-widest border-t border-stone-900 pt-3">
                  <Clock className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                  <span>RĘCZNA PRACA: {item.workHours} GODZIN</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* LIGHTBOX MODAL WITH INTUITIVE EXTRA INFO */}
        <AnimatePresence>
          {selectedItem && (
            <div
              id="portfolio-lightbox"
              className="fixed inset-0 z-50 bg-brand-pitch/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8 overflow-y-auto"
              onClick={() => setSelectedItem(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-[#121211] border border-brand-cream/10 rounded-sm w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row relative text-left shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button banner */}
                <button
                  id="lightbox-close-btn"
                   onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 z-10 bg-brand-pitch/90 text-stone-400 hover:text-white border border-brand-cream/10 w-9 h-9 flex items-center justify-center rounded-full transition-colors"
                  aria-label="Zamknij podgląd kreacji"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Left: Huge photo */}
                <div className="md:w-1/2 aspect-square md:aspect-auto md:min-h-[500px] bg-brand-pitch">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Right: Technical specifications of Haute Couture */}
                <div className="md:w-1/2 p-6 md:p-10 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-full">
                  <div>
                    <div className="flex gap-2 items-center text-brand-gold font-mono text-[9px] tracking-widest uppercase mb-4">
                      <Scissors className="w-3.5 h-3.5" />
                      <span>{selectedItem.categoryLabel}</span>
                    </div>

                    <h3 className="font-serif text-2xl md:text-3xl text-brand-cream font-normal mb-4">
                      {selectedItem.title}
                    </h3>
                    
                    <p className="font-sans text-stone-300 text-xs md:text-sm font-light leading-relaxed mb-6 border-b border-brand-cream/10 pb-6">
                      {selectedItem.description}
                    </p>

                    {/* Sartorial features / Fabric parameters */}
                    <div className="flex flex-col gap-4 mb-8">
                      <div className="bg-brand-pitch border border-brand-cream/10 p-4 rounded-sm">
                        <p className="font-mono text-[9px] text-stone-500 uppercase tracking-widest mb-1">
                          WYKOŃCZENIE SUROWCA
                        </p>
                        <p className="font-serif text-sm text-brand-gold italic">
                          {selectedItem.fabric}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-brand-pitch border border-brand-cream/10 p-4 rounded-sm flex items-center gap-3">
                          <Clock className="w-5 h-5 text-brand-gold shrink-0" />
                          <div>
                            <p className="font-mono text-[9px] text-stone-500 uppercase tracking-widest">
                              ROBOCZOGODZINY
                            </p>
                            <p className="font-serif text-sm text-stone-200">
                              {selectedItem.workHours}h ręcznej pracy
                            </p>
                          </div>
                        </div>

                        <div className="bg-brand-pitch border border-brand-cream/10 p-4 rounded-sm flex items-center gap-3">
                          <Award className="w-5 h-5 text-brand-gold shrink-0" />
                          <div>
                            <p className="font-mono text-[9px] text-stone-500 uppercase tracking-widest">
                              KONSTRUKCJA
                            </p>
                            <p className="font-serif text-sm text-stone-200">
                              Full Canvas / Hand Roll
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Booking Trigger */}
                  <button
                    id="portfolio-lightbox-book-btn"
                    onClick={() => {
                      setSelectedItem(null);
                      const element = document.querySelector('#rezerwacja');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="w-full font-sans text-xs font-semibold tracking-widest text-center text-brand-pitch bg-brand-gold hover:bg-brand-gold/90 uppercase py-4 rounded-sm transition-all duration-300"
                  >
                    Zamów podobną kreację
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
