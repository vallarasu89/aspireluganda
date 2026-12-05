import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import heroIndustrialImg from '../../assets/images/industrial/hero-industrial-banner.jpg';
import logoMarkOnly from '../../assets/images/logo-mark-only.svg';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { INDUSTRIAL_CATALOG_CATEGORIES } from '../../constants/industrialData';
import { CleaningSuppliesSection } from '../../sections/industrial/CleaningSuppliesSection';
import { IndustrialCatalogSection } from '../../sections/industrial/IndustrialCatalogSection';
import { IndustrialClosingCtaSection } from '../../sections/industrial/IndustrialClosingCtaSection';
import { IndustrialFaqSection } from '../../sections/industrial/IndustrialFaqSection';
import { IndustrialHeroSection } from '../../sections/industrial/IndustrialHeroSection';
import { IndustrialQuoteBarSection } from '../../sections/industrial/IndustrialQuoteBarSection';
import { IndustrialStickyNavSection } from '../../sections/industrial/IndustrialStickyNavSection';
import { LaboratoryEquipmentSection } from '../../sections/industrial/LaboratoryEquipmentSection';
import { VerifiedBrandsSection } from '../../sections/industrial/VerifiedBrandsSection';

export default function IndustrialSupplies() {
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
          <img src={heroIndustrialImg} alt="" className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-[#112587]/65 mix-blend-multiply" />
        </motion.div>
      </div>

      <Header />
      <main id="main-content" className="relative z-10 flex-1">
        <IndustrialHeroSection />
        <IndustrialStickyNavSection />
        <IndustrialQuoteBarSection />
        {INDUSTRIAL_CATALOG_CATEGORIES.map((category, idx) => (
          <IndustrialCatalogSection key={category.id} category={category} isDark={idx === 1} />
        ))}
        <CleaningSuppliesSection />
        <LaboratoryEquipmentSection />
        <VerifiedBrandsSection />
        <IndustrialClosingCtaSection />
        <IndustrialFaqSection />
      </main>
      <Footer />
    </div>
  );
}
