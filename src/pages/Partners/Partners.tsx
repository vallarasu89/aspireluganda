import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import { useEffect, useState } from 'react';
import logoMarkOnly from '../../assets/images/logo-mark-only.svg';
import teamworkImg from '../../assets/images/who-we-are.jpg';
import { StickySectionNav, type StickyNavItem } from '../../components/common/StickySectionNav';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { PartnersSection } from '../../sections/home/PartnersSection';
import { BecomePartnerSection } from '../../sections/partners/BecomePartnerSection';
import { PartnerDirectorySection } from '../../sections/partners/PartnerDirectorySection';
import { PartnerInquirySection } from '../../sections/partners/PartnerInquirySection';
import { PartnersClosingCtaSection } from '../../sections/partners/PartnersClosingCtaSection';
import { PartnersFaqSection } from '../../sections/partners/PartnersFaqSection';
import { PartnersHeroSection } from '../../sections/partners/PartnersHeroSection';
import { SourcingCorridorsSection } from '../../sections/partners/SourcingCorridorsSection';
import { WhyPartnershipsSection } from '../../sections/partners/WhyPartnershipsSection';

const PARTNERS_NAV_ITEMS: StickyNavItem[] = [
  { id: 'partners', label: 'Global Alliances', href: '#partners' },
  { id: 'partner-directory', label: 'Partner Directory', href: '#partner-directory' },
  { id: 'sourcing-corridors-heading', label: 'Sourcing Corridors', href: '#sourcing-corridors-heading' },
  { id: 'why-partnerships-heading', label: 'Why Partner', href: '#why-partnerships-heading' },
  { id: 'become-a-partner', label: 'Become a Partner', href: '#become-a-partner' },
  { id: 'partner-inquiry', label: 'Partner Inquiry', href: '#partner-inquiry' },
  { id: 'partners-faq', label: 'FAQ', href: '#partners-faq' },
];

export function Partners() {
  const [activeSection, setActiveSection] = useState('partners');
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const emblemScale = useTransform(scrollYProgress, [0, 0.45, 1], [3.6, 0.5, 1.5]);
  const emblemRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-6, 0, 5]);

  useEffect(() => {
    document.title = 'Business Partners & Authorized OEM Network | Aspirel Uganda';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Explore Aspirel Uganda’s authorized global OEM partners across Autodesk software, electrical & power systems, water treatment chemicals, construction materials, and logistics.',
      );
    }
  }, []);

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

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#112587] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header overlayHero />

      <main id="main-content" className="relative z-10">
        <PartnersHeroSection />
        <StickySectionNav
          ariaLabel="Partners section navigation"
          items={PARTNERS_NAV_ITEMS}
          activeId={activeSection}
          onSelect={setActiveSection}
          navClassName="border-b border-[#e5e7eb] bg-white py-3"
          pillClassName="inline-flex shrink-0 items-center rounded-[6px] px-3.5 py-1.5 font-[var(--font-heading)] text-[13px] font-semibold whitespace-nowrap transition-colors"
          activePillClassName="bg-[#112587] text-white"
          inactivePillClassName="text-[#4b5563] hover:bg-[#f8f9fb] hover:text-[#112587]"
        />
        <PartnersSection showCta={false} />
        <PartnerDirectorySection />
        <SourcingCorridorsSection />
        <WhyPartnershipsSection />
        <BecomePartnerSection />
        <PartnerInquirySection />
        <PartnersClosingCtaSection />
        <PartnersFaqSection />
      </main>

      <Footer />
    </div>
  );
}

export default Partners;
