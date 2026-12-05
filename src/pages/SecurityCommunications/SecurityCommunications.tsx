import { ScrollProgressBar } from '../../components/common/MotionPrimitives';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { SecurityHeroSection } from '../../sections/security/SecurityHeroSection';
import { SecurityStickyNavSection } from '../../sections/security/SecurityStickyNavSection';
import { SecurityQuoteBarSection } from '../../sections/security/SecurityQuoteBarSection';
import { SecuritySurveillanceSection } from '../../sections/security/SecuritySurveillanceSection';
import { CommunicationsSection } from '../../sections/security/CommunicationsSection';
import { SecuritySupportSection } from '../../sections/security/SecuritySupportSection';
import { SecurityRfpDeskSection } from '../../sections/security/SecurityRfpDeskSection';
import { SecurityClosingCtaSection } from '../../sections/security/SecurityClosingCtaSection';
import { SecurityFaqSection } from '../../sections/security/SecurityFaqSection';

export function SecurityCommunications() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <ScrollProgressBar />
      <Header overlayHero />
      <main className="flex-1">
        <SecurityHeroSection />
        <SecurityStickyNavSection />
        <SecurityQuoteBarSection />
        <SecuritySurveillanceSection />
        <CommunicationsSection />
        <SecuritySupportSection />
        <SecurityRfpDeskSection />
        <SecurityClosingCtaSection />
        <SecurityFaqSection />
      </main>
      <Footer />
    </div>
  );
}
