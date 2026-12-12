import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGES } from '../data/siteData';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialImage } from './EditorialImage';

interface SecurityAndLeadershipSectionProps {
  onOpenBooking: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function SecurityAndLeadershipSection({
  onOpenBooking,
}: SecurityAndLeadershipSectionProps) {
  const { copy } = useLanguage();

  return (
    <section id="security" className="border-b border-slate-200">
      {/* Dark Navy Onboarding & Security Band */}
      <div className="bg-[#0F2942] text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* 4-Step Onboarding Timeline */}
          <div className="pb-16 mb-16 border-b border-white/15">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="max-w-2xl mb-12"
            >
              <p className="text-sm font-semibold text-teal-300 tracking-[0.01em] mb-3">
                {copy.security.onboardingKicker}
              </p>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-white mb-4">
                {copy.security.onboardingHeading}
              </h2>
              <p className="text-base text-slate-300 leading-relaxed tracking-[0.01em]">
                {copy.security.onboardingIntro}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {copy.security.onboardingSteps.map((step, idx) => (
                <motion.div
                  key={step.index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE }}
                  className="pt-5 border-t border-white/20 hover:border-teal-300/60 transition-colors duration-200"
                >
                  <div className="flex items-baseline justify-between gap-2 mb-3">
                    <span className="font-mono text-sm font-semibold text-teal-300">
                      {step.index}
                    </span>
                    <span className="text-xs font-mono text-slate-300">{step.timing}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed tracking-[0.01em]">
                    {step.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Data Protection Standards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="lg:col-span-4"
            >
              <p className="text-sm font-semibold text-teal-300 tracking-[0.01em] mb-3">
                {copy.security.securityKicker}
              </p>
              <h3 className="text-2xl lg:text-3xl font-bold tracking-tight text-white mb-4">
                {copy.security.securityHeading}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed tracking-[0.01em]">
                {copy.security.securityIntro}
              </p>
            </motion.div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {copy.security.controls.map((control, idx) => (
                <motion.div
                  key={control.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE }}
                  className="p-6 rounded-xl bg-white/[0.04] border border-white/12 hover:bg-white/[0.07] hover:border-teal-300/35 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <h4 className="text-base font-bold text-white mb-2">{control.title}</h4>
                  <p className="text-sm text-slate-300 leading-relaxed tracking-[0.01em]">
                    {control.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Warm Human Leadership & Senior Oversight Section */}
      <div className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="group lg:col-span-5 relative rounded-xl overflow-hidden border border-slate-200 min-h-[360px] lg:min-h-[460px]"
            >
              <EditorialImage
                src={HERO_IMAGES.principal}
                alt={copy.security.principalAlt}
                fallbackTitle={copy.security.principalName}
                className="w-full h-full object-cover object-top lg:h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
              className="lg:col-span-7 flex flex-col justify-between py-2"
            >
              <div>
                <p className="text-sm font-semibold text-[#0F766E] mb-3">
                  {copy.security.leadershipKicker}
                </p>
                <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0F2942] mb-6">
                  {copy.security.leadershipHeading}
                </h2>

                <div className="space-y-4 text-base text-slate-600 leading-relaxed mb-8">
                  {copy.security.leadershipParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <p className="text-base font-bold text-[#0F2942]">
                    {copy.security.principalName}
                  </p>
                  <p className="text-sm text-slate-500">
                    {copy.security.principalRole}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="group inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-[#0F2942] border border-slate-300 hover:border-[#0F2942] hover:bg-slate-50 hover:-translate-y-0.5 active:translate-y-0 rounded-lg transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  <span>{copy.security.principalCta}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
