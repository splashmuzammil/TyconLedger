import { FormEvent, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, Check, Copy, X } from 'lucide-react';
import { PlatformOption, QuotePreset } from '../data/siteData';
import { useLanguage } from '../i18n/LanguageContext';

interface BookingModalProps {
  isOpen: boolean;
  initialQuote: QuotePreset | null;
  onClose: () => void;
  onNotify?: (message: string) => void;
}

const TIME_SLOTS = [
  '09:30 AM EST',
  '11:00 AM EST',
  '01:30 PM EST',
  '03:00 PM EST',
  '04:30 PM EST',
];

function getUpcomingBusinessDays(
  count: number,
  localeTag: string
): { iso: string; label: string }[] {
  const days: { iso: string; label: string }[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      const iso = cursor.toISOString().slice(0, 10);
      const label = cursor.toLocaleDateString(localeTag, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });
      days.push({ iso, label });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function BookingModal({
  isOpen,
  initialQuote,
  onClose,
  onNotify,
}: BookingModalProps) {
  const { meta, copy } = useLanguage();
  const businessDays = useMemo(
    () => getUpcomingBusinessDays(4, meta.localeTag),
    [meta.localeTag]
  );

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [platform, setPlatform] = useState<PlatformOption>('QuickBooks Online');
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[1]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ fullName?: string; email?: string; company?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedDayLabel = businessDays[selectedDayIdx]?.label ?? businessDays[0]?.label ?? '';

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setCopied(false);
      setErrors({});
      if (initialQuote) {
        setPlatform(initialQuote.platform);
      }
    }
  }, [isOpen, initialQuote]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const b = copy.booking;

  const validate = () => {
    const nextErrors: { fullName?: string; email?: string; company?: string } = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = b.errName;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = b.errEmail;
    }
    if (company.trim().length < 2) {
      nextErrors.company = b.errCompany;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    if (onNotify) {
      onNotify(b.titleSubmitted);
    }
  };

  const handleCopySummary = async () => {
    const summaryText = [
      'TyconLedger',
      `${b.summaryContact}: ${fullName} (${company})`,
      `${b.fieldEmail}: ${email}`,
      `${b.summaryPlatform}: ${b.platformOptions[platform]}`,
      `${b.reservedPrefix} ${selectedDayLabel} ${b.atWord} ${selectedSlot}`.trim(),
      initialQuote ? `${b.attachedScopeLabel}: ${initialQuote.summaryLines.join(' | ')}` : '',
      notes.trim() ? `${b.fieldNotes}: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      if (onNotify) onNotify(b.copiedSummary);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#091A2B]/70 backdrop-blur-xs overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-white rounded-xl border border-slate-200 shadow-2xl my-auto overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-6 sm:px-8 py-5 border-b border-slate-200 flex items-center justify-between gap-4 bg-[#F8FAFC]">
              <div>
                <h2
                  id="booking-modal-title"
                  className="text-lg sm:text-xl font-bold text-[#0F2942] tracking-tight"
                >
                  {submitted ? b.titleSubmitted : b.titleForm}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {submitted ? b.subtitleSubmitted : b.subtitleForm}
                </p>
              </div>
              <button
                type="button"
                aria-label={b.closeAria}
                onClick={onClose}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-[#0F2942] hover:bg-slate-200/70 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 max-h-[82vh] overflow-y-auto">
              {submitted ? (
                <div className="space-y-6">
                  <div className="p-5 rounded-lg bg-[#F0FDFA] border border-[#0F766E]/25 flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-full bg-[#0F766E] text-white inline-flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4" strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#0F2942]">
                        {b.reservedPrefix} {selectedDayLabel} {b.atWord} {selectedSlot}
                      </p>
                      <p className="text-sm text-slate-600 mt-1">
                        {b.confirmBodyPreEmail}{' '}
                        <span className="font-semibold text-[#0F2942]">{email}</span>{' '}
                        {b.confirmBodyMid}{' '}
                        <span className="font-semibold text-[#0F2942]">{company}</span>
                        {b.confirmBodyPost ? ` ${b.confirmBodyPost}` : '.'}
                      </p>
                    </div>
                  </div>

                  <div className="border border-slate-200 rounded-lg divide-y divide-slate-100 text-sm">
                    <div className="px-4 py-3 flex justify-between gap-4">
                      <span className="text-slate-500">{b.summaryContact}</span>
                      <span className="font-medium text-[#0F2942]">{fullName}</span>
                    </div>
                    <div className="px-4 py-3 flex justify-between gap-4">
                      <span className="text-slate-500">{b.summaryPlatform}</span>
                      <span className="font-medium text-[#0F2942]">
                        {b.platformOptions[platform]}
                      </span>
                    </div>
                    {initialQuote && initialQuote.monthlyEstimate > 0 && (
                      <div className="px-4 py-3 flex justify-between gap-4">
                        <span className="text-slate-500">{b.summaryMonthly}</span>
                        <span dir="ltr" className="font-mono font-semibold text-[#0F766E] tabular-nums">
                          ${initialQuote.monthlyEstimate.toLocaleString()} / mo
                        </span>
                      </div>
                    )}
                    {initialQuote && initialQuote.oneTimeEstimate > 0 && (
                      <div className="px-4 py-3 flex justify-between gap-4">
                        <span className="text-slate-500">{b.summaryOneTime}</span>
                        <span dir="ltr" className="font-mono font-semibold text-[#0F2942] tabular-nums">
                          ${initialQuote.oneTimeEstimate.toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#0F2942] border border-slate-300 hover:border-[#0F2942] rounded-lg transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                      <span>{copied ? b.copiedSummary : b.copySummary}</span>
                    </button>

                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#173A5C] rounded-lg transition-colors"
                    >
                      {b.doneCta}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {initialQuote && (
                    <div className="p-4 rounded-lg bg-[#F0FDFA] border border-[#0F766E]/25">
                      <p className="text-xs font-semibold text-[#0F766E] mb-1">
                        {b.attachedScopeLabel} · {initialQuote.sourceLabel}
                      </p>
                      <ul className="space-y-0.5 text-xs text-slate-700">
                        {initialQuote.summaryLines.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Day & Time Slot Picker */}
                  <div>
                    <p className="text-sm font-semibold text-[#0F2942] mb-2 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#0F766E]" />
                      <span>{b.selectWindowLabel}</span>
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                      {businessDays.map((day, idx) => {
                        const active = selectedDayIdx === idx;
                        return (
                          <button
                            key={day.iso}
                            type="button"
                            onClick={() => setSelectedDayIdx(idx)}
                            className={`px-3 py-2 min-h-[40px] text-xs font-semibold rounded-lg border transition-all duration-150 ${
                              active
                                ? 'bg-[#0F2942] text-white border-[#0F2942]'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                            }`}
                          >
                            {day.label}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const active = selectedSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            dir="ltr"
                            className={`px-3 py-1.5 min-h-[36px] text-xs font-mono font-medium rounded-md border transition-all duration-150 ${
                              active
                                ? 'bg-[#0F766E] text-white border-[#0F766E]'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Contact Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-medium text-[#0F2942] mb-1.5"
                      >
                        {b.fieldName}
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder={b.placeholderName}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border bg-white text-[#0F2942] placeholder:text-slate-400 ${
                          errors.fullName ? 'border-red-500' : 'border-slate-300 focus:border-[#0F766E]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-600 mt-1" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-sm font-medium text-[#0F2942] mb-1.5"
                      >
                        {b.fieldEmail}
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder={b.placeholderEmail}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border bg-white text-[#0F2942] placeholder:text-slate-400 ${
                          errors.email ? 'border-red-500' : 'border-slate-300 focus:border-[#0F766E]'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 mt-1" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-company"
                        className="block text-sm font-medium text-[#0F2942] mb-1.5"
                      >
                        {b.fieldCompany}
                      </label>
                      <input
                        id="booking-company"
                        type="text"
                        required
                        value={company}
                        onChange={(e) => {
                          setCompany(e.target.value);
                          if (errors.company) setErrors((prev) => ({ ...prev, company: undefined }));
                        }}
                        placeholder={b.placeholderCompany}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border bg-white text-[#0F2942] placeholder:text-slate-400 ${
                          errors.company ? 'border-red-500' : 'border-slate-300 focus:border-[#0F766E]'
                        }`}
                      />
                      {errors.company && (
                        <p className="text-xs text-red-600 mt-1" role="alert">
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-platform"
                        className="block text-sm font-medium text-[#0F2942] mb-1.5"
                      >
                        {b.fieldPlatform}
                      </label>
                      <select
                        id="booking-platform"
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value as PlatformOption)}
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-slate-300 bg-white text-[#0F2942] focus:border-[#0F766E]"
                      >
                        <option value="QuickBooks Online">
                          {b.platformOptions['QuickBooks Online']}
                        </option>
                        <option value="QuickBooks Desktop">
                          {b.platformOptions['QuickBooks Desktop']}
                        </option>
                        <option value="Desktop to Online Migration">
                          {b.platformOptions['Desktop to Online Migration']}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-sm font-medium text-[#0F2942] mb-1.5"
                    >
                      {b.fieldNotes}{' '}
                      <span className="text-slate-400 font-normal">{b.optionalTag}</span>
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={b.placeholderNotes}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#0F2942] placeholder:text-slate-400 focus:border-[#0F766E]"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-100">
                    <p className="text-xs text-slate-500">{b.confidentialNote}</p>
                    <button
                      type="submit"
                      className="px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] rounded-lg shadow-xs hover:shadow-md transition-all duration-200 whitespace-nowrap shrink-0"
                    >
                      {b.submitCta}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
