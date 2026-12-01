import { useEffect } from 'react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { ConstructionHeroSection } from '../../sections/construction/ConstructionHeroSection';
import { EngineeringChallengesSection } from '../../sections/construction/EngineeringChallengesSection';
import { EngineeringPortfolioSection } from '../../sections/construction/EngineeringPortfolioSection';
import { EngineeringServicesSection } from '../../sections/construction/EngineeringServicesSection';
import { EngineeringClientsSection } from '../../sections/construction/EngineeringClientsSection';
import { EngineeringWorkflowSection } from '../../sections/construction/EngineeringWorkflowSection';
import { EngineeringBoqSection } from '../../sections/construction/EngineeringBoqSection';
import { EngineeringClosingBannerSection } from '../../sections/construction/EngineeringClosingBannerSection';
import { EngineeringFaqSection } from '../../sections/construction/EngineeringFaqSection';

export default function ConstructionInfrastructure() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="top" className="flex min-h-screen flex-col bg-[var(--color-surface)]">
      <Header />
      <main id="main-content" className="flex-1">
        {/* Strictly rendering the approved user-sent designs */}
        <ConstructionHeroSection />
        <EngineeringChallengesSection />
        <EngineeringPortfolioSection />
        <EngineeringServicesSection />
        <EngineeringClientsSection />
        <EngineeringWorkflowSection />
        <EngineeringBoqSection />
        <EngineeringClosingBannerSection />
        <EngineeringFaqSection />
      </main>
      <Footer />
    </div>
  );
}
