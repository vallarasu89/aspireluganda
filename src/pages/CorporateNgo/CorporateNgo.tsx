import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import heroCorporateNgoImg from '../../assets/images/corporate-ngo/hero-corporate-ngo.png';
import logoMarkOnly from '../../assets/images/logo-mark-only.svg';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { CorporateNgoChallengesSection } from '../../sections/corporate-ngo/CorporateNgoChallengesSection';
import { CorporateNgoClientsSection } from '../../sections/corporate-ngo/CorporateNgoClientsSection';
import { CorporateNgoClosingCtaSection } from '../../sections/corporate-ngo/CorporateNgoClosingCtaSection';
import { CorporateNgoFaqSection } from '../../sections/corporate-ngo/CorporateNgoFaqSection';
import { CorporateNgoHeroSection } from '../../sections/corporate-ngo/CorporateNgoHeroSection';
import { CorporateNgoPortfolioSection } from '../../sections/corporate-ngo/CorporateNgoPortfolioSection';
import { CorporateNgoRequisitionSection } from '../../sections/corporate-ngo/CorporateNgoRequisitionSection';
import { CorporateNgoServicesSection } from '../../sections/corporate-ngo/CorporateNgoServicesSection';
import { CorporateNgoWorkflowSection } from '../../sections/corporate-ngo/CorporateNgoWorkflowSection';

export default function CorporateNgo() {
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
            src={heroCorporateNgoImg}
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#112587]/65 mix-blend-multiply" />
        </motion.div>
      </div>

      <Header />
      <main id="main-content" className="relative z-10 flex-1">
        <CorporateNgoHeroSection />
        <CorporateNgoChallengesSection />
        <CorporateNgoPortfolioSection />
        <CorporateNgoServicesSection />
        <CorporateNgoClientsSection />
        <CorporateNgoWorkflowSection />
        <CorporateNgoRequisitionSection />
        <CorporateNgoClosingCtaSection />
        <CorporateNgoFaqSection />
      </main>
      <Footer />
    </div>
  );
}
