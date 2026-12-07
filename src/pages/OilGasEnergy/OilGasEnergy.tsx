import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import logoMarkOnly from '../../assets/images/logo-mark-only.svg';
import heroOilGasImg from '../../assets/images/oil-gas-energy/hero-oil-gas.png';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { OilGasChallengesSection } from '../../sections/oil-gas-energy/OilGasChallengesSection';
import { OilGasClientsSection } from '../../sections/oil-gas-energy/OilGasClientsSection';
import { OilGasClosingCtaSection } from '../../sections/oil-gas-energy/OilGasClosingCtaSection';
import { OilGasFaqSection } from '../../sections/oil-gas-energy/OilGasFaqSection';
import { OilGasFrameworkSection } from '../../sections/oil-gas-energy/OilGasFrameworkSection';
import { OilGasHeroSection } from '../../sections/oil-gas-energy/OilGasHeroSection';
import { OilGasProductsSection } from '../../sections/oil-gas-energy/OilGasProductsSection';
import { OilGasRfqSection } from '../../sections/oil-gas-energy/OilGasRfqSection';
import { OilGasServicesSection } from '../../sections/oil-gas-energy/OilGasServicesSection';

export default function OilGasEnergy() {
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
            src={heroOilGasImg}
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#112587]/65 mix-blend-multiply" />
        </motion.div>
      </div>

      <Header />
      <main id="main-content" className="relative z-10 flex-1">
        <OilGasHeroSection />
        <OilGasChallengesSection />
        <OilGasProductsSection />
        <OilGasServicesSection />
        <OilGasClientsSection />
        <OilGasFrameworkSection />
        <OilGasRfqSection />
        <OilGasClosingCtaSection />
        <OilGasFaqSection />
      </main>
      <Footer />
    </div>
  );
}
