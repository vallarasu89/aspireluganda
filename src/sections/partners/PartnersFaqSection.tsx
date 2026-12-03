import faqChevron from '../../assets/icons/partners/faq-chevron.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { PARTNERS_FAQ_ITEMS } from '../../constants/partnersData';

export function PartnersFaqSection() {
  return (
    <FaqAccordionSection
      id="partners-faq"
      headingId="partners-faq-heading"
      eyebrow="Partnership FAQ"
      title="Frequently Asked Questions"
      items={PARTNERS_FAQ_ITEMS}
      chevronIcon={faqChevron}
    />
  );
}
