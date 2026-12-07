import { FaqAccordion } from '../../components/common/FaqAccordion';
import { FadeInView } from '../../components/common/MotionPrimitives';
import type { FaqItem } from '../../types/home';

const OIL_GAS_FAQS: FaqItem[] = [
  {
    id: 'local-content',
    question: "Do you hold local content and supplier registrations for Uganda's oil and gas sector?",
    answer:
      'Yes. Aspirel is registered on the Petroleum Authority of Uganda (PAU) National Supplier Database (NSD) and maintains full URA Tax Clearance, EFRIS fiscalized invoicing, and Uganda local content compliance portfolios for Tier-1 EPC pre-qualification.',
  },
  {
    id: 'test-certificates',
    question: 'Do certified slings, shackles, and lifting equipment come with third-party test certificates?',
    answer:
      'Yes. Every batch of DNV 2.7-1 / EN 12079 wire rope slings, forged alloy shackles, and pressure flowline components is supplied with traceable EN 10204 3.1/3.2 Mill Test Certificates (MTCs), batch serials, and factory acceptance logs.',
  },
  {
    id: 'albertine-delivery',
    question: 'Can Aspirel deliver directly to field project sites in the Albertine Graben (Hoima, Buliisa)?',
    answer:
      'Yes. We operate forward-staging depots in Hoima and Buliisa alongside our Kampala headquarters, providing scheduled door-to-site dispatch directly to Tilenga, Kingfisher, and EACOP pipeline rights-of-way.',
  },
  {
    id: 'ex-comms-brands',
    question: 'What brands of explosion-proof and communications equipment do you provide?',
    answer:
      'We supply Motorola MOTOTRBO intrinsically safe VHF/UHF handheld radios and repeaters, Iridium and Inmarsat satellite push-to-talk terminals, plus ATEX / IECEx Zone 1 & 2 certified LED floodlights and marine-grade cabling.',
  },
];

export function OilGasFaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="oil-gas-faq-heading"
      className="border-t border-[#e5e7eb] bg-[#f4f5fc] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[960px] px-4 sm:px-8">
        <FadeInView className="text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              TENDER &amp; COMPLIANCE CLARIFICATIONS
            </p>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="oil-gas-faq-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
          >
            Frequently Asked Questions
          </h2>
        </FadeInView>

        <div className="mt-12">
          <FaqAccordion items={OIL_GAS_FAQS} />
        </div>
      </div>
    </section>
  );
}
