import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import { useEffect } from 'react';
import logoMarkOnly from '../../assets/images/logo-mark-only.svg';
import customErpVisualImg from '../../assets/images/software-licensing/custom-erp-visual-banner.jpg';
import { ScrollProgressBar } from '../../components/common/MotionPrimitives';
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
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const emblemScale = useTransform(scrollYProgress, [0, 0.45, 1], [3.6, 0.5, 1.5]);
  const emblemRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-6, 0, 5]);

  useEffect(() => {
    window.scrollTo(0, 0);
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
    <div id="top" className="relative flex min-h-screen flex-col bg-white text-[#161b2a]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[6px] focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:font-semibold focus:text-[var(--color-accent-text)]"
      >
        Skip to main content
      </a>

      {/* Subtle Full-Page Scroll-Driven Masked 'A' Emblem Strictly Behind Content (z-0) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden select-none"
      >
        <motion.div
          style={
            {
              scale: prefersReducedMotion ? 1 : emblemScale,
              rotate: prefersReducedMotion ? 0 : emblemRotate,
              maskImage: `url(${logoMarkOnly})`,
              WebkitMaskImage: `url(${logoMarkOnly})`,
              maskPosition: 'center',
              WebkitMaskPosition: 'center',
              maskRepeat: 'no-repeat',
              WebkitMaskRepeat: 'no-repeat',
              maskSize: 'contain',
              WebkitMaskSize: 'contain',
            } as MotionStyle
          }
          className="relative h-[420px] w-[420px] opacity-[0.06] sm:h-[540px] sm:w-[540px]"
        >
          <img
            src={customErpVisualImg}
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#112587]/65 mix-blend-multiply" />
        </motion.div>
      </div>

      <ScrollProgressBar />
      <Header overlayHero />

      <main id="main-content" className="relative z-10 flex-1">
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
