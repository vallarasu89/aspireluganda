import { ScrollProgressBar } from '../../components/common/MotionPrimitives';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { LicensingHeroSection } from '../../sections/software-licensing/LicensingHeroSection';
import { LicensingStickyNavSection } from '../../sections/software-licensing/LicensingStickyNavSection';
import { LicensingRenewalsSection } from '../../sections/software-licensing/LicensingRenewalsSection';
import { LicensingSupportSection } from '../../sections/software-licensing/LicensingSupportSection';
import { LicensingTrainingSection } from '../../sections/software-licensing/LicensingTrainingSection';
import { CustomSoftwareDevSection } from '../../sections/software-licensing/CustomSoftwareDevSection';
import { LicensingClosingCtaSection } from '../../sections/software-licensing/LicensingClosingCtaSection';
import { LicensingFaqSection } from '../../sections/software-licensing/LicensingFaqSection';

export default function SoftwareLicensing() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-background)] text-[var(--color-ink-dark)]">
      <ScrollProgressBar />
      <Header overlayHero />
      <main className="flex-1">
        <LicensingHeroSection />
        <LicensingStickyNavSection />
        <LicensingRenewalsSection />
        <LicensingSupportSection />
        <LicensingTrainingSection />
        <CustomSoftwareDevSection />
        <LicensingClosingCtaSection />
        <LicensingFaqSection />
      </main>
      <Footer />
    </div>
  );
}
