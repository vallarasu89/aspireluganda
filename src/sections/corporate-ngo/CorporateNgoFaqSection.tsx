import { FaqAccordion, type FaqItem } from '../../components/common/FaqAccordion';
import { FadeInView } from '../../components/common/MotionPrimitives';

const CORPORATE_NGO_FAQ_ITEMS: FaqItem[] = [
  {
    id: 'regional-field-offices',
    question:
      'How does Aspirel manage logistical distribution across multiple remote regional field offices?',
    answer:
      'Aspirel coordinates scheduled multi-branch dispatches from our Kampala hub directly to regional field stations across Gulu, Arua, Mbarara, Mbale, Jinja, and Moroto, complete with serialized packing lists and signed delivery notes for every location.',
  },
  {
    id: 'framework-contracts',
    question: 'Can we establish long-term framework supply contracts with fixed prices?',
    answer:
      'Yes. We enter 12-month institutional framework agreements with NGOs, banks, and corporate headquarters featuring volume price locks, priority stock allocation, and streamlined quarterly call-off orders.',
  },
  {
    id: 'efris-donor-audits',
    question:
      'Are all institutional invoices compliant with Uganda Revenue Authority (URA) EFRIS and donor audits?',
    answer:
      'Yes. Every transaction is issued with full URA EFRIS fiscalized e-receipts, TIN 1002634611 validation, URSB incorporation credentials (Inc. No. 96353), and itemized proforma trails designed for international donor and board audits.',
  },
  {
    id: 'software-coterm',
    question:
      'How are software licenses (Microsoft 365, Oracle, Autodesk) administered and co-termed?',
    answer:
      'Our licensing desk consolidates seat allocations under one organizational portal, co-terms expiration dates to match your fiscal calendar, and sends proactive 60-day renewal alerts so teams never face compliance interruptions.',
  },
];

export function CorporateNgoFaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="corporate-ngo-faq-heading"
      className="border-b border-[#e5e7eb] bg-white/90 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[896px] px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              OPERATIONAL CLARIFICATIONS
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="corporate-ngo-faq-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Corporate &amp; Institutional FAQs
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Essential details regarding institutional compliance, multi-branch deliveries, and
            long-term framework pricing.
          </p>
        </FadeInView>

        <div className="mt-10">
          <FaqAccordion items={CORPORATE_NGO_FAQ_ITEMS} />
        </div>
      </div>
    </section>
  );
}
