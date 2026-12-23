import { useState } from 'react';
import { TESTIMONIALS } from '../data';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="opinie" className="py-24 bg-brand-pitch text-brand-cream relative overflow-hidden">
      {/* Background thread motifs */}
      <div className="absolute top-1/2 left-4 w-12 h-12 text-stone-800 rotate-45 select-none pointer-events-none hidden md:block">
        <Quote className="w-full h-full opacity-10" />
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="mb-12">
          <p className="font-mono text-[10px] tracking-[0.4em] text-brand-gold uppercase mb-3">
            SARTORIALNY SOCIAL PROOF
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream tracking-tight font-normal">
            Głosy naszych stałych Klientów
          </h2>
          <div className="sewing-line text-brand-cream/10 my-5 max-w-xs mx-auto" />
        </div>

        {/* Quotes Display Card with slider control */}
        <div
          id="testimonials-slider-box"
          className="relative bg-[#131312] border border-brand-cream/10 p-8 md:p-16 rounded-sm min-h-[350px] flex flex-col justify-between"
        >
          {/* Big background quotation mark */}
          <Quote className="absolute top-8 left-8 w-20 h-20 text-stone-900/40 select-none pointer-events-none" />

          {/* Review text container */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-6"
            >
              {/* Rating stars */}
              <div className="flex justify-center gap-1">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-brand-gold text-brand-gold" />
                ))}
              </div>

              {/* Polish elite quote */}
              <p className="font-serif text-xl md:text-2xl text-stone-100 font-light italic leading-relaxed px-2 md:px-8">
                "{current.text}"
              </p>

              {/* Author detail info */}
              <div className="mt-4">
                <h4 className="font-serif text-base text-brand-gold font-normal">
                  {current.author}
                </h4>
                <p className="font-sans text-[10px] text-stone-400 tracking-wider uppercase mt-1">
                  {current.role}
                </p>
                <div className="inline-block mt-3 bg-brand-pitch text-[9px] tracking-widest text-[#d6bc8e] px-3.5 py-1 uppercase rounded-sm font-mono border border-brand-cream/10">
                  Zamawiał: {current.recommendedService}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls buttons */}
          <div className="flex items-center justify-between mt-8 border-t border-brand-cream/10 pt-6">
            {/* Left arrow */}
            <button
              id="slider-prev-btn"
              onClick={handlePrev}
              className="w-11 h-11 rounded-sm border border-brand-cream/10 hover:border-brand-gold/60 text-stone-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Poprzednia opinia"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Slider dot progress indicators */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentIndex === idx ? 'bg-brand-gold w-6' : 'bg-stone-800'
                  }`}
                  aria-label={`Przełącz na opinię ${idx + 1}`}
                />
              ))}
            </div>

            {/* Right arrow */}
            <button
              id="slider-next-btn"
              onClick={handleNext}
              className="w-11 h-11 rounded-sm border border-brand-cream/10 hover:border-brand-gold/60 text-stone-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Następna opinia"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
