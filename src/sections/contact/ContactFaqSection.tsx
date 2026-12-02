import faqChevron from '../../assets/icons/contact/faq-chevron.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { CONTACT_FAQ_ITEMS } from '../../constants/contactData';

export function ContactFaqSection() {
  return (
    <FaqAccordionSection
      id="contact-faq"
      headingId="contact-faq-heading"
      eyebrow="Frequently Asked Questions"
      title="Quotations & Commercial Terms"
      description="Everything you need to know about purchasing, tender bidding, and delivery across Uganda."
      items={CONTACT_FAQ_ITEMS}
      chevronIcon={faqChevron}
    />
  );
}
