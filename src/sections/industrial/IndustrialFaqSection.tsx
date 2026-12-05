import faqChevronIcon from '../../assets/icons/industrial/faq-chevron.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { INDUSTRIAL_FAQ_ITEMS } from '../../constants/industrialData';

export function IndustrialFaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      headingId="industrial-faq-heading"
      eyebrow="PROCUREMENT SUPPORT"
      eyebrowClassName="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]"
      title="Frequently Asked Questions"
      titleClassName="font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0f172a] sm:text-[34px] lg:text-[38px]"
      description="Key compliance details on institutional supply chains, safety certifications, and spare parts matching."
      sectionClassName="scroll-mt-24 bg-white/90 py-20 lg:py-24"
      items={INDUSTRIAL_FAQ_ITEMS}
      chevronIcon={faqChevronIcon}
      itemClassName="overflow-hidden rounded-[16px] border border-[#e2e8f0] bg-[#f8fafc] transition-colors hover:border-[#cbd5e1]"
      questionClassName="font-[var(--font-heading)] text-[17px] font-semibold leading-[26px] text-[#0f172a] sm:text-[18px]"
      answerClassName="border-t border-[#e2e8f0] bg-white px-6 pb-6 pt-4 font-[var(--font-body)] text-[15px] leading-[24px] text-[#475569]"
    />
  );
}
