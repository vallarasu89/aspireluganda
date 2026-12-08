import type { FaqItem } from '../../components/common/FaqAccordion';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';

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
    <FaqAccordionSection
      id="faq"
      headingId="corporate-ngo-faq-heading"
      eyebrow="OPERATIONAL CLARIFICATIONS"
      title="Corporate & Institutional FAQs"
      description="Essential details regarding institutional compliance, multi-branch deliveries, and long-term framework pricing."
      items={CORPORATE_NGO_FAQ_ITEMS}
      idPrefix="corporate-ngo-faq"
    />
  );
}
