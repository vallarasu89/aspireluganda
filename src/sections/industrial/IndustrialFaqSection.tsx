import faqChevronIcon from '../../assets/icons/industrial/faq-chevron.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { INDUSTRIAL_FAQ_ITEMS } from '../../constants/industrialData';

export function IndustrialFaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      headingId="industrial-faq-heading"
      eyebrow="PROCUREMENT SUPPORT"
      eyebrowClassName="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]"
      title="Frequently Asked Questions"
      titleClassName="font-[var(--font-heading)] text-[28px] font-semibold leading-[36px] tracking-[-0.36px] text-[var(--color-primary)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
      description="Key compliance details on institutional supply chains, safety certifications, and spare parts matching."
      sectionClassName="scroll-mt-36 bg-[var(--color-background)] py-16 lg:py-24"
      items={INDUSTRIAL_FAQ_ITEMS}
      chevronIcon={faqChevronIcon}
      itemClassName="overflow-hidden rounded-[8px] bg-[var(--color-surface)] shadow-[var(--shadow-xs)]"
      questionClassName="font-[var(--font-heading)] text-[17px] font-semibold leading-[26px] text-[var(--color-ink-dark)] sm:text-[18px]"
      answerClassName="border-t border-[var(--color-surface-alt)] px-6 pb-6 pt-4 font-[var(--font-body)] text-[15px] leading-[24px] text-[var(--color-muted)]"
    />
  );
}
