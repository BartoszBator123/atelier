import { IMAGES } from '../data';
import { Shirt, Scissors, Award, Compass } from 'lucide-react';

export default function Philosophy() {
  const values = [
    {
      icon: Scissors,
      title: 'Pełna Unikalność (Bespoke)',
      desc: 'Nigdy nie szyjemy z gotowych szablonów fizycznych. Każdy klient ma wykreowany od zera rysowany kredą szablon, dopasowany milimetrowo do jego fizjologii.',
    },
    {
      icon: Shirt,
      title: 'Konstrukcja na płótnie (Full Canvas)',
      desc: 'Używamy wyłącznie naturalnych wkładów z włosia końskiego i lnu, zamiast sztywnych klejonek przemysłowych. Marynarka oddycha i dopasowuje się do sylwetki w miarę noszenia.',
    },
    {
      icon: Award,
      title: 'Najwyższa Selekcja Tkanin',
      desc: 'Pielęgnujemy relacje z najlepszymi tkalniami na świecie. Nasze wełny, kaszmiry, jedwabie i lny pochodzą bezpośrednio z Piemontu oraz Huddersfield.',
    },
  ];

  return (
    <section
      id="o-nas"
      className="py-24 bg-brand-cream text-brand-pitch relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Simple elegant layout - grid structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Column */}
          <div className="lg:col-span-5 relative" id="philosophy-visual">
            <div className="relative aspect-[3/4] rounded-sm overflow-hidden shadow-xl border border-brand-pitch/10">
              <img
                src={IMAGES.detail}
                alt="Detal pracy krawieckiej, ręczne szycie marynarki z wełny"
                width={960}
                height={717}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover select-none pointer-events-none hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-stone-950/5" />
            </div>

            {/* Float Badge / Label */}
            <div
              id="craftsman-badge"
              className="absolute -bottom-6 -right-6 bg-brand-pitch text-brand-cream p-6 md:p-8 rounded-sm max-w-xs shadow-2xl hidden md:block border border-brand-gold/10"
            >
              <div className="flex items-center gap-2 text-brand-gold font-mono text-[10px] tracking-widest uppercase mb-2">
                <Compass className="w-4 h-4 animate-spin-slow" />
                <span>Rękodzieło</span>
              </div>
              <p className="font-serif text-lg text-brand-cream font-light leading-snug">
                "Ubranie szyte na miarę to nie tylko wygoda – to szacunek do własnej obecności."
              </p>
              <p className="font-sans text-[10px] text-stone-400 tracking-wider uppercase mt-4">
                — Mistrz Krawiecki Atelier
              </p>
            </div>
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-7 flex flex-col justify-center" id="philosophy-content">
            <p className="font-mono text-[10px] tracking-[0.4em] text-brand-gold uppercase mb-4">
              NASZA FILOZOFIA — QUIET LUXURY
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-brand-pitch tracking-tight leading-tight font-normal mb-8">
              Krawiectwo bez kompromisów, tworzone z pokolenia na pokolenie.
            </h2>
            
            <div className="sewing-line text-brand-pitch/15 mb-8" />

            <p className="font-sans text-stone-600 text-sm md:text-base tracking-wide font-light leading-relaxed mb-6">
              W świecie zdominowanym przez błyskawiczną modę masową i powtarzalność, my stajemy po stronie <strong>trwałości i intencji</strong>. Atelier <strong>Igła & Nitka</strong> powstało, by celebrować klasyczny sznyt sartorialny z nowoczesnymi akcentami haute couture. 
            </p>
            <p className="font-sans text-stone-600 text-sm md:text-base tracking-wide font-light leading-relaxed mb-10">
              Nasze garnitury, płaszcze i suknie nie są produkowane – są konstruowane krok po kroku z matematyczną precyzją. Zwracamy uwagę na kierunek padania światła na strukturę nici wełnianych, ruch ciała podczas gestykulacji oraz odpowiednią miękkość kołnierzy. Dajemy Ci poczucie swobody określone mianem <em>Sprezzatura</em>.
            </p>

            {/* Dynamic Value List */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <div key={i} className="flex flex-col gap-3 group">
                    <div className="w-10 h-10 rounded-sm bg-brand-pitch flex items-center justify-center text-brand-gold">
                      <Icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="font-serif text-base text-brand-pitch font-medium">
                      {v.title}
                    </h3>
                    <p className="font-sans text-xs text-stone-500 leading-relaxed font-light">
                      {v.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Custom Section Sewing Separator */}
        <div className="mt-24 pt-4 text-center">
          <div className="sewing-line text-brand-pitch/15 max-w-md mx-auto" />
          <span className="inline-block px-4 bg-brand-cream relative -top-3.5 font-mono text-[10px] tracking-widest text-stone-400 uppercase">
            Szyte z uwalniającą starannością
          </span>
        </div>
      </div>
    </section>
  );
}
