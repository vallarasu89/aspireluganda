import { useEffect } from 'react';
import { ScrollProgressBar } from '../../components/common/MotionPrimitives';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { BusinessSoftwareSection } from '../../sections/technology/BusinessSoftwareSection';
import { CustomSystemsSection } from '../../sections/technology/CustomSystemsSection';
import { DesignSoftwareSection } from '../../sections/technology/DesignSoftwareSection';
import { ItHardwareSection } from '../../sections/technology/ItHardwareSection';
import { SupportTrainingSection } from '../../sections/technology/SupportTrainingSection';
import { SurveyingDronesSection } from '../../sections/technology/SurveyingDronesSection';
import { TechFaqSection } from '../../sections/technology/TechFaqSection';
import { TechHeroSection } from '../../sections/technology/TechHeroSection';
import { TechIndustriesSection } from '../../sections/technology/TechIndustriesSection';
import { TechQuoteBarSection } from '../../sections/technology/TechQuoteBarSection';
import { TechQuoteSection } from '../../sections/technology/TechQuoteSection';
import { TechStickyNavSection } from '../../sections/technology/TechStickyNavSection';

export default function TechnologySolutions() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="top" className="flex min-h-screen flex-col bg-[#f8f9fb] text-[#161b2a]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[6px] focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:font-semibold focus:text-[var(--color-accent-text)]"
      >
        Skip to main content
      </a>

      <ScrollProgressBar />
      <Header overlayHero />

      <main id="main-content" className="flex-1">
        <TechHeroSection />
        <TechStickyNavSection />
        <TechQuoteBarSection />
        <DesignSoftwareSection />
        <BusinessSoftwareSection />
        <CustomSystemsSection />
        <ItHardwareSection />
        <SurveyingDronesSection />
        <SupportTrainingSection />
        <TechIndustriesSection />
        <TechQuoteSection />
        <TechFaqSection />
      </main>

      <Footer />
    </div>
  );
}
