import { useState, useEffect, useRef, FormEvent } from 'react';
import { Scissors, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function Footer() {
  const { addMessage, setViewState } = useAdmin();
  const [isSubscribed, setIsSubscribed] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleScrollToSegment = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const formEl = e.target as HTMLFormElement;
    const emailInput = formEl.querySelector('input[type="email"]') as HTMLInputElement;
    const email = emailInput?.value || 'klient-newsletter@domain.pl';

    addMessage({
      name: 'Subskrybent Newslettera',
      email: email,
      subject: 'Zgłoszenie do newslettera premium',
      message: `System zarejestrował nowy adres e-mail do subskrypcji biuletynu o wełnach Loro Piana i wizytach zagranicznych mistrzów: ${email}`
    });

    setIsSubscribed(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setIsSubscribed(false);
    }, 4500);
    formEl.reset();
  };

  return (
    <footer id="main-footer" className="bg-brand-pitch text-stone-400 py-16 border-t border-brand-cream/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          
          {/* Logo & Manifesto column */}
          <div className="md:col-span-5" id="footer-manifest">
            <a
              href="#"
              className="flex items-center gap-3 mb-6"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="w-9 h-9 border border-brand-gold/40 rounded-full flex items-center justify-center text-brand-gold">
                <Scissors className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base tracking-[0.2em] text-brand-cream uppercase leading-none font-medium">
                  Igła & Nitka
                </span>
                <span className="font-sans text-[8px] tracking-[0.4em] text-brand-gold uppercase leading-none mt-1">
                  Atelier Krawieckie
                </span>
              </div>
            </a>
            
            <p className="font-sans text-xs leading-relaxed max-w-sm text-stone-500 font-light mb-4">
              Od ponad osiemnastu lat rzeźbimy linie ramion i wydobywamy najdoskonalsze proporcje męskich i kobiecych sylwetek. Nasza marka opiera się na milenijnej tradycji rzemiosła miarowego.
            </p>
            
            <p className="font-sans text-[10px] text-stone-600 tracking-wider uppercase font-mono">
              Warszawa • Mysia 5 • Bespoke • Su Misura
            </p>
          </div>

          {/* Quick links & Sitemap column */}
          <div className="md:col-span-3 flex flex-col gap-4" id="footer-links">
            <h4 className="font-serif text-sm tracking-wider text-stone-200 font-semibold uppercase">
              Sartorialny Nawigator
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                { name: 'O naszym rzemiośle', href: '#o-nas' },
                { name: 'Nasze usługi', href: '#uslugi' },
                { name: 'Sartorialny Konfigurator', href: '#konfigurator' },
                { name: 'Proces współpracy', href: '#proces' },
                { name: 'Galeria realizacji', href: '#portfolio' },
                { name: 'Opinie Klientów', href: '#opinie' },
              ].map((link, idx) => (
                <li key={idx}>
                  <a
                     href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScrollToSegment(link.href);
                    }}
                    className="font-sans text-xs text-stone-500 hover:text-brand-gold transition-colors uppercase tracking-widest flex items-center gap-1 group"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Elegance newsletter column */}
          <div className="md:col-span-4 flex flex-col gap-4" id="footer-newsletter">
            <h4 className="font-serif text-sm tracking-wider text-stone-200 font-semibold uppercase">
              Chronique de l'Atelier
            </h4>
            <p className="font-sans text-xs text-stone-500 font-light leading-relaxed">
              Subskrybuj nasz rzemieślniczy pismo. Otrzymasz informacje o przylocie nowych partii wełen Super 180s od Scabal oraz terminach wizyt zagranicznych krawców.
            </p>

            {isSubscribed ? (
              <div className="bg-brand-gold/10 border border-brand-gold/25 p-3 rounded-sm flex items-center gap-2 text-brand-gold text-[11px] font-sans">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Zapisano pomyślnie na newsletter premium!</span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                className="mt-2 flex border border-brand-cream/10 rounded-sm overflow-hidden focus-within:border-brand-gold"
              >
                <input
                  type="email"
                  placeholder="Twój adres e-mail"
                  required
                  className="font-sans text-xs bg-brand-pitch text-brand-cream px-4 py-3 placeholder-stone-600 focus:outline-none w-full border-none focus:ring-0"
                />
                <button
                  type="submit"
                  className="bg-brand-gold text-brand-pitch font-sans text-[10px] font-semibold tracking-wider uppercase px-4 hover:bg-brand-gold/90 transition-colors cursor-pointer shrink-0"
                >
                  Dodaj
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Separator line with stitch design */}
        <div className="sewing-line text-brand-cream/10 my-8" />

        {/* Copy and credits without clutter or system labels */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-stone-600 font-mono">
          <p>© {new Date().getFullYear()} Atelier Krawieckie Igła & Nitka. Wszystkie prawa zastrzeżone.</p>
          <div className="flex gap-4 items-center flex-wrap justify-center">
            <span className="hover:text-stone-400 transition-colors cursor-pointer">POLITYKA PRYWATNOŚCI</span>
            <span>|</span>
            <span className="hover:text-stone-400 transition-colors cursor-pointer">SARTORIALNE WARUNKI USŁUG</span>
            <span>|</span>
            <button
              onClick={() => {
                setViewState('admin');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="text-[#a47e3c] hover:text-stone-300 font-semibold tracking-wider transition-colors uppercase cursor-pointer"
            >
              Panel Właściciela
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
