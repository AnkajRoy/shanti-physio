import { useCallback, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { ConditionsSection } from './components/ConditionsSection';
import { EquipmentSection } from './components/EquipmentSection';
import { FeesAccessibilitySection } from './components/FeesAccessibilitySection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InlineBookingSection } from './components/InlineBookingSection';
import { LocationContactSection } from './components/LocationContactSection';
import { MobileActionBar } from './components/MobileActionBar';
import { PolicyModal, type PolicyKey } from './components/PolicyModal';
import { PractitionerSection } from './components/PractitionerSection';
import { RatingsCrowdSection } from './components/RatingsCrowdSection';
import { TrustStrip } from './components/TrustStrip';
import { useLanguage } from './i18n/useLanguage';
import type { VisitType } from './services/booking';

export function App() {
  const { t } = useLanguage();
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [presetCondition, setPresetCondition] = useState<string | undefined>(undefined);
  const [presetVisitType, setPresetVisitType] = useState<VisitType>('in-clinic');
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  const openBooking = useCallback(
    (preset?: { condition?: string; visitType?: VisitType }) => {
      setPresetCondition(preset?.condition);
      setPresetVisitType(preset?.visitType ?? 'in-clinic');
      setBookingModalOpen(true);
    },
    [],
  );

  const handleSelectCondition = useCallback(
    (condition: string, visitType: VisitType) => {
      openBooking({ condition, visitType });
    },
    [openBooking],
  );

  const handleSelectTreatment = useCallback(
    (treatment: string) => {
      openBooking({ condition: treatment, visitType: 'in-clinic' });
    },
    [openBooking],
  );

  return (
    <div className="min-h-screen bg-canvas text-body">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.header.skipToContent}
      </a>

      <Header onOpenBooking={openBooking} />

      <main id="main-content">
        <Hero onOpenBooking={openBooking} />
        <TrustStrip />
        <ConditionsSection onSelectCondition={handleSelectCondition} />
        <EquipmentSection onSelectTreatment={handleSelectTreatment} />
        <PractitionerSection onOpenBooking={openBooking} />
        <GallerySection onSelectTreatment={handleSelectTreatment} />
        <RatingsCrowdSection />
        <FeesAccessibilitySection />
        <InlineBookingSection />
        <LocationContactSection />
      </main>

      <Footer onOpenPolicy={setActivePolicy} />
      <MobileActionBar />

      <BookingModal
        open={bookingModalOpen}
        initialCondition={presetCondition}
        initialVisitType={presetVisitType}
        onClose={() => setBookingModalOpen(false)}
      />

      <PolicyModal policy={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  );
}

export default App;
