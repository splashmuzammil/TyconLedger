import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGES } from '../data/siteData';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialImage } from './EditorialImage';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onLanguageToast: (nativeName: string) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onOpenBooking, onLanguageToast }: HeroSectionProps) {
  const { copy } = useLanguage();
  const [k1, k2, k3] = copy.hero.kickerParts;

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
        {/* Top utility row: unboxed kicker + above-the-fold language selector */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-100">
          <p className="text-sm font-medium text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-[#0F766E] font-semibold">{k1}</span>
            <span aria-hidden="true">·</span>
            <span>{k2}</span>
            <span aria-hidden="true">·</span>
            <span>{k3}</span>
          </p>

          <LanguageSwitcher onSwitched={onLanguageToast} />
        </div>

        {/* Balanced 2-column stretched hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="lg:col-span-7 flex flex-col justify-between py-1"
          >
            <div>
              <h1
                className="font-bold tracking-tight text-[#0F2942] leading-[1.1] max-w-2xl mb-6"
                style={{ fontSize: 'clamp(2.2rem, 3.9vw, 3.55rem)' }}
              >
                {copy.hero.headline}
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                {copy.hero.subhead}
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] rounded-lg shadow-xs hover:shadow-md transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  <span>{copy.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                </button>

                <a
                  href="#estimator"
                  className="inline-flex items-center justify-center px-5 py-3.5 min-h-[48px] text-sm font-semibold text-[#0F2942] border border-slate-300 hover:border-[#0F2942] hover:bg-slate-50 hover:-translate-y-0.5 active:translate-y-0 rounded-lg transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  {copy.hero.secondaryCta}
                </a>
              </div>
            </div>

            {/* Quiet integration stack line (unboxed metadata) */}
            <div className="pt-6 border-t border-slate-200">
              <p className="text-xs font-medium text-slate-500 mb-2">
                {copy.hero.ecosystemLabel}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-slate-700">
                {copy.hero.ecosystemItems.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    {idx > 0 && (
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <span className="hover:text-[#0F766E] transition-colors duration-200">
                      {item}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right focal editorial photograph stretched to match text column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="group lg:col-span-5 relative rounded-xl overflow-hidden border border-slate-200 min-h-[320px] lg:min-h-[440px]"
          >
            <EditorialImage
              src={HERO_IMAGES.workspace}
              alt={copy.hero.imageAlt}
              fallbackTitle={copy.hero.imageFallback}
              className="w-full h-full object-cover lg:h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091A2B]/92 via-[#091A2B]/55 to-transparent p-6 pt-16">
              <p className="text-xs font-medium text-teal-200 mb-1">
                {copy.hero.imageKicker}
              </p>
              <p className="text-sm text-white leading-snug max-w-sm">
                {copy.hero.imageCaption}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column metrics strip placed cleanly below the hero split */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {copy.hero.metrics.map((metric, idx) => (
            <motion.div
              key={metric.value}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12 + idx * 0.06, ease: EASE }}
              className="space-y-1 p-3 -m-3 rounded-lg hover:bg-slate-50/90 transition-colors duration-200"
            >
              <p
                className="text-xl font-bold text-[#0F2942] tabular-nums tracking-tight"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {metric.value}
              </p>
              <p className="text-sm text-slate-600 leading-snug">{metric.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
