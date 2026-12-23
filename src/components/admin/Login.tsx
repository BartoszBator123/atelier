import { useState, FormEvent } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { Scissors, Lock, User, Compass, ArrowLeft, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const { login, setViewState } = useAdmin();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    const success = login(username, password);
    setIsLoading(false);
    if (!success) {
      setError('Błędny token dostępu lub nazwa Administratora. Spróbuj ponownie.');
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream text-brand-pitch flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative luxury sewing background lines */}
      <div className="absolute inset-x-0 top-1/4 h-px sewing-line text-brand-gold/15 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-1/4 h-px sewing-line text-brand-gold/15 pointer-events-none" />
      <div className="absolute left-1/3 top-0 bottom-0 w-px sewing-line-vertical text-brand-gold/10 pointer-events-none hidden md:block" />
      <div className="absolute right-1/3 top-0 bottom-0 w-px sewing-line-vertical text-brand-gold/10 pointer-events-none hidden md:block" />

      {/* Back button */}
      <div className="absolute top-8 left-8 z-20">
        <button
          onClick={() => setViewState('public')}
          className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#a47e3c] hover:text-brand-pitch transition-colors uppercase cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Powrót do Atelier
        </button>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        {/* Brand Signet */}
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ rotate: -15, scale: 0.9 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="w-14 h-14 bg-brand-pitch border border-brand-gold/30 rounded-full flex items-center justify-center text-brand-gold mb-6 shadow-xl"
          >
            <Scissors className="w-6 h-6" />
          </motion.div>
          
          <h2 className="font-serif text-3xl tracking-wide text-brand-pitch font-normal">
            Atelier Igła & Nitka
          </h2>
          <p className="font-mono text-[9px] tracking-[0.45em] text-brand-gold uppercase mt-1.5">
            SARTORIALNY PANEL ZARZĄDZANIA
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white py-10 px-6 sm:px-10 border border-brand-pitch/5 shadow-2xl rounded-sm"
        >
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-red-50 border-l-2 border-red-500 p-4 rounded-sm flex items-start gap-3"
              >
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <div className="text-[11px] text-red-800 font-sans leading-relaxed">
                  {error}
                </div>
              </motion.div>
            )}

            {/* Hint Box (Beautiful, minimalist) */}
            <div className="bg-[#FAF8F5] border border-brand-gold/15 p-4 rounded-sm">
              <span className="font-mono text-[9px] text-[#a47e3c] tracking-widest uppercase block mb-1">
                KREDENCJA PREVIEW
              </span>
              <p className="text-[11px] text-stone-500 font-sans leading-normal">
                Użyj <strong>admin</strong> oraz hasła <strong>admin123</strong>, aby bezpiecznie przejść do pulpitu właściciela pracowni.
              </p>
            </div>

            <div>
              <label htmlFor="username" className="font-mono text-[10px] tracking-widest text-brand-pitch/70 uppercase block mb-2 font-semibold">
                Identyfikator Krawca / E-mail
              </label>
              <div className="relative rounded-sm shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                  <User className="w-4 h-4 shrink-0" />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#faf9f6] text-xs text-brand-pitch rounded-sm border border-brand-pitch/10 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all"
                  placeholder="Wpisz 'admin'"
                  autoComplete="username"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="font-mono text-[10px] tracking-widest text-brand-pitch/70 uppercase block mb-2 font-semibold">
                Sartorialny Kod Dostępu
              </label>
              <div className="relative rounded-sm shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                  <Lock className="w-4 h-4 shrink-0" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#faf9f6] text-xs text-brand-pitch rounded-sm border border-brand-pitch/10 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all"
                  placeholder="Wpisz 'admin123'"
                  autoComplete="current-password"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-sm text-xs font-semibold uppercase tracking-widest text-brand-cream bg-brand-pitch hover:bg-brand-pitch/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-gold disabled:opacity-50 transition-all duration-300 shadow-lg cursor-pointer"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <Compass className="w-4 h-4 animate-spin" />
                    WERYFIKACJA GEOMETRII...
                  </span>
                ) : (
                  'AUTORYZUJ WEJŚCIE DO ATELIER'
                )}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Quiet disclaimer in footer */}
        <p className="mt-8 text-center text-[10px] text-stone-500 font-mono tracking-wider">
          SYSTEM SARTORIAL SECURITY V4 © IGŁA & NITKA
        </p>
      </div>
    </div>
  );
}
