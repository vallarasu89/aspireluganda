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
  return (
    <div id="top" className="min-h-screen bg-[var(--color-background)] text-[var(--color-body)]">
      <Header />
      <main>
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
