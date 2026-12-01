import faqChevronIcon from '../../assets/icons/software-licensing/faq-chevron.svg';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import { SOFTWARE_LICENSING_FAQS } from '../../constants/softwareLicensingData';

export function LicensingFaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      headingId="licensing-faq-heading"
      eyebrow="HELP & CLARITY"
      eyebrowClassName="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]"
      title="Frequently asked questions"
      description="Everything you need to know about procuring software licenses and technical support through Aspirel Uganda."
      items={SOFTWARE_LICENSING_FAQS}
      chevronIcon={faqChevronIcon}
      containerClassName="mx-auto flex max-w-[var(--container-narrow)] flex-col gap-12 px-4 sm:px-8 lg:gap-14"
    />
  );
}
