import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { QuotePreset } from '../data/siteData';
import { useLanguage } from '../i18n/LanguageContext';
import { LocalizedService } from '../i18n/types';

interface ServicesSectionProps {
  onSelectService: (preset: QuotePreset) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { copy } = useLanguage();
  const [activeSegmentId, setActiveSegmentId] = useState<'smb' | 'ecommerce' | 'non-us-llc'>('smb');
  const activeSegment =
    copy.services.segments.find((seg) => seg.id === activeSegmentId) ??
    copy.services.segments[0];

  const handleServiceClick = (service: LocalizedService) => {
    onSelectService({
      sourceLabel: service.title,
      recommendedTier: service.title,
      monthlyEstimate: service.estimatedMonthly,
      oneTimeEstimate: service.estimatedOneTime,
      platform: service.defaultPlatform,
      summaryLines: [
        `${copy.pricing.estimator.requestedServicePrefix} ${service.title} (${service.priceAnchor} ${service.billingNote})`,
        `${copy.pricing.estimator.configLabel}: ${copy.pricing.estimator.platformLabels[service.defaultPlatform]}`,
      ],
    });
  };

  return (
    <section id="services" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="max-w-2xl mb-12"
        >
          <p className="text-sm font-semibold text-[#0F766E] mb-3">
            {copy.services.kicker}
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0F2942] mb-4">
            {copy.services.heading}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {copy.services.intro}
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid (7+5, 5+7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          {copy.services.items.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
              className={`group ${service.spanClass} bg-white border border-slate-200 rounded-xl p-7 lg:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F766E]/40 hover:shadow-md`}
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 mb-5 border-b border-slate-100">
                  <h3 className="text-xl font-bold text-[#0F2942] tracking-tight">
                    <span className="text-[#0F766E] me-2 font-mono text-base font-semibold">
                      {service.index}
                    </span>
                    {service.title}
                  </h3>
                  <div className="text-end shrink-0">
                    <span
                      className="text-lg font-semibold text-[#0F2942] tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {service.priceAnchor}
                    </span>
                    <span className="block text-xs text-slate-500">{service.billingNote}</span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-2.5 mb-8">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check
                        className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5"
                        strokeWidth={2.25}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-500">
                  {copy.services.fixedScopeNote}
                </span>
                <button
                  type="button"
                  onClick={() => handleServiceClick(service)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#115E59] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{copy.services.inquireCta}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Audience Segment Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="bg-white border border-slate-200 rounded-xl p-7 lg:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-200">
            <div>
              <p className="text-xs font-semibold text-[#0F766E] mb-1.5">
                {copy.services.audienceKicker}
              </p>
              <h3 className="text-2xl font-bold text-[#0F2942] tracking-tight">
                {copy.services.audienceHeading}
              </h3>
            </div>

            <div
              role="tablist"
              aria-label={copy.services.audienceKicker}
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
            >
              {copy.services.segments.map((segment) => {
                const isActive = segment.id === activeSegment.id;
                return (
                  <button
                    key={segment.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveSegmentId(segment.id)}
                    className={`px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-all duration-200 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-[#0F2942] shadow-xs'
                        : 'text-slate-600 hover:text-[#0F2942]'
                    }`}
                  >
                    {segment.label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSegment.id}
              role="tabpanel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5">
                <h4 className="text-xl font-bold text-[#0F2942] mb-3 leading-snug">
                  {activeSegment.headline}
                </h4>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                  {activeSegment.summary}
                </p>
                <p className="text-xs text-slate-500">
                  {copy.services.typicalStackLabel} ·{' '}
                  <span className="text-slate-700 font-medium">{activeSegment.typicalStack}</span>
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeSegment.bullets.map((bullet, idx) => (
                  <div
                    key={bullet}
                    className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200/80 hover:border-[#0F766E]/35 transition-colors duration-200"
                  >
                    <p className="text-xs font-mono font-semibold text-[#0F766E] mb-1.5">
                      0{idx + 1}.
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">{bullet}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
