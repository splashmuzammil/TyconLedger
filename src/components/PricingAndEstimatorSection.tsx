import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { PlatformOption, QuotePreset } from '../data/siteData';
import { useLanguage } from '../i18n/LanguageContext';
import { LocalizedPricingTier } from '../i18n/types';

interface PricingAndEstimatorSectionProps {
  onSelectQuote: (preset: QuotePreset) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function PricingAndEstimatorSection({
  onSelectQuote,
}: PricingAndEstimatorSectionProps) {
  const { copy } = useLanguage();
  const [platform, setPlatform] = useState<PlatformOption>('QuickBooks Online');
  const [transactions, setTransactions] = useState<number>(250);
  const [accounts, setAccounts] = useState<number>(4);
  const [hasEcommerce, setHasEcommerce] = useState<boolean>(false);
  const [hasPayroll, setHasPayroll] = useState<boolean>(false);
  const [hasForm5472, setHasForm5472] = useState<boolean>(false);
  const [catchupMonths, setCatchupMonths] = useState<number>(0);

  const estimate = useMemo(() => {
    let baseMonthly = 349;
    let tierIndex = 0;

    if (transactions > 350 || accounts > 6) {
      baseMonthly = 849;
      tierIndex = 2;
    } else if (transactions > 125 || accounts > 3) {
      baseMonthly = 549;
      tierIndex = 1;
    }

    const tierName = copy.pricing.tiers[tierIndex]?.name ?? 'Essential';
    const extraTxBlocks = transactions > 750 ? Math.ceil((transactions - 750) / 150) : 0;
    const extraAcctFee = accounts > 12 ? (accounts - 12) * 35 : 0;
    const desktopSupportFee = platform === 'QuickBooks Desktop' ? 50 : 0;
    const ecommerceFee = hasEcommerce ? 125 : 0;
    const payrollFee = hasPayroll ? 75 : 0;
    const form5472Fee = hasForm5472 ? 95 : 0;

    const monthlyTotal =
      baseMonthly +
      extraTxBlocks * 120 +
      extraAcctFee +
      desktopSupportFee +
      ecommerceFee +
      payrollFee +
      form5472Fee;

    const migrationFee = platform === 'Desktop to Online Migration' ? 499 : 0;
    const perMonthCatchup = Math.round((baseMonthly * 0.7) / 10) * 10;
    const catchupFee = catchupMonths > 0 ? Math.max(599, catchupMonths * perMonthCatchup) : 0;
    const oneTimeTotal = migrationFee + catchupFee;

    return {
      tierName,
      monthlyTotal,
      migrationFee,
      catchupFee,
      oneTimeTotal,
    };
  }, [
    copy.pricing.tiers,
    platform,
    transactions,
    accounts,
    hasEcommerce,
    hasPayroll,
    hasForm5472,
    catchupMonths,
  ]);

  const handleSelectTier = (tier: LocalizedPricingTier) => {
    onSelectQuote({
      sourceLabel: tier.name,
      recommendedTier: tier.name,
      monthlyEstimate: tier.price,
      oneTimeEstimate: 0,
      platform: 'QuickBooks Online',
      summaryLines: [
        `${copy.pricing.estimator.selectedPlanPrefix} ${tier.name} ($${tier.price} ${copy.pricing.perMonth})`,
        `${tier.transactions} · ${tier.accounts}`,
      ],
    });
  };

  const handleLockEstimate = () => {
    const est = copy.pricing.estimator;
    const addOns: string[] = [];
    if (hasEcommerce) addOns.push(est.addonEcommerce);
    if (hasPayroll) addOns.push(est.addonPayroll);
    if (hasForm5472) addOns.push(est.addonForm5472);

    const lines = [
      `${est.recommendedPrefix} ${estimate.tierName} ($${estimate.monthlyTotal.toLocaleString()} ${copy.pricing.perMonth})`,
      `${est.configLabel}: ${est.platformLabels[platform]}`,
      `${est.volumeLabel}: ~${transactions} ${est.txShort} · ${accounts} ${est.acctsShort}`,
    ];
    if (addOns.length > 0) {
      lines.push(addOns.join(' · '));
    }
    if (catchupMonths > 0) {
      lines.push(
        `${catchupMonths}${est.catchupLineSuffix}: ~$${estimate.catchupFee.toLocaleString()} (${est.oneTimeSuffix})`
      );
    }
    if (estimate.migrationFee > 0) {
      lines.push(
        `${est.migrationLineLabel}: $${estimate.migrationFee} (${est.oneTimeSuffix})`
      );
    }

    onSelectQuote({
      sourceLabel: est.customEstimateSource,
      recommendedTier: estimate.tierName,
      monthlyEstimate: estimate.monthlyTotal,
      oneTimeEstimate: estimate.oneTimeTotal,
      platform,
      summaryLines: lines,
    });
  };

  const est = copy.pricing.estimator;

  return (
    <section id="pricing" className="py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="max-w-2xl mb-12"
        >
          <p className="text-sm font-semibold text-[#0F766E] mb-3">
            {copy.pricing.kicker}
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0F2942] mb-4">
            {copy.pricing.heading}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {copy.pricing.intro}
          </p>
        </motion.div>

        {/* 3 Monthly Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {copy.pricing.tiers.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE }}
              className={`rounded-xl p-7 lg:p-8 flex flex-col justify-between border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                tier.highlighted
                  ? 'bg-[#0F2942] text-white border-[#0F2942]'
                  : 'bg-[#F8FAFC] text-[#0F2942] border-slate-200 hover:border-[#0F766E]/40'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-3">
                  <h3 className="text-xl font-bold tracking-tight">{tier.name}</h3>
                  {tier.kicker && (
                    <span className="text-xs font-medium text-teal-300">{tier.kicker}</span>
                  )}
                </div>

                <div className="flex items-baseline gap-1.5 mb-2">
                  <span
                    dir="ltr"
                    className="text-4xl font-bold tabular-nums tracking-tight"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    ${tier.price}
                  </span>
                  <span
                    className={`text-sm ${
                      tier.highlighted ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {copy.pricing.perMonth}
                  </span>
                </div>

                <p
                  className={`text-xs font-medium pb-5 mb-5 border-b ${
                    tier.highlighted
                      ? 'text-teal-200 border-white/15'
                      : 'text-slate-500 border-slate-200'
                  }`}
                >
                  {tier.transactions} · {tier.accounts}
                </p>

                <p
                  className={`text-sm leading-relaxed mb-6 ${
                    tier.highlighted ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  {tier.description}
                </p>

                <ul className="space-y-2.5 mb-8">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2.5 text-sm ${
                        tier.highlighted ? 'text-slate-100' : 'text-slate-700'
                      }`}
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          tier.highlighted ? 'text-teal-300' : 'text-[#0F766E]'
                        }`}
                        strokeWidth={2.25}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelectTier(tier)}
                className={`w-full py-3 px-4 min-h-[44px] rounded-lg text-sm font-semibold transition-all duration-200 active:scale-[0.98] whitespace-nowrap ${
                  tier.highlighted
                    ? 'bg-[#0F766E] hover:bg-[#148F86] text-white shadow-xs hover:shadow-md'
                    : 'bg-white border border-slate-300 text-[#0F2942] hover:border-[#0F2942] hover:bg-slate-50'
                }`}
              >
                {[copy.pricing.selectPlanPrefix, tier.name, copy.pricing.selectPlanSuffix]
                  .filter(Boolean)
                  .join(' ')}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Interactive Monthly & Catch-Up Scope Estimator */}
        <motion.div
          id="estimator"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="scroll-mt-24 rounded-xl border border-slate-200 bg-[#F8FAFC] overflow-hidden mb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Controls Column */}
            <div className="lg:col-span-7 p-7 lg:p-10 space-y-7">
              <div>
                <p className="text-xs font-semibold text-[#0F766E] mb-1.5">
                  {est.kicker}
                </p>
                <h3 className="text-2xl font-bold text-[#0F2942] tracking-tight">
                  {est.heading}
                </h3>
              </div>

              {/* Platform Selector */}
              <div>
                <label className="block text-sm font-semibold text-[#0F2942] mb-2.5">
                  {est.step1}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(
                    [
                      'QuickBooks Online',
                      'QuickBooks Desktop',
                      'Desktop to Online Migration',
                    ] as PlatformOption[]
                  ).map((opt) => {
                    const active = platform === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setPlatform(opt)}
                        className={`px-3 py-2.5 min-h-[44px] text-xs font-semibold rounded-lg border text-center transition-all duration-200 ${
                          active
                            ? 'bg-[#0F2942] text-white border-[#0F2942] shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        {est.platformLabels[opt]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Transactions Slider */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <label htmlFor="tx-slider" className="text-sm font-semibold text-[#0F2942]">
                    {est.step2}
                  </label>
                  <span className="font-mono text-sm font-semibold text-[#0F766E] tabular-nums">
                    ~{transactions} {est.perMonthUnit}
                  </span>
                </div>
                <input
                  id="tx-slider"
                  type="range"
                  min={50}
                  max={1000}
                  step={25}
                  value={transactions}
                  onChange={(e) => setTransactions(Number(e.target.value))}
                  className="w-full ledger-range"
                />
                <div dir="ltr" className="flex justify-between text-xs text-slate-500 mt-1.5 font-mono">
                  <span>50</span>
                  <span>350</span>
                  <span>750</span>
                  <span>1,000+</span>
                </div>
              </div>

              {/* Accounts Slider */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <label htmlFor="acct-slider" className="text-sm font-semibold text-[#0F2942]">
                    {est.step3}
                  </label>
                  <span className="font-mono text-sm font-semibold text-[#0F766E] tabular-nums">
                    {accounts} {accounts === 1 ? est.accountSingular : est.accountPlural}
                  </span>
                </div>
                <input
                  id="acct-slider"
                  type="range"
                  min={1}
                  max={15}
                  step={1}
                  value={accounts}
                  onChange={(e) => setAccounts(Number(e.target.value))}
                  className="w-full ledger-range"
                />
                <div dir="ltr" className="flex justify-between text-xs text-slate-500 mt-1.5 font-mono">
                  <span>1</span>
                  <span>6</span>
                  <span>12</span>
                  <span>15</span>
                </div>
              </div>

              {/* Specialized Add-ons */}
              <div>
                <p className="text-sm font-semibold text-[#0F2942] mb-2.5">
                  {est.step4}
                </p>
                <div className="space-y-2.5">
                  <label className="flex items-center justify-between gap-4 p-3 rounded-lg bg-white border border-slate-200 cursor-pointer hover:border-[#0F766E]/45 transition-colors duration-150">
                    <span className="flex items-center gap-3 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        checked={hasEcommerce}
                        onChange={(e) => setHasEcommerce(e.target.checked)}
                        className="w-4 h-4 accent-[#0F766E] rounded"
                      />
                      <span>{est.addonEcommerce}</span>
                    </span>
                    <span dir="ltr" className="font-mono text-xs text-slate-500 shrink-0">
                      +$125/mo
                    </span>
                  </label>

                  <label className="flex items-center justify-between gap-4 p-3 rounded-lg bg-white border border-slate-200 cursor-pointer hover:border-[#0F766E]/45 transition-colors duration-150">
                    <span className="flex items-center gap-3 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        checked={hasPayroll}
                        onChange={(e) => setHasPayroll(e.target.checked)}
                        className="w-4 h-4 accent-[#0F766E] rounded"
                      />
                      <span>{est.addonPayroll}</span>
                    </span>
                    <span dir="ltr" className="font-mono text-xs text-slate-500 shrink-0">
                      +$75/mo
                    </span>
                  </label>

                  <label className="flex items-center justify-between gap-4 p-3 rounded-lg bg-white border border-slate-200 cursor-pointer hover:border-[#0F766E]/45 transition-colors duration-150">
                    <span className="flex items-center gap-3 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        checked={hasForm5472}
                        onChange={(e) => setHasForm5472(e.target.checked)}
                        className="w-4 h-4 accent-[#0F766E] rounded"
                      />
                      <span>{est.addonForm5472}</span>
                    </span>
                    <span dir="ltr" className="font-mono text-xs text-slate-500 shrink-0">
                      +$95/mo
                    </span>
                  </label>
                </div>
              </div>

              {/* Historical Catch-up Slider */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <label htmlFor="catchup-slider" className="text-sm font-semibold text-[#0F2942]">
                    {est.step5}
                  </label>
                  <span className="font-mono text-sm font-semibold text-[#0F766E] tabular-nums">
                    {catchupMonths === 0
                      ? est.upToDate
                      : `${catchupMonths} ${
                          catchupMonths === 1 ? est.monthBehindSingular : est.monthBehindPlural
                        }`}
                  </span>
                </div>
                <input
                  id="catchup-slider"
                  type="range"
                  min={0}
                  max={24}
                  step={1}
                  value={catchupMonths}
                  onChange={(e) => setCatchupMonths(Number(e.target.value))}
                  className="w-full ledger-range"
                />
                <div dir="ltr" className="flex justify-between text-xs text-slate-500 mt-1.5 font-mono">
                  <span>0</span>
                  <span>6</span>
                  <span>12</span>
                  <span>24</span>
                </div>
              </div>
            </div>

            {/* Live Calculation Output Panel */}
            <div className="lg:col-span-5 bg-[#0F2942] text-white p-7 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-teal-300 mb-2">
                  {est.outputKicker}
                </p>
                <h4 className="text-xl font-bold tracking-tight mb-6">
                  {[est.recommendedPrefix, estimate.tierName, est.planWord]
                    .filter(Boolean)
                    .join(' ')}
                </h4>

                <div className="pb-6 mb-6 border-b border-white/15">
                  <p className="text-xs text-slate-300 mb-1">{est.estimatedMonthlyLabel}</p>
                  <div className="flex items-baseline gap-2">
                    <motion.span
                      key={estimate.monthlyTotal}
                      initial={{ opacity: 0.6, y: -3 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18 }}
                      dir="ltr"
                      className="text-5xl font-bold tabular-nums tracking-tight"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      ${estimate.monthlyTotal.toLocaleString()}
                    </motion.span>
                    <span className="text-sm text-slate-300">{copy.pricing.perMonth}</span>
                  </div>
                </div>

                <div className="space-y-3 text-sm mb-8">
                  <div className="flex items-center justify-between gap-2 text-slate-200">
                    <span>{est.configLabel}</span>
                    <span className="font-medium text-white text-end">
                      {est.platformLabels[platform]}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-slate-200">
                    <span>{est.volumeLabel}</span>
                    <span className="font-mono text-white tabular-nums">
                      {transactions} {est.txShort} · {accounts} {est.acctsShort}
                    </span>
                  </div>
                  {estimate.migrationFee > 0 && (
                    <div className="flex items-center justify-between gap-2 text-teal-200">
                      <span>{est.migrationLineLabel}</span>
                      <span className="font-mono font-semibold tabular-nums">
                        ${estimate.migrationFee.toLocaleString()} ({est.oneTimeSuffix})
                      </span>
                    </div>
                  )}
                  {estimate.catchupFee > 0 && (
                    <div className="flex items-center justify-between gap-2 text-teal-200">
                      <span>
                        {catchupMonths}
                        {est.catchupLineSuffix}
                      </span>
                      <span className="font-mono font-semibold tabular-nums">
                        ~${estimate.catchupFee.toLocaleString()} ({est.oneTimeSuffix})
                      </span>
                    </div>
                  )}
                  {estimate.oneTimeTotal === 0 && (
                    <div className="flex items-center justify-between gap-2 text-slate-300">
                      <span>{est.noOneTimeLabel}</span>
                      <span dir="ltr" className="font-mono tabular-nums">
                        $0
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleLockEstimate}
                  className="group w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 min-h-[48px] bg-[#0F766E] hover:bg-[#148F86] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] text-white text-sm font-semibold rounded-lg shadow-xs hover:shadow-md transition-all duration-200 mb-3"
                >
                  <span>{est.lockCta}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                </button>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {est.disclaimer}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Clean Competitive Comparison Table */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="max-w-2xl mb-8"
          >
            <p className="text-sm font-semibold text-[#0F766E] mb-2">
              {copy.pricing.comparison.kicker}
            </p>
            <h3 className="text-2xl lg:text-3xl font-bold tracking-tight text-[#0F2942]">
              {copy.pricing.comparison.heading}
            </h3>
          </motion.div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
            <table className="w-full text-start border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                  <th className="py-4 px-6 w-[22%] text-start">
                    {copy.pricing.comparison.colFactor}
                  </th>
                  <th className="py-4 px-5 text-[#0F2942] bg-[#F0FDFA] w-[22%] text-start">
                    {copy.pricing.comparison.colTycon}
                  </th>
                  <th className="py-4 px-5 w-[19%] text-start">
                    {copy.pricing.comparison.colInHouse}
                  </th>
                  <th className="py-4 px-5 w-[19%] text-start">
                    {copy.pricing.comparison.colHourlyCpa}
                  </th>
                  <th className="py-4 px-5 w-[18%] text-start">
                    {copy.pricing.comparison.colDiy}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {copy.pricing.comparison.rows.map((row) => (
                  <tr key={row.dimension} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-4 px-6 font-semibold text-[#0F2942]">{row.dimension}</td>
                    <td className="py-4 px-5 font-medium text-[#0F2942] bg-[#F0FDFA]/60">
                      {row.tycon}
                    </td>
                    <td className="py-4 px-5 text-slate-600">{row.inHouse}</td>
                    <td className="py-4 px-5 text-slate-600">{row.hourlyCpa}</td>
                    <td className="py-4 px-5 text-slate-600">{row.diy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
