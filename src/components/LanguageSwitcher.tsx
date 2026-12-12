import { Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageCode, SUPPORTED_LANGUAGES } from '../i18n/types';

interface LanguageSwitcherProps {
  onSwitched?: (nativeName: string) => void;
  compact?: boolean;
}

export function LanguageSwitcher({ onSwitched, compact = false }: LanguageSwitcherProps) {
  const { lang, copy, setLanguage } = useLanguage();

  const handleChange = (next: LanguageCode) => {
    setLanguage(next);
    const found = SUPPORTED_LANGUAGES.find((item) => item.code === next);
    if (found && onSwitched) {
      onSwitched(found.nativeName);
    }
  };

  return (
    <div className="inline-flex items-center gap-2 shrink-0">
      <Globe className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
      <label htmlFor={compact ? 'footer-lang-select' : 'hero-lang-select'} className="sr-only">
        {copy.languageSwitcher.ariaLabel}
      </label>
      <select
        id={compact ? 'footer-lang-select' : 'hero-lang-select'}
        aria-label={copy.languageSwitcher.ariaLabel}
        value={lang}
        onChange={(e) => handleChange(e.target.value as LanguageCode)}
        className="text-xs sm:text-sm font-medium text-[#0F2942] bg-white border border-slate-200 hover:border-[#0F766E] rounded-lg px-2.5 py-1.5 min-h-[38px] transition-colors cursor-pointer"
      >
        {SUPPORTED_LANGUAGES.map((item) => (
          <option key={item.code} value={item.code}>
            {item.nativeName} ({item.code.toUpperCase()})
          </option>
        ))}
      </select>
    </div>
  );
}
