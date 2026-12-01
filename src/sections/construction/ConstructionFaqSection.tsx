import faqChevronIcon from '../../assets/icons/construction/faq-chevron.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { CONSTRUCTION_FAQ_ITEMS } from '../../constants/constructionData';

export function ConstructionFaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      headingId="construction-faq-heading"
      eyebrow="TECHNICAL & PROCUREMENT FAQ"
      eyebrowClassName="font-[var(--font-body)] text-[14px] font-semibold uppercase leading-[20px] tracking-[0.8px] text-[var(--color-primary)]"
      title="Frequently Asked Questions"
      sectionClassName="scroll-mt-36 bg-[var(--color-surface)] py-16 lg:py-24"
      containerClassName="mx-auto flex max-w-[880px] flex-col gap-10 px-4 sm:px-8"
      items={CONSTRUCTION_FAQ_ITEMS}
      chevronIcon={faqChevronIcon}
      defaultOpenId={CONSTRUCTION_FAQ_ITEMS[0]?.id ?? null}
      itemClassName="overflow-hidden rounded-[14px] border border-[var(--color-surface-tint)] bg-[var(--color-surface-alt)] transition-colors"
      buttonClassName="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
      answerClassName="border-t border-[var(--color-surface-tint)] px-6 pb-5 pt-4 font-[var(--font-body)] text-[15px] leading-[24px] text-[var(--color-muted)]"
    />
  );
}
