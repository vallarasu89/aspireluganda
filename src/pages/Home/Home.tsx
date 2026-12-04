import { ScrollProgressBar } from '../../components/common/MotionPrimitives';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { AutodeskFeatureSection } from '../../sections/home/AutodeskFeatureSection';
import { CaseStudiesSection } from '../../sections/home/CaseStudiesSection';
import { ClientsSection } from '../../sections/home/ClientsSection';
import { CoreBusinessAreasSection } from '../../sections/home/CoreBusinessAreasSection';
import { FaqSection } from '../../sections/home/FaqSection';
import { FinalCtaSection } from '../../sections/home/FinalCtaSection';
import { HeroSection } from '../../sections/home/HeroSection';
import { HowWeWorkSection } from '../../sections/home/HowWeWorkSection';
import { IndustriesSection } from '../../sections/home/IndustriesSection';
import { LogoRevealSection } from '../../sections/home/LogoRevealSection';
import { PartnersSection } from '../../sections/home/PartnersSection';
import { ProductsSection } from '../../sections/home/ProductsSection';
import { ReliabilitySection } from '../../sections/home/ReliabilitySection';
import { ServicesSection } from '../../sections/home/ServicesSection';
import { WhoWeAreSection } from '../../sections/home/WhoWeAreSection';
import { WhyAspirelSection } from '../../sections/home/WhyAspirelSection';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[6px] focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:font-semibold focus:text-[var(--color-accent-text)]"
      >
        Skip to main content
      </a>

      <ScrollProgressBar />
      <Header />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <WhoWeAreSection />
        <CoreBusinessAreasSection />
        <ServicesSection />
        <ProductsSection />
        <AutodeskFeatureSection />
        <IndustriesSection />
        <ReliabilitySection />
        <WhyAspirelSection />
        <ClientsSection />
        <CaseStudiesSection />
        <PartnersSection />
        <HowWeWorkSection />
        <LogoRevealSection />
        <FinalCtaSection />
        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
