import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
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
    <FaqAccordionSection
      id="faq"
      headingId="gov-faq-heading"
      eyebrow="CLEAR GUIDANCE"
      title="Frequently Asked Questions"
      description="Everything public procurement officers and committee secretaries need to know regarding statutory compliance and fulfilment."
      items={GOV_FAQS}
      idPrefix="gov-faq"
    />
  );
}
