import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { TyconLogo } from './TyconLogo';

interface NavbarProps {
  onOpenBooking: () => void;
  onLanguageToast: (nativeName: string) => void;
}

export function Navbar({ onOpenBooking, onLanguageToast }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { copy } = useLanguage();

  const navLinks = [
    { href: '#services', label: copy.nav.services },
    { href: '#platforms', label: copy.nav.platforms },
    { href: '#deliverables', label: copy.nav.deliverables },
    { href: '#pricing', label: copy.nav.pricing },
    { href: '#faq', label: copy.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-shadow duration-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean logo wordmark */}
        <a
          href="#top"
          className="group inline-flex items-center whitespace-nowrap shrink-0"
        >
          <TyconLogo size="md" />
        </a>

        {/* Zone 2: Five concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#0F2942] transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#0F766E] after:scale-x-0 hover:after:scale-x-100 after:origin-center after:transition-transform after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 min-h-[40px] text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98] rounded-lg transition-all duration-200 shadow-xs hover:shadow-md whitespace-nowrap shrink-0"
          >
            {copy.nav.cta}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-4 shadow-lg"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 text-base font-medium text-slate-700 hover:text-[#0F2942] border-b border-slate-100 last:border-b-0 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-xs font-medium text-slate-500">
                {copy.languageSwitcher.label}
              </span>
              <LanguageSwitcher onSwitched={onLanguageToast} compact />
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 px-4 min-h-[44px] text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors"
            >
              {copy.nav.cta}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
