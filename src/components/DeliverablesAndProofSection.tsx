import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

type DeliverableTab = 'pnl' | 'payouts' | 'cpa-pack';

const EASE = [0.16, 1, 0.3, 1] as const;

export function DeliverablesAndProofSection() {
  const { copy } = useLanguage();
  const [activeTab, setActiveTab] = useState<DeliverableTab>('pnl');

  return (
    <section id="deliverables" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Deliverables Preview Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0F766E] mb-3">
              {copy.deliverables.kicker}
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0F2942] mb-3">
              {copy.deliverables.heading}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {copy.deliverables.intro}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.deliverables.kicker}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-end"
          >
            {(
              [
                { id: 'pnl', label: copy.deliverables.tabs.pnl },
                { id: 'payouts', label: copy.deliverables.tabs.payouts },
                { id: 'cpa-pack', label: copy.deliverables.tabs.cpaPack },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-all duration-200 whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-white text-[#0F2942] shadow-xs'
                    : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Interactive Ledger Sample Frame */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden mb-16">
          <AnimatePresence mode="wait">
            {activeTab === 'pnl' && (
              <motion.div
                key="pnl"
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE }}
              >
                <div className="px-6 lg:px-8 py-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 bg-slate-50/70">
                  <div>
                    <h3 className="text-base font-bold text-[#0F2942]">
                      {copy.deliverables.pnl.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {copy.deliverables.pnl.subtitle}
                    </p>
                  </div>
                  <p className="text-xs font-mono text-[#0F766E] font-medium">
                    {copy.deliverables.pnl.status}
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-start border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs text-slate-500 font-medium">
                        <th className="py-3.5 px-6 lg:px-8 text-start">
                          {copy.deliverables.pnl.colCategory}
                        </th>
                        <th className="py-3.5 px-4 text-end font-mono">
                          {copy.deliverables.pnl.colCurrent}
                        </th>
                        <th className="py-3.5 px-4 text-end font-mono">
                          {copy.deliverables.pnl.colPrior}
                        </th>
                        <th className="py-3.5 px-6 lg:px-8 text-end font-mono">
                          {copy.deliverables.pnl.colChange}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {copy.deliverables.pnl.rows.map((row) => (
                        <tr
                          key={row.label}
                          className={`transition-colors duration-150 ${
                            row.bold
                              ? 'bg-slate-50/80 font-semibold text-[#0F2942]'
                              : 'text-slate-700 hover:bg-slate-50/60'
                          }`}
                        >
                          <td className="py-3.5 px-6 lg:px-8">{row.label}</td>
                          <td dir="ltr" className="py-3.5 px-4 text-end font-mono tabular-nums">
                            {row.current}
                          </td>
                          <td
                            dir="ltr"
                            className="py-3.5 px-4 text-end font-mono tabular-nums text-slate-500"
                          >
                            {row.prior}
                          </td>
                          <td
                            dir="ltr"
                            className={`py-3.5 px-6 lg:px-8 text-end font-mono tabular-nums ${
                              row.change.startsWith('+') ? 'text-[#0F766E]' : 'text-slate-600'
                            }`}
                          >
                            {row.change}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="px-6 lg:px-8 py-4 border-t border-slate-200 bg-[#F8FAFC] text-xs text-slate-600 leading-relaxed">
                  <span className="font-semibold text-[#0F2942]">
                    {copy.deliverables.pnl.notePrefix}
                  </span>{' '}
                  {copy.deliverables.pnl.noteBody}
                </div>
              </motion.div>
            )}

            {activeTab === 'payouts' && (
              <motion.div
                key="payouts"
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE }}
              >
                <div className="px-6 lg:px-8 py-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 bg-slate-50/70">
                  <div>
                    <h3 className="text-base font-bold text-[#0F2942]">
                      {copy.deliverables.payouts.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {copy.deliverables.payouts.subtitle}
                    </p>
                  </div>
                  <p className="text-xs font-mono text-[#0F766E] font-medium">
                    {copy.deliverables.payouts.status}
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-start border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs text-slate-500 font-medium">
                        <th className="py-3.5 px-6 lg:px-8 text-start">
                          {copy.deliverables.payouts.colComponent}
                        </th>
                        <th className="py-3.5 px-4 text-start">
                          {copy.deliverables.payouts.colMapping}
                        </th>
                        <th className="py-3.5 px-6 lg:px-8 text-end font-mono">
                          {copy.deliverables.payouts.colAmount}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {copy.deliverables.payouts.rows.map((row, idx) => {
                        const isFinal = idx >= copy.deliverables.payouts.rows.length - 2;
                        return (
                          <tr
                            key={row.line}
                            className={`transition-colors duration-150 ${
                              isFinal
                                ? 'bg-slate-50/80 font-semibold text-[#0F2942]'
                                : 'text-slate-700 hover:bg-slate-50/60'
                            }`}
                          >
                            <td className="py-3.5 px-6 lg:px-8">{row.line}</td>
                            <td className="py-3.5 px-4 font-mono text-xs text-slate-500">
                              {row.account}
                            </td>
                            <td
                              dir="ltr"
                              className={`py-3.5 px-6 lg:px-8 text-end font-mono tabular-nums ${
                                idx === copy.deliverables.payouts.rows.length - 1
                                  ? 'text-[#0F766E]'
                                  : ''
                              }`}
                            >
                              {row.amount}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="px-6 lg:px-8 py-4 border-t border-slate-200 bg-[#F8FAFC] text-xs text-slate-600 leading-relaxed">
                  <span className="font-semibold text-[#0F2942]">
                    {copy.deliverables.payouts.notePrefix}
                  </span>{' '}
                  {copy.deliverables.payouts.noteBody}
                </div>
              </motion.div>
            )}

            {activeTab === 'cpa-pack' && (
              <motion.div
                key="cpa-pack"
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE }}
              >
                <div className="px-6 lg:px-8 py-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 bg-slate-50/70">
                  <div>
                    <h3 className="text-base font-bold text-[#0F2942]">
                      {copy.deliverables.cpaPack.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {copy.deliverables.cpaPack.subtitle}
                    </p>
                  </div>
                  <p className="text-xs font-mono text-[#0F766E] font-medium">
                    {copy.deliverables.cpaPack.status}
                  </p>
                </div>

                <div className="divide-y divide-slate-100">
                  {copy.deliverables.cpaPack.items.map((item) => (
                    <div
                      key={item.code}
                      className="px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors duration-150"
                    >
                      <div className="flex items-start gap-4">
                        <span className="font-mono text-xs font-semibold text-[#0F766E] mt-1 shrink-0">
                          {item.code}
                        </span>
                        <div>
                          <h4 className="text-sm font-bold text-[#0F2942]">{item.title}</h4>
                          <p className="text-sm text-slate-600 mt-0.5">{item.scope}</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F766E] shrink-0">
                        <Check className="w-4 h-4" />
                        <span>{copy.deliverables.cpaPack.includedLabel}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Adjacent Client Outcomes & Attributable Testimonials */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
          >
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0F766E] mb-2">
                {copy.deliverables.outcomesKicker}
              </p>
              <h3 className="text-2xl lg:text-3xl font-bold tracking-tight text-[#0F2942]">
                {copy.deliverables.outcomesHeading}
              </h3>
            </div>

            <a
              href="https://www.linkedin.com/in/muhammad-mudassir-farooq-90b387262/details/recommendations/?detailScreenTabIndex=0"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] hover:text-[#115E59] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              <span>LinkedIn Recommendations</span>
              <span aria-hidden="true">↗</span>
            </a>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {copy.deliverables.caseStudies.map((study, idx) => (
              <motion.figure
                key={study.author}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE }}
                className="bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F766E]/40 hover:shadow-md"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-2">
                    {study.context} · {study.platform}
                  </p>
                  <p
                    className="text-lg font-bold text-[#0F2942] leading-snug mb-4 tabular-nums"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {study.metric}
                  </p>
                  <blockquote className="text-sm text-slate-600 leading-relaxed mb-6">
                    &ldquo;{study.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="pt-4 border-t border-slate-100">
                  <p className="text-sm font-semibold text-[#0F2942]">{study.author}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {study.role} · {study.company}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
