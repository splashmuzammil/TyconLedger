import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { arCopy } from './locales/ar';
import { deCopy } from './locales/de';
import { enCopy } from './locales/en';
import { esCopy } from './locales/es';
import { frCopy } from './locales/fr';
import { urCopy } from './locales/ur';
import { zhCopy } from './locales/zh';
import {
  LanguageCode,
  LanguageMeta,
  SiteCopy,
  SUPPORTED_LANGUAGES,
} from './types';

const STORAGE_KEY = 'tyconledger_lang';

const LOCALE_MAP: Record<LanguageCode, SiteCopy> = {
  en: enCopy,
  es: esCopy,
  ar: arCopy,
  fr: frCopy,
  de: deCopy,
  zh: zhCopy,
  ur: urCopy,
};

function detectInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'en';

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
    if (saved && saved in LOCALE_MAP) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted iframes
  }

  const browserLang = (navigator.language || 'en').toLowerCase().split('-')[0];
  if (browserLang in LOCALE_MAP) {
    return browserLang as LanguageCode;
  }

  return 'en';
}

interface LanguageContextValue {
  lang: LanguageCode;
  meta: LanguageMeta;
  isRtl: boolean;
  copy: SiteCopy;
  setLanguage: (code: LanguageCode) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<LanguageCode>(detectInitialLanguage);

  const meta = useMemo(
    () => SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0],
    [lang]
  );

  const copy = LOCALE_MAP[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
    document.title = copy.meta.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', copy.meta.description);
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang, meta.dir, copy.meta.title, copy.meta.description]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      meta,
      isRtl: meta.dir === 'rtl',
      copy,
      setLanguage: setLang,
    }),
    [lang, meta, copy]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
