import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';
import type { FaqItem } from '../../types/home';

const CLIENTS_FAQS: FaqItem[] = [
  {
    id: 'supplied-orgs',
    question: 'Which public and private organisations has Aspirel supplied?',
    answer:
      'Aspirel supplies national utilities (UETCL, UEDCL, Bujagali Energy), government ministries and regulators (MEMD, NBRB, UCI, NHCC, EDiC), civil engineering contractors (Dott Services, Polat Yol Yapi, Gulsan Insaat), consulting engineers (FBW Group, Gauff Consultants, Prome Consultants, Southgate Consulting, Engineering Ministries), and industrial/clean-energy leaders (Uganda Baati, UpEnergy).',
  },
  {
    id: 'reference-letters',
    question: 'Can you provide formal client reference letters for tender submissions?',
    answer:
      'Yes. We provide certified copies of past performance certificates, completion certificates, purchase orders, and end-user acceptance sign-offs on request, subject to client consent and NDA protocols.',
  },
  {
    id: 'framework-agreements',
    question: 'Does Aspirel support framework supply agreements for corporate clients?',
    answer:
      'Yes. We structure annual and multi-year framework supply agreements with locked-in institutional pricing, URA EFRIS fiscalized invoicing, and scheduled multi-branch delivery across Uganda.',
  },
  {
    id: 'quality-verification',
    question: 'How do you verify product quality and prevent counterfeit goods?',
    answer:
      'Every product is sourced directly from authorized Tier-1 OEMs and distributors with manufacturer serial authentication, EN 10204 mill test certificates where applicable, and full local warranty coverage.',
  },
];

export function ClientsFaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      headingId="clients-faq-heading"
      eyebrow="PROCUREMENT INQUIRIES"
      title="Frequently Asked Questions"
      description="Common questions concerning our client engagements, tender dossiers, and institutional warranties."
      items={CLIENTS_FAQS}
      idPrefix="clients-faq"
    />
  );
}
