import { PROCESS_STEPS } from '../data';
import { Clock, CheckSquare } from 'lucide-react';

export default function Process() {
  return (
    <section id="proces" className="py-24 bg-brand-cream text-brand-pitch relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="font-mono text-[10px] tracking-[0.4em] text-brand-gold uppercase mb-3">
            SARTORIALNA PODRÓŻ KRUIZOWA
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-brand-pitch tracking-tight font-normal">
            Trzy Kroki do Twojego Dzieła Sztuki
          </h2>
          <div className="sewing-line text-brand-pitch/15 mt-6 max-w-xs mx-auto" />
          <p className="font-sans text-stone-500 text-xs md:text-sm font-light mt-4">
            Proces krojenia miarowego to relacja zaufania, cierpliwości i precyzji geometrycznej. Zobacz, jak rodzi się ubiór haute couture.
          </p>
        </div>

        {/* Minimal Timeline */}
        <div className="relative" id="timeline-container">
          
          {/* Horizontal stitch line for desktop */}
          <div className="absolute top-[138px] left-[15%] right-[15%] hidden lg:block">
            <div className="sewing-line text-brand-gold/30" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 relative z-10">
            {PROCESS_STEPS.map((step) => {
              return (
                <div
                  key={step.stepNumber}
                  id={`process-step-${step.stepNumber}`}
                  className="flex flex-col items-center text-center px-4 group"
                >
                  {/* Step bubble */}
                  <div className="relative mb-8">
                    <div className="w-20 h-20 rounded-full border border-brand-pitch/10 bg-brand-cream flex items-center justify-center font-serif text-3xl italic text-brand-gold font-semibold group-hover:border-brand-gold group-hover:scale-105 transition-all duration-500">
                      {String(step.stepNumber).padStart(2, '0')}
                    </div>
                    {/* Animated surround rings */}
                    <div className="absolute -inset-2 border border-brand-gold/15 rounded-full scale-70 group-hover:scale-100 transition-transform duration-500 opacity-0 group-hover:opacity-100" />
                  </div>

                  {/* Subtitle / Step metadata */}
                  <p className="font-mono text-[10px] tracking-widest text-brand-gold uppercase mb-2">
                    {step.subtitle}
                  </p>
                  
                  {/* Title */}
                  <h3 className="font-serif text-xl text-brand-pitch font-medium mb-4 group-hover:text-brand-gold transition-colors">
                    {step.title}
                  </h3>

                  {/* Desc */}
                  <p className="font-sans text-stone-500 text-xs leading-relaxed font-light mb-6 max-w-sm">
                    {step.description}
                  </p>

                  {/* Micro-details details */}
                  <div className="w-full bg-white/70 backdrop-blur-xs border border-brand-pitch/5 p-5 rounded-sm shadow-sm text-left mt-auto">
                    <div className="flex items-center gap-2 font-mono text-[9px] text-stone-400 uppercase tracking-wider mb-3">
                      <Clock className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      <span>Czas wizyty: {step.duration}</span>
                    </div>

                    <ul className="flex flex-col gap-2">
                      {step.details.map((detail, idx) => (
                        <li key={idx} className="flex gap-2 text-[11px] text-stone-600 font-light leading-snug">
                          <CheckSquare className="w-3.5 h-3.5 text-brand-gold shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
