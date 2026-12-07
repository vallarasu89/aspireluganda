import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import heroGovernmentImg from '../../assets/images/government-public-sector/hero-government.png';
import logoMarkOnly from '../../assets/images/logo-mark-only.svg';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { GovChallengesSection } from '../../sections/government-public-sector/GovChallengesSection';
import { GovClientsSection } from '../../sections/government-public-sector/GovClientsSection';
import { GovClosingCtaSection } from '../../sections/government-public-sector/GovClosingCtaSection';
import { GovFaqSection } from '../../sections/government-public-sector/GovFaqSection';
import { GovHeroSection } from '../../sections/government-public-sector/GovHeroSection';
import { GovProductsSection } from '../../sections/government-public-sector/GovProductsSection';
import { GovServicesSection } from '../../sections/government-public-sector/GovServicesSection';
import { GovTenderUploadSection } from '../../sections/government-public-sector/GovTenderUploadSection';
import { GovWorkflowSection } from '../../sections/government-public-sector/GovWorkflowSection';

export default function GovernmentPublicSector() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const emblemScale = useTransform(scrollYProgress, [0, 0.45, 1], [3.6, 0.5, 1.5]);
  const emblemRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-6, 0, 5]);

  return (
    <div id="top" className="relative flex min-h-screen flex-col bg-white text-[#161b2a]">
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
            src={heroGovernmentImg}
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#112587]/65 mix-blend-multiply" />
        </motion.div>
      </div>

      <Header />
      <main id="main-content" className="relative z-10 flex-1">
        <GovHeroSection />
        <GovChallengesSection />
        <GovProductsSection />
        <GovServicesSection />
        <GovClientsSection />
        <GovWorkflowSection />
        <GovTenderUploadSection />
        <GovClosingCtaSection />
        <GovFaqSection />
      </main>
      <Footer />
    </div>
  );
}
