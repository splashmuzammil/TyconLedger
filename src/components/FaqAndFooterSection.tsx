import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { TyconLogo } from './TyconLogo';

interface FaqAndFooterSectionProps {
  onOpenBooking: () => void;
  onLanguageToast: (nativeName: string) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function FaqAndFooterSection({
  onOpenBooking,
  onLanguageToast,
}: FaqAndFooterSectionProps) {
  const { copy } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Objection-Handling FAQ Accordion */}
      <section id="faq" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="lg:col-span-4"
            >
              <p className="text-sm font-semibold text-[#0F766E] mb-3">
                {copy.faq.kicker}
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0F2942] mb-4">
                {copy.faq.heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                {copy.faq.intro}
              </p>
              <a
                href="mailto:hello@tyconledger.com"
                className="text-sm font-semibold text-[#0F766E] hover:text-[#115E59] hover:underline underline-offset-4 transition-colors"
              >
                hello@tyconledger.com
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="lg:col-span-8 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200"
            >
              {copy.faq.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full px-6 lg:px-8 py-5 text-start flex items-center justify-between gap-6 hover:bg-slate-50/70 transition-colors duration-150"
                    >
                      <span className="text-base font-semibold text-[#0F2942] leading-snug">
                        {item.question}
                      </span>
                      <span
                        className="shrink-0 text-[#0F766E] transition-transform duration-200"
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2, ease: EASE }}
                          className="px-6 lg:px-8 pb-6 text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl"
                        >
                          {item.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final Conversion Band */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="rounded-xl bg-[#0F2942] text-white p-8 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-teal-300 tracking-[0.01em] mb-2">
                {copy.finalCta.kicker}
              </p>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-white mb-3">
                {copy.finalCta.heading}
              </h2>
              <p className="text-base text-slate-300 leading-relaxed tracking-[0.01em]">
                {copy.finalCta.body}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenBooking}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] bg-[#0F766E] hover:bg-[#148F86] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] text-white text-sm font-semibold rounded-lg shadow-xs hover:shadow-md transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <span>{copy.finalCta.button}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
              </button>
              <a
                href="mailto:hello@tyconledger.com"
                className="text-xs text-slate-300 hover:text-white transition-colors text-center lg:text-end"
              >
                {copy.finalCta.emailPrompt}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quiet Structured Editorial Footer */}
      <footer className="bg-[#F8FAFC] py-14 text-slate-600">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-200">
            <div className="md:col-span-5 space-y-4">
              <a href="#top" className="group inline-flex items-center">
                <TyconLogo size="sm" />
              </a>
              <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
                {copy.footer.summary}
              </p>
              <div className="pt-1">
                <LanguageSwitcher onSwitched={onLanguageToast} compact />
              </div>
            </div>

            <div className="md:col-span-2">
              <p className="text-xs font-semibold text-[#0F2942] mb-3">
                {copy.footer.navTitle}
              </p>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#services" className="hover:text-[#0F2942] transition-colors">
                    {copy.nav.services}
                  </a>
                </li>
                <li>
                  <a href="#platforms" className="hover:text-[#0F2942] transition-colors">
                    {copy.nav.platforms}
                  </a>
                </li>
                <li>
                  <a href="#deliverables" className="hover:text-[#0F2942] transition-colors">
                    {copy.nav.deliverables}
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[#0F2942] transition-colors">
                    {copy.nav.pricing}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#0F2942] transition-colors">
                    {copy.nav.faq}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-[#0F2942] mb-3">
                {copy.footer.practicesTitle}
              </p>
              <ul className="space-y-2 text-sm">
                {copy.footer.practices.map((practice) => (
                  <li key={practice}>{practice}</li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="text-xs font-semibold text-[#0F2942] mb-3">
                {copy.footer.contactTitle}
              </p>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="mailto:hello@tyconledger.com"
                    className="hover:text-[#0F2942] transition-colors"
                  >
                    hello@tyconledger.com
                  </a>
                </li>
                <li className="font-mono text-xs text-slate-500">{copy.footer.hours}</li>
                <li className="text-xs text-slate-500">{copy.footer.remoteTag}</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
              <p>
                &copy; {new Date().getFullYear()} {copy.footer.copyright}
              </p>
              <p className="font-mono text-xs font-medium text-[#0F2942]">
                @designed by SplashStudio.USA-Muzammil
              </p>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-4xl">
              {copy.footer.legalNotice}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
