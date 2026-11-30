import faqChevronIcon from '../../assets/icons/autodesk/faq-chevron.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { AUTODESK_FAQS } from '../../constants/autodeskData';

export function AutodeskFaqSection() {
  return (
    <FaqAccordionSection
      id="autodesk-faq"
      headingId="autodesk-faq-heading"
      eyebrow="PROCUREMENT CLARIFICATIONS"
      title="Frequently Asked Questions"
      description="Everything you need to know about purchasing, licensing compliance, and technical support in Uganda."
      items={AUTODESK_FAQS}
      chevronIcon={faqChevronIcon}
    />
  );
}
