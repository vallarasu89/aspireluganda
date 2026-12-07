import faqBadgeIcon from '../../assets/icons/security/faq-badge.svg';
import chevronIcon from '../../assets/icons/security/faq-chevron.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { SECURITY_FAQS } from '../../constants/securityData';

export function SecurityFaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      headingId="security-faq-heading"
      eyebrow={
        <div className="inline-flex items-center gap-2 rounded-full bg-[#eef1fb] px-3.5 py-1.5">
          <img src={faqBadgeIcon} alt="" className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-[11px] font-bold uppercase tracking-[1.1px] text-[#1a2881]">
            Procurement Clarity
          </span>
        </div>
      }
      title="Frequently asked questions"
      titleClassName="mt-1 font-[var(--font-heading)] text-[28px] sm:text-[34px] font-bold tracking-[-0.5px] text-slate-900"
      sectionClassName="bg-white py-10 sm:py-12"
      containerClassName="mx-auto flex max-w-[900px] flex-col gap-10 px-4 sm:px-6 lg:px-8"
      items={SECURITY_FAQS}
      chevronIcon={chevronIcon}
      defaultOpenId={SECURITY_FAQS[0].id}
      itemClassName="overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-[0_8px_24px_-10px_rgba(15,23,42,0.06)] transition-colors hover:border-[#112587]/40"
      buttonClassName="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
      questionClassName="font-[var(--font-heading)] text-[16px] sm:text-[17px] font-semibold text-slate-900"
      answerClassName="border-t border-slate-200/70 px-6 pb-5 pt-4 text-[14.5px] leading-[1.65] text-slate-600 sm:pl-[72px]"
    />
  );
}
