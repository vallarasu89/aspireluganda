import { useEffect } from 'react';
import { ScrollProgressBar } from '../../components/common/MotionPrimitives';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { ContactFaqSection } from '../../sections/contact/ContactFaqSection';
import { ContactHeroSection } from '../../sections/contact/ContactHeroSection';
import { ContactQuoteSection } from '../../sections/contact/ContactQuoteSection';
import { CustomerConciergeSection } from '../../sections/contact/CustomerConciergeSection';
import { DirectContactMapSection } from '../../sections/contact/DirectContactMapSection';
import { RequestCallBackSection } from '../../sections/contact/RequestCallbackSection';
import { StatutoryComplianceStrip } from '../../sections/contact/StatutoryComplianceStrip';
import { WhatHappensNextSection } from '../../sections/contact/WhatHappensNextSection';

export function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Contact Us & Request a Quote | Aspirel Uganda';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Contact Aspirel Uganda Limited for formal quotations, BOQ tender submissions, WhatsApp procurement desk support, or schedule a technical callback.',
      );
    }
  }, []);

  return (
    <div id="top" className="flex min-h-screen flex-col bg-white text-[#161b2a]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#112587] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <ScrollProgressBar />
      <Header overlayHero />

      <main id="main-content" className="flex-1">
        <ContactHeroSection />
        <ContactQuoteSection />
        <WhatHappensNextSection />
        <DirectContactMapSection />
        <CustomerConciergeSection />
        <RequestCallBackSection />
        <StatutoryComplianceStrip />
        <ContactFaqSection />
      </main>

      <Footer />
    </div>
  );
}

export default Contact;
