import { useEffect } from 'react';
import { Footer } from '../../components/layout/Footer';
import { Header } from '../../components/layout/Header';
import { ContactHeroSection } from '../../sections/contact/ContactHeroSection';
import { ContactQuotationFormSection } from '../../sections/contact/ContactQuotationFormSection';
import { DirectContactReceptionSection } from '../../sections/contact/DirectContactReceptionSection';
import { ExistingCustomerConciergeSection } from '../../sections/contact/ExistingCustomerConciergeSection';
import { QuotationsCommercialFaqSection } from '../../sections/contact/QuotationsCommercialFaqSection';
import { RequestCallBackSection } from '../../sections/contact/RequestCallBackSection';
import { WhatHappensNextSection } from '../../sections/contact/WhatHappensNextSection';

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#f8f9fd] text-[var(--color-body)]">
      <Header />
      <main>
        <ContactHeroSection />
        <ContactQuotationFormSection />
        <WhatHappensNextSection />
        <DirectContactReceptionSection />
        <ExistingCustomerConciergeSection />
        <RequestCallBackSection />
        <QuotationsCommercialFaqSection />
      </main>
      <Footer />
    </div>
  );
}
