import { useEffect } from 'react';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { LogisticsCapabilitiesSection } from '../../sections/logistics/LogisticsCapabilitiesSection';
import { LogisticsCtaSection } from '../../sections/logistics/LogisticsCtaSection';
import { LogisticsHeroSection } from '../../sections/logistics/LogisticsHeroSection';
import { LogisticsOverviewSection } from '../../sections/logistics/LogisticsOverviewSection';
import { LogisticsProcessSection } from '../../sections/logistics/LogisticsProcessSection';
import { WhyLogisticsSection } from '../../sections/logistics/WhyLogisticsSection';

const LOGISTICS_TITLE = 'Logistics & Supply Chain Services | Aspirel Uganda';
const LOGISTICS_DESCRIPTION =
  'International sourcing corridors, order consolidation, customs compliance, and direct site dispatch across Uganda and East Africa.';

export default function Logistics() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = LOGISTICS_TITLE;
    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') ?? null;
    if (metaDesc) {
      metaDesc.setAttribute('content', LOGISTICS_DESCRIPTION);
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc !== null) {
        metaDesc.setAttribute('content', prevDesc);
      }
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background)] text-[var(--color-ink-dark)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[6px] focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:font-semibold focus:text-[var(--color-accent-text)]"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <LogisticsHeroSection />
        <LogisticsOverviewSection />
        <LogisticsCapabilitiesSection />
        <LogisticsProcessSection />
        <WhyLogisticsSection />
        <LogisticsCtaSection />
      </main>

      <Footer />
    </div>
  );
}
