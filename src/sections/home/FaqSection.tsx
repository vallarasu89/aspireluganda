import chevronDownIcon from '../../assets/icons/chevron-down.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { FAQ_ITEMS } from '../../constants/homeData';

export function FaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      headingId="faq-heading"
      eyebrow="CLEAR TERMS"
      title="Frequently Asked Questions"
      description="Procurement, invoicing, Autodesk licenses, and compliance details."
      items={FAQ_ITEMS}
      chevronIcon={chevronDownIcon}
      sectionClassName="bg-white py-16 lg:py-24"
      questionClassName="font-[var(--font-heading)] text-[16px] font-bold leading-[24px] text-[#161b2a] sm:text-[18px] sm:leading-[26px]"
    />
  );
}
