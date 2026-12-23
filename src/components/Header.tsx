import { useState, useEffect } from 'react';
import { Menu, X, Scissors } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O Atelier', href: '#o-nas' },
    { name: 'Usługi & Cennik', href: '#uslugi' },
    { name: 'Sartorialny Konfigurator', href: '#konfigurator' },
    { name: 'Proces współpracy', href: '#proces' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Opinie', href: '#opinie' },
  ];

  const handleScrollToSegment = (id: string) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-cream/95 backdrop-blur-md py-4 border-b border-brand-pitch/10 shadow-sm'
          : 'bg-transparent py-6 border-b border-brand-pitch/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <a
          href="#"
          id="logo-brand"
          className="flex items-center gap-3 group"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <div className="relative flex items-center justify-center w-10 h-10 border border-brand-gold/40 rounded-full bg-brand-cream group-hover:border-brand-gold transition-colors duration-500">
            <Scissors className="w-4 h-4 text-brand-gold group-hover:rotate-45 transition-transform duration-500" />
            <div className="absolute inset-0 bg-brand-gold/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg tracking-[0.25em] text-brand-pitch uppercase leading-none font-medium">
              Igła & Nitka
            </span>
            <span className="font-sans text-[9px] tracking-[0.4em] text-brand-gold uppercase leading-none mt-1">
              Atelier Krawieckie
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-10">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="font-sans text-xs tracking-widest text-brand-pitch/80 hover:text-brand-gold transition-colors uppercase py-2 relative group"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollToSegment(link.href);
                  }}
                >
                  {link.name}
                  {/* Premium Underline Hover effect */}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-gold transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="h-6 w-[1px] bg-brand-pitch/10" />

          <a
            href="#rezerwacja"
            id="book-consultation-nav"
            className="font-sans text-[11px] font-semibold tracking-[0.2em] text-brand-cream bg-brand-pitch hover:bg-brand-gold transition-all duration-300 uppercase px-6 py-2.5 rounded-sm shadow-sm flex items-center gap-2 group"
            onClick={(e) => {
              e.preventDefault();
              handleScrollToSegment('#rezerwacja');
            }}
          >
            Konsultacja
            <span className="w-1.5 h-1.5 rounded-full bg-brand-cream group-hover:scale-150 transition-transform duration-300" />
          </a>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          id="mobile-nav-toggle"
          className="lg:hidden text-brand-pitch hover:text-brand-gold p-1 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden w-full bg-brand-cream/98 backdrop-blur-lg border-b border-brand-pitch/10 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              <ul className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="font-sans text-xs tracking-widest text-brand-pitch/80 hover:text-brand-gold uppercase block py-2 transition-colors border-b border-brand-pitch/5"
                      onClick={(e) => {
                        e.preventDefault();
                        handleScrollToSegment(link.href);
                      }}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              
              <div className="sewing-line text-brand-pitch/10 my-2" />

              <a
                href="#rezerwacja"
                id="mobile-book-btn"
                className="font-sans text-xs font-semibold tracking-widest text-center text-brand-cream bg-brand-pitch hover:bg-brand-gold uppercase py-3.5 rounded-sm block"
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollToSegment('#rezerwacja');
                }}
              >
                Zarezerwuj Konsultację
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
