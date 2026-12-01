import faqChevronDownIcon from '../../assets/icons/technology/faq-chevron-down.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { TECH_FAQ_ITEMS } from '../../constants/technologyData';

export function TechFaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      headingId="tech-faq-heading"
      eyebrow="COMMON INQUIRIES"
      eyebrowClassName="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-electric)]"
      title="Frequently Asked Questions"
      description="Clear answers regarding authentic software licensing, Topcon hardware verification, and nationwide Ugandan delivery."
      sectionClassName="scroll-mt-36 bg-[var(--color-background)] py-16 lg:py-24"
      containerClassName="mx-auto flex max-w-[768px] flex-col gap-12 px-4 sm:px-8 lg:gap-14"
      items={TECH_FAQ_ITEMS}
      chevronIcon={faqChevronDownIcon}
      defaultOpenId={TECH_FAQ_ITEMS[0].id}
      idPrefix="tech-faq-"
    />
  );
}
