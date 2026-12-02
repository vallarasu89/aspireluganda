import { useEffect } from 'react';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { CustomSoftwareCtaSection } from '../../sections/custom-software/CustomSoftwareCtaSection';
import { CustomSoftwareHeroSection } from '../../sections/custom-software/CustomSoftwareHeroSection';
import { CustomSoftwareOverviewSection } from '../../sections/custom-software/CustomSoftwareOverviewSection';
import { CustomSoftwareSolutionsSection } from '../../sections/custom-software/CustomSoftwareSolutionsSection';
import { DevelopmentApproachSection } from '../../sections/custom-software/DevelopmentApproachSection';
import { WhyCustomSoftwareSection } from '../../sections/custom-software/WhyCustomSoftwareSection';

const CUSTOM_SOFTWARE_TITLE = 'Custom Software Development | Aspirel Uganda';
const CUSTOM_SOFTWARE_DESCRIPTION =
  'Customised database, human resource management, and sales management systems built by Aspirel Uganda Limited around your operational workflows.';

export default function CustomSoftware() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = CUSTOM_SOFTWARE_TITLE;
    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') ?? null;
    if (metaDesc) {
      metaDesc.setAttribute('content', CUSTOM_SOFTWARE_DESCRIPTION);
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
        <CustomSoftwareHeroSection />
        <CustomSoftwareOverviewSection />
        <CustomSoftwareSolutionsSection />
        <DevelopmentApproachSection />
        <WhyCustomSoftwareSection />
        <CustomSoftwareCtaSection />
      </main>

      <Footer />
    </div>
  );
}
