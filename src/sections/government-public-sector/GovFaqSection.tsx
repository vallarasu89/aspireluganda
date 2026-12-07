import { FaqAccordion } from '../../components/common/FaqAccordion';
import { FadeInView } from '../../components/common/MotionPrimitives';
import type { FaqItem } from '../../types/home';

const GOV_FAQS: FaqItem[] = [
  {
    id: 'statutory-docs',
    question: 'What statutory and compliance documents does Aspirel provide with bids?',
    answer:
      'Every formal tender or RFQ submission includes our current URA Tax Clearance Certificate, Certificate of Incorporation (Inc. No. 96353), URA TIN (1002634611) verification, NSSF compliance clearance, Trading License, and Manufacturer Authorization Letters where specified.',
  },
  {
    id: 'turnaround-time',
    question: 'What is your typical turnaround time for urgent tender or RFQ submissions?',
    answer:
      'Our dedicated Tender & RFQ Desk returns itemized, audit-ready proforma quotations within 24–48 business hours. Urgent government or utility schedules can be expedited within 12–24 hours.',
  },
  {
    id: 'upcountry-delivery',
    question: 'Do you deliver directly to upcountry district offices and field stations?',
    answer:
      'Yes. We mobilize and stage equipment directly to all 135+ Ugandan district headquarters, municipal public works yards, and remote utility stations with certified delivery notes and URA EFRIS fiscalized e-invoices.',
  },
  {
    id: 'ppda-compliance',
    question: 'How does Aspirel ensure compliance with the PPDA Act regulations?',
    answer:
      'We maintain full PPDA vendor registration, transparent itemized pricing without hidden contingencies, OEM warranty documentation, and strict adherence to technical specifications and public procurement timelines.',
  },
];

export function GovFaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="gov-faq-heading"
      className="border-t border-[#e5e7eb] bg-[#f4f5fc] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[896px] px-4 sm:px-8">
        <FadeInView className="text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              CLEAR GUIDANCE
            </p>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="gov-faq-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
            Everything public procurement officers and committee secretaries need to know regarding
            statutory compliance and fulfilment.
          </p>
        </FadeInView>

        <div className="mt-12">
          <FaqAccordion items={GOV_FAQS} />
        </div>
      </div>
    </section>
  );
}
