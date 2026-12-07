import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import engineeringHeroBg from '../../assets/images/engneering/engineering-hero-bg.jpg';
import logoMarkOnly from '../../assets/images/logo-mark-only.svg';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { EngineeringBoqSection } from '../../sections/construction/EngineeringBoqSection';
import { EngineeringChallengesSection } from '../../sections/construction/EngineeringChallengesSection';
import { EngineeringClientsSection } from '../../sections/construction/EngineeringClientsSection';
import { EngineeringClosingBannerSection } from '../../sections/construction/EngineeringClosingBannerSection';
import { EngineeringFaqSection } from '../../sections/construction/EngineeringFaqSection';
import { EngineeringHeroSection } from '../../sections/construction/EngineeringHeroSection';
import { EngineeringPortfolioSection } from '../../sections/construction/EngineeringPortfolioSection';
import { EngineeringServicesSection } from '../../sections/construction/EngineeringServicesSection';
import { EngineeringWorkflowSection } from '../../sections/construction/EngineeringWorkflowSection';

export default function EngineeringConstruction() {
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
          <img src={engineeringHeroBg} alt="" className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-[#112587]/65 mix-blend-multiply" />
        </motion.div>
      </div>

      <Header />
      <main id="main-content" className="relative z-10 flex-1">
        <EngineeringHeroSection />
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
