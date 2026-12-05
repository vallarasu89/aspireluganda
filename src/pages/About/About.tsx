import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import { useState } from 'react';
import logoMarkOnly from '../../assets/images/logo-mark-only.svg';
import teamworkImg from '../../assets/images/who-we-are.jpg';
import { StickySectionNav, type StickyNavItem } from '../../components/common/StickySectionNav';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { AboutClosingCtaSection } from '../../sections/about/AboutClosingCtaSection';
import { AboutFaqSection } from '../../sections/about/AboutFaqSection';
import { AboutHeroSection } from '../../sections/about/AboutHeroSection';
import { CareersSection } from '../../sections/about/CareersSection';
import { CompanyDetailsSection } from '../../sections/about/CompanyDetailsSection';
import { MeetTeamSection } from '../../sections/about/MeetTeamSection';
import { OurStorySection } from '../../sections/about/OurStorySection';
import { VisionMissionSection } from '../../sections/about/VisionMissionSection';
import { WhatWeDoSection } from '../../sections/about/WhatWeDoSection';
import { WhereWeSourceSection } from '../../sections/about/WhereWeSourceSection';

const ABOUT_NAV_ITEMS: StickyNavItem[] = [
  { id: 'our-story', label: 'Our Story', href: '#our-story' },
  { id: 'what-we-do', label: 'Capabilities', href: '#what-we-do' },
  { id: 'vision-mission', label: 'Vision & Values', href: '#vision-mission' },
  { id: 'sourcing', label: 'Global Sourcing', href: '#sourcing' },
  { id: 'team', label: 'Leadership & Team', href: '#team' },
  { id: 'company-details', label: 'Credentials', href: '#company-details' },
  { id: 'careers', label: 'Careers', href: '#careers' },
];

export default function About() {
  const [activeSection, setActiveSection] = useState('our-story');
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Start large like Home LogoRevealSection (zoom out on scroll, then zoom back in)
  const emblemScale = useTransform(scrollYProgress, [0, 0.45, 1], [3.6, 0.5, 1.5]);
  const emblemRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-6, 0, 5]);

  return (
    <div id="top" className="relative min-h-screen bg-white text-[#161b2a]">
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
          className="relative h-[420px] w-[420px] opacity-[0.07] sm:h-[540px] sm:w-[540px]"
        >
          <img src={teamworkImg} alt="" className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-[#112587]/65 mix-blend-multiply" />
        </motion.div>
      </div>

      <Header />
      <main className="relative z-10">
        <AboutHeroSection />
        <StickySectionNav
          ariaLabel="About Us section navigation"
          items={ABOUT_NAV_ITEMS}
          activeId={activeSection}
          onSelect={setActiveSection}
          navClassName="border-b border-[#e5e7eb] bg-white py-3"
          pillClassName="inline-flex shrink-0 items-center rounded-[6px] px-3.5 py-1.5 font-[var(--font-heading)] text-[13px] font-semibold whitespace-nowrap transition-colors"
          activePillClassName="bg-[#112587] text-white"
          inactivePillClassName="text-[#4b5563] hover:bg-[#f8f9fb] hover:text-[#112587]"
        />
        <OurStorySection />
        <WhatWeDoSection />
        <VisionMissionSection />
        <WhereWeSourceSection />
        <MeetTeamSection />
        <CompanyDetailsSection />
        <CareersSection />
        <AboutClosingCtaSection />
        <AboutFaqSection />
      </main>
      <Footer />
    </div>
  );
}
