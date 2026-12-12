import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { BookingModal } from './components/BookingModal';
import { DeliverablesAndProofSection } from './components/DeliverablesAndProofSection';
import { EngagementPopup } from './components/EngagementPopup';
import { FaqAndFooterSection } from './components/FaqAndFooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PlatformsSection } from './components/PlatformsSection';
import { PricingAndEstimatorSection } from './components/PricingAndEstimatorSection';
import { SecurityAndLeadershipSection } from './components/SecurityAndLeadershipSection';
import { SeoManager } from './components/SeoManager';
import { ServicesSection } from './components/ServicesSection';
import { QuotePreset } from './data/siteData';
import { LanguageProvider } from './i18n/LanguageContext';

function TyconLedgerApp() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [quotePreset, setQuotePreset] = useState<QuotePreset | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  const handleLanguageToast = useCallback(
    (nativeName: string) => {
      showToast(nativeName);
    },
    [showToast]
  );

  const openGeneralBooking = () => {
    setQuotePreset(null);
    setBookingOpen(true);
  };

  const openPresetBooking = (preset: QuotePreset) => {
    setQuotePreset(preset);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <SeoManager />
      <Navbar
        onOpenBooking={openGeneralBooking}
        onLanguageToast={handleLanguageToast}
      />

      <main>
        <HeroSection
          onOpenBooking={openGeneralBooking}
          onLanguageToast={handleLanguageToast}
        />
        <ServicesSection onSelectService={openPresetBooking} />
        <PlatformsSection />
        <DeliverablesAndProofSection />
        <PricingAndEstimatorSection onSelectQuote={openPresetBooking} />
        <SecurityAndLeadershipSection onOpenBooking={openGeneralBooking} />
        <FaqAndFooterSection
          onOpenBooking={openGeneralBooking}
          onLanguageToast={handleLanguageToast}
        />
      </main>

      <BookingModal
        isOpen={bookingOpen}
        initialQuote={quotePreset}
        onClose={() => setBookingOpen(false)}
        onNotify={showToast}
      />

      <EngagementPopup
        bookingOpen={bookingOpen}
        onOpenBooking={openGeneralBooking}
        toastMessage={toastMessage}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <TyconLedgerApp />
      </LanguageProvider>
    </MotionConfig>
  );
}
