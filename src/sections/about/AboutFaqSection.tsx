import faqChevronIcon from '../../assets/icons/about/faq-chevron.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { ABOUT_FAQ_ITEMS } from '../../constants/aboutData';

export function AboutFaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      headingId="about-faq-heading"
      eyebrow="FREQUENTLY ASKED QUESTIONS"
      eyebrowClassName="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#112587]"
      title="About Aspirel Operations"
      description="Clear answers regarding our legal registration, licensing credentials, and institutional engagement standards."
      descriptionClassName="pt-1 font-[var(--font-body)] text-[16px] leading-[26px] text-[#4b5563]"
      sectionClassName="border-b border-[#e5e7eb] bg-white/85 py-20 lg:py-24"
      items={ABOUT_FAQ_ITEMS}
      chevronIcon={faqChevronIcon}
      idPrefix="about-faq-"
      itemClassName="overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white transition-colors hover:border-[#112587]/35"
      buttonClassName="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[#f8f9fb] cursor-pointer"
      questionClassName="font-[var(--font-heading)] text-[17px] font-semibold leading-[26px] text-[#161b2a] sm:text-[18px]"
      answerClassName="border-t border-[#e5e7eb] px-6 pb-5 pt-4 font-[var(--font-body)] text-[15px] leading-[24px] text-[#4b5563]"
    />
  );
}
