import faqChevronIcon from '../../assets/icons/procurement/faq-chevron.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { PROCUREMENT_FAQ_ITEMS } from '../../constants/procurementData';

export function ProcurementFaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      headingId="procurement-faq-heading"
      eyebrow="FREQUENTLY ASKED QUESTIONS"
      eyebrowClassName="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]"
      title="Common Procurement Inquiries"
      titleClassName="font-[var(--font-heading)] text-[28px] font-semibold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
      description="Essential insights into our contract terms, payment frameworks, customs logistics, and delivery guarantees."
      sectionClassName="scroll-mt-36 bg-[var(--color-background)] py-16 lg:py-24"
      items={PROCUREMENT_FAQ_ITEMS}
      chevronIcon={faqChevronIcon}
    />
  );
}
