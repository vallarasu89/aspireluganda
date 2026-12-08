import { ScrollProgressBar } from '../../components/common/MotionPrimitives';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { ImportersHeroSection } from '../../sections/importers/ImportersHeroSection';
import { ImportersWhyPartnerSection } from '../../sections/importers/ImportersWhyPartnerSection';
import { ImportersCategoriesSection } from '../../sections/importers/ImportersCategoriesSection';
import { ImportersProcessSection } from '../../sections/importers/ImportersProcessSection';
import { ImportersRfqSection } from '../../sections/importers/ImportersRfqSection';
import { ImportersCtaAndFaqSection } from '../../sections/importers/ImportersCtaAndFaqSection';

export default function ImportersRegionalTraders() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background)]">
      <ScrollProgressBar />
      <Header overlayHero />
      <main id="main-content" className="flex-1">
        <ImportersHeroSection />
        <ImportersWhyPartnerSection />
        <ImportersCategoriesSection />
        <ImportersProcessSection />
        <ImportersRfqSection />
        <ImportersCtaAndFaqSection />
      </main>
      <Footer />
    </div>
  );
}

