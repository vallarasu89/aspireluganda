import faqChevronIcon from '../../assets/icons/office/faq-chevron.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { OFFICE_FAQ_ITEMS } from '../../constants/officeEventData';

export function OfficeFaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      headingId="office-faq-heading"
      eyebrow="KNOWLEDGE BASE"
      eyebrowClassName="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]"
      title="Frequently asked questions"
      titleClassName="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-primary)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
      sectionClassName="scroll-mt-36 bg-[var(--color-background)] py-16 lg:py-24"
      items={OFFICE_FAQ_ITEMS}
      chevronIcon={faqChevronIcon}
      itemClassName="overflow-hidden rounded-[8px] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-xs)]"
      buttonClassName="flex w-full items-center justify-between gap-4 py-2 text-left cursor-pointer"
      answerClassName="border-t border-[var(--color-surface-alt)] pt-3 pb-1 font-[var(--font-body)] text-[15px] leading-[24px] text-[var(--color-muted)]"
    />
  );
}
