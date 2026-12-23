import { motion } from 'motion/react';
import { ArrowRight, Award } from 'lucide-react';
import { IMAGES } from '../data';

export default function Hero() {
  const handleScrollToSegment = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-screen bg-brand-pitch flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background Image Container with Ambient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.hero}
          alt="Luksusowe wnętrze atelier krawieckiego Igła i Nitka"
          width={1376}
          height={768}
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-40 scale-105 select-none pointer-events-none"
        />
        {/* Soft atmospheric gradient masks */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-pitch via-brand-pitch/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-pitch via-transparent to-brand-pitch/20" />
      </div>

      {/* Decorative gold thread visual */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 z-10 hidden xl:flex flex-col items-center justify-center opacity-60">
        <span className="font-mono text-[9px] tracking-[0.4em] rotate-90 text-brand-gold uppercase origin-center my-12 whitespace-nowrap">
          * SARTORIAL ARTISTRY
        </span>
        <div className="sewing-line-vertical text-brand-gold/35 h-36" />
        <div className="w-1.5 h-1.5 rounded-full bg-brand-gold my-4" />
        <div className="sewing-line-vertical text-brand-gold/35 h-36" />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 text-center flex flex-col items-center">
        {/* Tiny Premium Label */}
        <motion.div
          id="hero-label"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3 py-1 border border-brand-gold/20 rounded-full bg-brand-gold/5 mb-8"
        >
          <Award className="w-3.5 h-3.5 text-brand-gold" />
          <span className="font-sans text-[10px] font-semibold tracking-[0.3em] text-brand-gold uppercase">
            Mistrzowskie Krawiectwo Bespoke Warszawa
          </span>
        </motion.div>

        {/* Catchy Serif Headline — visible immediately for fast LCP */}
        <motion.h1
          id="hero-headline"
          initial={{ opacity: 1, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-brand-cream tracking-normal leading-[1.1] font-normal mb-6"
        >
          Twoja sylwetka. <br />
          <span className="italic text-brand-gold">Nasza pasja.</span> <br />
          Idealne dopasowanie.
        </motion.h1>

        {/* Dynamic USP subtitle */}
        <motion.p
          id="hero-subtext"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="font-sans text-stone-300 text-sm sm:text-base md:text-lg tracking-wide max-w-xl font-light leading-relaxed mb-12"
        >
          Szycie miarowe w tradycji <span className="text-brand-cream font-medium">Bespoke</span> oraz <span className="text-brand-cream font-medium">Su Misura</span>. Tworzymy ubiór, który nie tylko leży perfekcyjnie na Twoim ciele, ale opowiada własną rzemieślniczą historię.
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          id="hero-ctas"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          {/* Primary CTA */}
          <button
            id="hero-primary-cta"
            onClick={() => handleScrollToSegment('#rezerwacja')}
            className="w-full sm:w-auto font-sans text-xs font-semibold tracking-[0.2em] text-brand-pitch bg-brand-gold hover:bg-brand-gold/90 uppercase px-8 py-4.5 rounded-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-brand-gold/10 hover:shadow-brand-gold/20 group hover:-translate-y-0.5 cursor-pointer"
          >
            Zarezerwuj konsultację
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300 text-brand-pitch" />
          </button>

          {/* Secondary CTA */}
          <button
            id="hero-secondary-cta"
            onClick={() => handleScrollToSegment('#portfolio')}
            className="w-full sm:w-auto font-sans text-xs font-semibold tracking-[0.2em] text-brand-cream border border-stone-700 hover:border-brand-gold hover:bg-brand-pitch bg-transparent uppercase px-8 py-4.5 rounded-sm transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5 cursor-pointer"
          >
            Zobacz nasze realizacje
            <div className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
          </button>
        </motion.div>

        {/* Mini stats counter */}
        <motion.div
          id="hero-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-20 grid grid-cols-3 gap-8 md:gap-16 border-t border-brand-cream/10 pt-8 w-full max-w-2xl"
        >
          <div className="text-center">
            <p className="font-serif text-2xl md:text-3xl text-brand-gold font-medium">18+</p>
            <p className="font-sans text-[10px] tracking-widest uppercase text-stone-400 mt-1">lat tradycji</p>
          </div>
          <div className="text-center relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[1px] h-8 bg-brand-cream/10" />
            <p className="font-serif text-2xl md:text-3xl text-brand-gold font-medium">1200+</p>
            <p className="font-sans text-[10px] tracking-widest uppercase text-stone-400 mt-1">skrojonych garniturów</p>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-8 bg-brand-cream/10" />
          </div>
          <div className="text-center">
            <p className="font-serif text-2xl md:text-3xl text-brand-gold font-medium">100%</p>
            <p className="font-sans text-[10px] tracking-widest uppercase text-stone-400 mt-1">satysfakcji</p>
          </div>
        </motion.div>
      </div>

      {/* Elegant Fade effect boundary at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-brand-pitch to-transparent pointer-events-none" />
    </section>
  );
}
