import faqChevronIcon from '../../assets/icons/construction/faq-chevron.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { CONSTRUCTION_FAQ_ITEMS } from '../../constants/constructionData';

export function ConstructionFaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      headingId="construction-faq-heading"
      eyebrow="TECHNICAL & PROCUREMENT FAQ"
      eyebrowClassName="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]"
      title="Frequently Asked Questions"
      sectionClassName="scroll-mt-24 bg-white/85 py-20 lg:py-24"
      containerClassName="mx-auto flex max-w-[880px] flex-col gap-10 px-4 sm:px-8"
      items={CONSTRUCTION_FAQ_ITEMS}
      chevronIcon={faqChevronIcon}
      defaultOpenId={CONSTRUCTION_FAQ_ITEMS[0]?.id ?? null}
      itemClassName="overflow-hidden rounded-[16px] border border-[#e2e8f0] bg-[#f8fafc] transition-colors hover:border-[#cbd5e1]"
      buttonClassName="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
      answerClassName="border-t border-[#e2e8f0] bg-white px-6 pb-5 pt-4 font-[var(--font-body)] text-[15px] leading-[24px] text-[#475569]"
    />
  );
}
