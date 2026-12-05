import faqChevronIcon from '../../assets/icons/office/faq-chevron.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { OFFICE_FAQ_ITEMS } from '../../constants/officeEventData';

export function OfficeFaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      headingId="office-faq-heading"
      eyebrow="KNOWLEDGE BASE"
      eyebrowClassName="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]"
      title="Frequently asked questions"
      titleClassName="font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0f172a] sm:text-[34px] lg:text-[38px]"
      sectionClassName="scroll-mt-24 bg-white/90 py-20 lg:py-24"
      items={OFFICE_FAQ_ITEMS}
      chevronIcon={faqChevronIcon}
      itemClassName="overflow-hidden rounded-[16px] border border-[#e2e8f0] bg-[#f8fafc] transition-colors hover:border-[#cbd5e1]"
      questionClassName="font-[var(--font-heading)] text-[17px] font-semibold leading-[26px] text-[#0f172a] sm:text-[18px]"
      answerClassName="border-t border-[#e2e8f0] bg-white px-6 pb-6 pt-4 font-[var(--font-body)] text-[15px] leading-[24px] text-[#475569]"
    />
  );
}
