import { useEffect } from 'react';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { TrainingCoursesSection } from '../../sections/training/TrainingCoursesSection';
import { TrainingEnquiryCtaSection } from '../../sections/training/TrainingEnquiryCtaSection';
import { TrainingHeroSection } from '../../sections/training/TrainingHeroSection';
import { TrainingOverviewSection } from '../../sections/training/TrainingOverviewSection';
import { TrainingProcessSection } from '../../sections/training/TrainingProcessSection';
import { WhyTrainingSection } from '../../sections/training/WhyTrainingSection';

const TRAINING_TITLE = 'Software & Technical Training | Aspirel Uganda';
const TRAINING_DESCRIPTION =
  'Application-focused Autodesk and engineering software training offered on request for organisations and teams across Uganda through Aspirel Uganda Limited.';

export default function Training() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = TRAINING_TITLE;
    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') ?? null;
    if (metaDesc) {
      metaDesc.setAttribute('content', TRAINING_DESCRIPTION);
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
        <TrainingHeroSection />
        <TrainingOverviewSection />
        <TrainingCoursesSection />
        <WhyTrainingSection />
        <TrainingProcessSection />
        <TrainingEnquiryCtaSection />
      </main>

      <Footer />
    </div>
  );
}
