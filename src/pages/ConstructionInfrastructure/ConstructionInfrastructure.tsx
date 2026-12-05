import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import logoMarkOnly from '../../assets/images/logo-mark-only.svg';
import heroHighwayImg from '../../assets/images/construction/hero-highway.jpg';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { BitumenSection } from '../../sections/construction/BitumenSection';
import { ConstructionClosingCtaSection } from '../../sections/construction/ConstructionClosingCtaSection';
import { ConstructionFaqSection } from '../../sections/construction/ConstructionFaqSection';
import { ConstructionHeroSection } from '../../sections/construction/ConstructionHeroSection';
import { ConstructionQuoteBarSection } from '../../sections/construction/ConstructionQuoteBarSection';
import { ConstructionStickyNavSection } from '../../sections/construction/ConstructionStickyNavSection';
import { ConstructionSurveyingSection } from '../../sections/construction/ConstructionSurveyingSection';
import { GabionsSection } from '../../sections/construction/GabionsSection';
import { GuardrailsSection } from '../../sections/construction/GuardrailsSection';
import { ProjectSupplyBoqSection } from '../../sections/construction/ProjectSupplyBoqSection';
import { RoadSignageSection } from '../../sections/construction/RoadSignageSection';
import { WaterEngineeringSection } from '../../sections/construction/WaterEngineeringSection';

export default function ConstructionInfrastructure() {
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
          <img src={heroHighwayImg} alt="" className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-[#112587]/65 mix-blend-multiply" />
        </motion.div>
      </div>

      <Header />
      <main id="main-content" className="relative z-10 flex-1">
        <ConstructionHeroSection />
        <ConstructionStickyNavSection />
        <ConstructionQuoteBarSection />
        <RoadSignageSection />
        <BitumenSection />
        <GabionsSection />
        <GuardrailsSection />
        <WaterEngineeringSection />
        <ConstructionSurveyingSection />
        <ProjectSupplyBoqSection />
        <ConstructionClosingCtaSection />
        <ConstructionFaqSection />
      </main>
      <Footer />
    </div>
  );
}
