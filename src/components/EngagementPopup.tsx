import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageCode } from '../i18n/types';

const POPUP_COPY: Record<
  LanguageCode,
  {
    kicker: string;
    title: string;
    body: string;
    cta: string;
    dismiss: string;
  }
> = {
  en: {
    kicker: 'Free QuickBooks Diagnostic',
    title: 'Behind on QuickBooks Online or Desktop?',
    body: 'Get a fixed USD cleanup or monthly quote in a calm, no-judgment 20-minute call.',
    cta: 'Book Free Call',
    dismiss: 'Dismiss message',
  },
  es: {
    kicker: 'Diagnóstico Gratuito QuickBooks',
    title: '¿Atrasado en QuickBooks Online o Desktop?',
    body: 'Obtén una cotización fija en USD en una llamada tranquila de 20 minutos.',
    cta: 'Agendar Llamada',
    dismiss: 'Cerrar aviso',
  },
  ar: {
    kicker: 'تشخيص مجاني لـ QuickBooks',
    title: 'هل لديك أشهر متراكمة على QuickBooks؟',
    body: 'احصل على عرض سعر ثابت بالدولار خلال مكالمة هادئة ومجانية لمدة 20 دقيقة.',
    cta: 'احجز مكالمة مجانية',
    dismiss: 'إغلاق الرسالة',
  },
  fr: {
    kicker: 'Diagnostic QuickBooks Gratuit',
    title: 'En retard sur QuickBooks Online ou Desktop ?',
    body: 'Recevez un devis fixe en USD lors d’un appel serein et sans engagement de 20 min.',
    cta: 'Réserver un Appel',
    dismiss: 'Fermer le message',
  },
  de: {
    kicker: 'Kostenlose QuickBooks-Diagnose',
    title: 'Im Rückstand bei QuickBooks Online oder Desktop?',
    body: 'Erhalten Sie ein festes USD-Angebot in einem ruhigen 20-Minuten-Gespräch.',
    cta: 'Gespräch buchen',
    dismiss: 'Hinweis schließen',
  },
  zh: {
    kicker: '免费 QuickBooks 账套诊断',
    title: 'QuickBooks Online 或 Desktop 有积压账目？',
    body: '预约 20 分钟免费诊断通话，24 小时内获取美元固定清理或月结报价。',
    cta: '预约免费通话',
    dismiss: '关闭提示',
  },
  ur: {
    kicker: 'مفت QuickBooks جائزہ',
    title: 'کیا QuickBooks Online یا Desktop کھاتے التوا میں ہیں؟',
    body: 'پرسکون 20 منٹ کی مفت کال میں مقررہ USD فیس کا واضح تخمینہ حاصل کریں۔',
    cta: 'مفت کال بک کریں',
    dismiss: 'پیغام بند کریں',
  },
};

const DISMISS_KEY = 'tyconledger_popup_dismissed';

interface EngagementPopupProps {
  bookingOpen: boolean;
  onOpenBooking: () => void;
  toastMessage: string | null;
}

export function EngagementPopup({
  bookingOpen,
  onOpenBooking,
  toastMessage,
}: EngagementPopupProps) {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = window.sessionStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      dismissed = false;
    }
    if (dismissed) return;

    let dwellMet = false;
    let interacted = false;

    const maybeShow = () => {
      if (dwellMet && interacted) {
        setVisible(true);
      }
    };

    // Enforce >= 12s dwell time + scroll/interaction intent before displaying popup prompt
    const timer = window.setTimeout(() => {
      dwellMet = true;
      maybeShow();
    }, 12000);

    const onScrollOrIntent = () => {
      if (window.scrollY > 320) {
        interacted = true;
        maybeShow();
      }
    };

    window.addEventListener('scroll', onScrollOrIntent, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScrollOrIntent);
    };
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  const t = POPUP_COPY[lang];

  return (
    <>
      {/* Live Feedback Toast (Language switch, copy confirmation, etc.) */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key="feedback-toast"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 start-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-lg bg-[#0F2942] text-white text-sm font-medium shadow-lg border border-white/15"
          >
            <Check className="w-4 h-4 text-teal-300 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Post-dwell Engagement Popup Prompt (hidden while booking modal is open) */}
      <AnimatePresence>
        {visible && !bookingOpen && (
          <motion.aside
            key="engagement-popup"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            aria-label={t.kicker}
            className="fixed bottom-5 end-5 z-40 w-[calc(100vw-2.5rem)] max-w-sm bg-white border border-slate-200 rounded-xl shadow-xl p-5"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <p className="text-xs font-semibold text-[#0F766E]">{t.kicker}</p>
              <button
                type="button"
                aria-label={t.dismiss}
                onClick={handleDismiss}
                className="w-7 h-7 -mt-1 -me-1 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-[#0F2942] hover:bg-slate-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-sm font-bold text-[#0F2942] mb-1.5 leading-snug">
              {t.title}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">{t.body}</p>
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  handleDismiss();
                  onOpenBooking();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap"
              >
                <span>{t.cta}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={handleDismiss}
                className="text-xs font-medium text-slate-500 hover:text-[#0F2942] transition-colors px-2 py-2"
              >
                {t.dismiss}
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
