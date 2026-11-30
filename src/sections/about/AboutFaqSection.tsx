import faqChevronIcon from '../../assets/icons/about/faq-chevron.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { ABOUT_FAQ_ITEMS } from '../../constants/aboutData';

export function AboutFaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      headingId="about-faq-heading"
      eyebrow="FREQUENTLY ASKED QUESTIONS"
      eyebrowClassName="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]"
      title="About Aspirel Operations"
      description="Clear answers regarding our legal registration, licensing credentials, and institutional engagement standards."
      descriptionClassName="pt-1 font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)]"
      sectionClassName="bg-[var(--color-surface-alt)] py-16 lg:py-24"
      items={ABOUT_FAQ_ITEMS}
      chevronIcon={faqChevronIcon}
      idPrefix="about-faq-"
      buttonClassName="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[var(--color-surface-alt)]/50 cursor-pointer"
      questionClassName="font-[var(--font-heading)] text-[17px] font-semibold leading-[26px] text-[var(--color-ink-dark)] sm:text-[18px]"
      answerClassName="px-6 pb-4 font-[var(--font-body)] text-[15px] leading-[24px] text-[var(--color-muted)]"
    />
  );
}
