import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { AUTODESK_FAQS } from '../../constants/autodeskData';

export function AutodeskFaqSection() {
  return (
    <FaqAccordionSection
      id="autodesk-faq"
      headingId="autodesk-faq-heading"
      eyebrow="PROCUREMENT CLARIFICATIONS"
      title="Frequently Asked Questions"
      description="Everything you need to know about purchasing, licensing compliance, and technical support in Uganda."
      items={AUTODESK_FAQS}
      sectionClassName="bg-white py-12 lg:py-16"
      containerClassName="mx-auto flex max-w-[var(--container-narrow)] flex-col gap-8 px-4 sm:px-8 lg:gap-10"
      eyebrowClassName="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#112587]"
      titleClassName="font-[var(--font-heading)] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[#161b2a] sm:text-[34px] lg:text-[40px]"
      descriptionClassName="max-w-[576px] font-[var(--font-body)] text-[14.5px] leading-[24px] text-[#4b5563] sm:text-[16px] sm:leading-[27px]"
      buttonClassName="group flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left transition-colors hover:bg-[#f8f9fb] sm:gap-4 sm:p-6"
      questionClassName="font-[var(--font-heading)] text-[15px] font-bold leading-[22px] text-[#161b2a] sm:text-[18px] sm:leading-[26px]"
      answerClassName="border-t border-[#e5e7eb] px-4 pb-4 pt-3 font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[#4b5563] sm:px-6 sm:pb-6 sm:pt-4 sm:text-[15px] sm:leading-[24px]"
    />
  );
}
