import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollProgressBar } from '../../components/common/MotionPrimitives';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { AecCollectionSection } from '../../sections/autodesk/AecCollectionSection';
import { AutodeskFaqSection } from '../../sections/autodesk/AutodeskFaqSection';
import { AutodeskFormaSection } from '../../sections/autodesk/AutodeskFormaSection';
import { AutodeskHeroSection } from '../../sections/autodesk/AutodeskHeroSection';
import { AutodeskQuoteSection } from '../../sections/autodesk/AutodeskQuoteSection';
import { AutodeskStickyNavSection } from '../../sections/autodesk/AutodeskStickyNavSection';
import { BrochuresSection } from '../../sections/autodesk/BrochuresSection';
import { CollectionComparisonSection } from '../../sections/autodesk/CollectionComparisonSection';
import { EnablementSection } from '../../sections/autodesk/EnablementSection';
import { MediaEntertainmentSection } from '../../sections/autodesk/MediaEntertainmentSection';
import { PdmcSection } from '../../sections/autodesk/PdmcSection';

export default function AutodeskSoftware() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = 'Autodesk Software in Uganda | Aspirel';
    return () => {
      document.title =
        'Home | Aspirel Uganda — Software, Industrial Supplies & Corporate Procurement';
    };
  }, []);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
      const frameId = requestAnimationFrame(() => {
        setTimeout(scrollToTarget, 60);
      });
      return () => cancelAnimationFrame(frameId);
    }

    window.scrollTo(0, 0);
  }, [hash]);

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f9fb] text-[#161b2a]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[6px] focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:font-semibold focus:text-[var(--color-accent-text)]"
      >
        Skip to main content
      </a>

      <ScrollProgressBar />
      <Header overlayHero />

      <main id="main-content" className="flex-1">
        <AutodeskHeroSection />
        <AutodeskStickyNavSection />
        <AecCollectionSection />
        <PdmcSection />
        <AutodeskFormaSection />
        <MediaEntertainmentSection />
        <CollectionComparisonSection />
        <BrochuresSection />
        <EnablementSection />
        <AutodeskQuoteSection />
        <AutodeskFaqSection />
      </main>

      <Footer />
    </div>
  );
}
