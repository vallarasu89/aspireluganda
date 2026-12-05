import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import logoMarkOnly from '../../assets/images/logo-mark-only.svg';
import heroOfficeEventImg from '../../assets/images/office/hero-office-event.png';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { CorporateOrdersSection } from '../../sections/office/CorporateOrdersSection';
import { EventHireSection } from '../../sections/office/EventHireSection';
import { FitnessEquipmentSection } from '../../sections/office/FitnessEquipmentSection';
import { KitchenHomeSection } from '../../sections/office/KitchenHomeSection';
import { OfficeClosingCtaSection } from '../../sections/office/OfficeClosingCtaSection';
import { OfficeFaqSection } from '../../sections/office/OfficeFaqSection';
import { OfficeFurnitureSection } from '../../sections/office/OfficeFurnitureSection';
import { OfficeHeroSection } from '../../sections/office/OfficeHeroSection';
import { OfficeQuoteBarSection } from '../../sections/office/OfficeQuoteBarSection';
import { OfficeStationerySection } from '../../sections/office/OfficeStationerySection';
import { OfficeStickyNavSection } from '../../sections/office/OfficeStickyNavSection';

export default function OfficeEventSupplies() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const emblemScale = useTransform(scrollYProgress, [0, 0.45, 1], [3.6, 0.5, 1.5]);
  const emblemRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-6, 0, 5]);

  return (
    <div id="top" className="relative flex min-h-screen flex-col bg-white text-[#0f172a]">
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
            src={heroOfficeEventImg}
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#112587]/65 mix-blend-multiply" />
        </motion.div>
      </div>

      <Header />
      <main id="main-content" className="relative z-10 flex-1">
        <OfficeHeroSection />
        <OfficeStickyNavSection />
        <OfficeQuoteBarSection />
        <OfficeStationerySection />
        <OfficeFurnitureSection />
        <KitchenHomeSection />
        <FitnessEquipmentSection />
        <EventHireSection />
        <CorporateOrdersSection />
        <OfficeClosingCtaSection />
        <OfficeFaqSection />
      </main>
      <Footer />
    </div>
  );
}
