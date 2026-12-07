import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import logoMarkOnly from '../../assets/images/logo-mark-only.svg';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { LegalClosingCtaSection } from '../../sections/legal/LegalClosingCtaSection';
import { LegalCookieSection } from '../../sections/legal/LegalCookieSection';
import { LegalFaqSection } from '../../sections/legal/LegalFaqSection';
import { LegalHeroSection } from '../../sections/legal/LegalHeroSection';
import { LegalOverviewSection } from '../../sections/legal/LegalOverviewSection';
import { LegalPrivacySection } from '../../sections/legal/LegalPrivacySection';
import { LegalRightsSection } from '../../sections/legal/LegalRightsSection';
import { LegalSidebarNav } from '../../sections/legal/LegalSidebarNav';
import { LegalTermsSection } from '../../sections/legal/LegalTermsSection';

export default function Legal() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const emblemScale = useTransform(scrollYProgress, [0, 0.45, 1], [3.6, 0.5, 1.5]);
  const emblemRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-6, 0, 5]);

  return (
    <div id="top" className="relative flex min-h-screen flex-col bg-[#f4f5fc] text-[#161b2a]">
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
          className="relative h-[420px] w-[420px] opacity-[0.05] sm:h-[540px] sm:w-[540px]"
        >
          <div className="h-full w-full bg-[#112587]" />
        </motion.div>
      </div>

      <Header />
      <main id="main-content" className="relative z-10 flex-1">
        <LegalHeroSection />

        <div className="mx-auto max-w-[var(--container-width)] px-4 py-14 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <LegalSidebarNav />
            </div>
            <div className="space-y-8 lg:col-span-9">
              <LegalOverviewSection />
              <LegalPrivacySection />
              <LegalCookieSection />
              <LegalTermsSection />
              <LegalRightsSection />
              <LegalFaqSection />
            </div>
          </div>
        </div>

        <LegalClosingCtaSection />
      </main>
      <Footer />
    </div>
  );
}
