import { ScrollProgressBar } from '../../components/common/MotionPrimitives';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { ProcurementHeroSection } from '../../sections/procurement/ProcurementHeroSection';
import { WhoItIsForSection } from '../../sections/procurement/WhoItIsForSection';
import { ProcurementPipelineSection } from '../../sections/procurement/ProcurementPipelineSection';
import { WhatWeSourceSection } from '../../sections/procurement/WhatWeSourceSection';
import { GlobalSourcingSection } from '../../sections/procurement/GlobalSourcingSection';
import { DocumentationBuyersSection } from '../../sections/procurement/DocumentationBuyersSection';
import { TrustedClientsSliderSection } from '../../sections/procurement/TrustedClientsSliderSection';
import { ProcurementFinalCtaSection } from '../../sections/procurement/ProcurementFinalCtaSection';
import { ProcurementFaqSection } from '../../sections/procurement/ProcurementFaqSection';

export default function CorporateProcurement() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background)]">
      <ScrollProgressBar />
      <Header overlayHero />
      <main id="main-content" className="flex-1">
        <ProcurementHeroSection />
        <WhoItIsForSection />
        <ProcurementPipelineSection />
        <WhatWeSourceSection />
        <GlobalSourcingSection />
        <DocumentationBuyersSection />
        <TrustedClientsSliderSection />
        <ProcurementFinalCtaSection />
        <ProcurementFaqSection />
      </main>
      <Footer />
    </div>
  );
}
