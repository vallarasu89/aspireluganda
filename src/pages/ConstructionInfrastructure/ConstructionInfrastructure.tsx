import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { ConstructionHeroSection } from '../../sections/construction/ConstructionHeroSection';
import { ConstructionStickyNavSection } from '../../sections/construction/ConstructionStickyNavSection';
import { ConstructionQuoteBarSection } from '../../sections/construction/ConstructionQuoteBarSection';
import { RoadSignageSection } from '../../sections/construction/RoadSignageSection';
import { BitumenSection } from '../../sections/construction/BitumenSection';
import { GabionsSection } from '../../sections/construction/GabionsSection';
import { GuardrailsSection } from '../../sections/construction/GuardrailsSection';
import { WaterEngineeringSection } from '../../sections/construction/WaterEngineeringSection';
import { ConstructionSurveyingSection } from '../../sections/construction/ConstructionSurveyingSection';
import { ProjectSupplyBoqSection } from '../../sections/construction/ProjectSupplyBoqSection';
import { ConstructionClosingCtaSection } from '../../sections/construction/ConstructionClosingCtaSection';
import { ConstructionFaqSection } from '../../sections/construction/ConstructionFaqSection';

export default function ConstructionInfrastructure() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-surface)]">
      <Header />
      <main id="main-content" className="flex-1">
        <ConstructionHeroSection />
        <ConstructionStickyNavSection />
        <ConstructionQuoteBarSection />
        <RoadSignageSection />
        <BitumenSection />
        <GabionsSection />
        <GuardrailsSection />
        <WaterEngineeringSection />
        <ConstructionSurveyingSection />
        <ProjectSupplyBoqSection />
        <ConstructionClosingCtaSection />
        <ConstructionFaqSection />
      </main>
      <Footer />
    </div>
  );
}
