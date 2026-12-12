import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_IMAGES } from '../data/siteData';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialImage } from './EditorialImage';

const EASE = [0.16, 1, 0.3, 1] as const;

export function PlatformsSection() {
  const { copy } = useLanguage();
  const [activeTab, setActiveTab] = useState<'qbo' | 'qbd' | 'ecosystem'>('qbd');
  const workflow =
    copy.platforms.workflows.find((item) => item.id === activeTab) ??
    copy.platforms.workflows[0];

  return (
    <section id="platforms" className="py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0F766E] mb-3">
              {copy.platforms.kicker}
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0F2942] mb-4">
              {copy.platforms.heading}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {copy.platforms.intro}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.platforms.kicker}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-end"
          >
            {copy.platforms.workflows.map((tab) => {
              const selected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-all duration-200 whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-white text-[#0F2942] shadow-xs'
                      : 'text-slate-600 hover:text-[#0F2942]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left editorial visual */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="group lg:col-span-5 relative rounded-xl overflow-hidden border border-slate-200 min-h-[280px] lg:min-h-[420px]"
          >
            <EditorialImage
              src={HERO_IMAGES.remoteDesk}
              alt={copy.platforms.imageAlt}
              fallbackTitle={copy.platforms.imageFallback}
              className="w-full h-full object-cover lg:h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091A2B]/90 via-[#091A2B]/50 to-transparent p-6 pt-16">
              <p className="text-sm font-medium text-white leading-snug">
                {workflow.caption}
              </p>
            </div>
          </motion.div>

          {/* Right interactive workflow detail */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#F8FAFC] border border-slate-200 rounded-xl p-7 lg:p-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={workflow.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE }}
              >
                <h3 className="text-2xl font-bold text-[#0F2942] tracking-tight mb-3">
                  {workflow.headline}
                </h3>
                <p className="text-base text-slate-600 leading-relaxed mb-8">
                  {workflow.lead}
                </p>

                <div className="space-y-6">
                  {workflow.steps.map((step, idx) => (
                    <div
                      key={step.title}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 pb-6 border-b border-slate-200 last:border-b-0 last:pb-0"
                    >
                      <div className="sm:col-span-4">
                        <p className="text-xs font-mono font-semibold text-[#0F766E] mb-1">
                          0{idx + 1}.
                        </p>
                        <h4 className="text-sm font-bold text-[#0F2942]">{step.title}</h4>
                      </div>
                      <p className="sm:col-span-8 text-sm text-slate-600 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
