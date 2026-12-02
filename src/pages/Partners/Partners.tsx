import { useEffect } from 'react';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { BecomePartnerSection } from '../../sections/partners/BecomePartnerSection';
import { PartnerDirectorySection } from '../../sections/partners/PartnerDirectorySection';
import { PartnersClosingCtaSection } from '../../sections/partners/PartnersClosingCtaSection';
import { PartnersFaqSection } from '../../sections/partners/PartnersFaqSection';
import { PartnersHeroSection } from '../../sections/partners/PartnersHeroSection';
import { SourcingCorridorsSection } from '../../sections/partners/SourcingCorridorsSection';
import { WhyPartnershipsSection } from '../../sections/partners/WhyPartnershipsSection';

export function Partners() {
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
    <div className="min-h-screen flex flex-col bg-white text-[#161b2a]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#112587] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <PartnersHeroSection />
        <PartnerDirectorySection />
        <SourcingCorridorsSection />
        <WhyPartnershipsSection />
        <BecomePartnerSection />
        <PartnersClosingCtaSection />
        <PartnersFaqSection />
      </main>

      <Footer />
    </div>
  );
}

export default Partners;
