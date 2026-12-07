import type { FaqAccordionItem } from '../components/common/FaqAccordionSection';
import type {
  ConciergeOfficer,
  ContactLocationCard,
  ContactStepItem,
} from '../types/contact';

export const CONTACT_STEPS: ContactStepItem[] = [
  {
    step: 1,
    title: 'We Review',
    description:
      'Our engineering and supply teams immediately analyze your BOQ or specifications to verify item compatibility, stock availability, and manufacturer warranty clearances.',
    metaLabel: 'Average review: 2-4 Hours',
    iconKey: 'step1',
    metaIconKey: 'meta1',
  },
  {
    step: 2,
    title: 'We Confirm Details',
    description:
      'If there are technical options, alternatives, or quantity discounts, an Aspirel account executive contacts you via phone or WhatsApp to fine-tune your exact requirements.',
    metaLabel: 'Direct Project Specialist',
    iconKey: 'step2',
    metaIconKey: 'meta2',
  },
  {
    step: 3,
    title: 'You Receive Quotation',
    description:
      'A comprehensive, tax-compliant quotation (UGX / USD) is delivered to your inbox with transparent delivery schedules, payment options, and compliance certificates attached.',
    metaLabel: 'Valid for 30 Calendar Days',
    iconKey: 'step3',
    metaIconKey: 'meta3',
  },
];

export const CONTACT_LOCATIONS: ContactLocationCard[] = [
  {
    id: 'hq',
    title: 'Physical Headquarters',
    description: 'Plot 19, Kyambogo View Road, Ministers Village Ntinda, P.O Box 127297 Kampala, Uganda',
    meta: 'Adjacent to Kampala City Centre Hub',
    iconKey: 'hq',
  },
  {
    id: 'reception',
    title: 'Reception & Deliveries Desk',
    description: 'Tender boxes, hardware samples, and walk-in technical consultations.',
    meta: 'Open Weekdays 08:00 - 17:30 EAT',
    iconKey: 'reception',
  },
  {
    id: 'depot',
    title: 'Regional Logistics Depot',
    description:
      'Industrial distribution yard for civil materials and heavy supplies available for verified logistics pickups.',
    iconKey: 'depot',
  },
];

export const CONCIERGE_OFFICERS: ConciergeOfficer[] = [
  {
    id: 'cyril-ateesa',
    department: 'Customer Success & Accounts',
    name: 'Cyril Ateesa',
    role: 'Customer Success Officer · Contracts, Delivery Schedules & Re-orders',
    email: 'cyril@aspireluganda.com',
    extension: 'Switchboard Ext. 104',
    avatarKey: 'cyril',
  },
  {
    id: 'oscar-bwire',
    department: 'Technical & Engineering Solutions',
    name: 'Oscar Bwire',
    role: 'Technical Manager · Autodesk Deployment, Cloud SLAs & Diagnostics',
    email: 'oscar@aspireluganda.com',
    extension: 'Switchboard Ext. 208',
    avatarKey: 'oscar',
  },
];

export const CONTACT_FAQ_ITEMS: FaqAccordionItem[] = [
  {
    id: 'quote-turnaround',
    question: 'How quickly will I receive my quotation after submitting?',
    answer:
      'Standard commercial and software quotations are typically issued within 2 to 4 business hours. Complex multi-line BOQs or specialized OEM import tenders are reviewed and returned within 24 hours.',
  },
  {
    id: 'gov-ngo-tenders',
    question: 'Can Aspirel submit bids directly to Government and NGO tenders?',
    answer:
      'Yes. Aspirel Uganda Limited is a registered Ugandan entity (Certificate No. 96353, TIN 1002634611) and an active PPDA registered provider capable of submitting compliant institutional and multilateral tender bids.',
  },
  {
    id: 'genuine-software',
    question: 'Are your software licenses genuine and authorized?',
    answer:
      'Yes. All Autodesk and enterprise software subscriptions are supplied through authorized distribution channels with official entitlement certificates, direct tenant assignment, and manufacturer support.',
  },
  {
    id: 'payment-terms',
    question: 'What payment terms do you offer corporate and institutional clients?',
    answer:
      'We invoice in both UGX and USD with full URA e-invoicing and tax compliance. Approved corporate, government, and repeat institutional accounts qualify for structured credit terms.',
  },
  {
    id: 'delivery-outside-kampala',
    question: 'Do you handle delivery outside Kampala or across borders?',
    answer:
      'Yes. We deliver nationwide across Uganda and coordinate cross-border East African Community (EAC) logistics via our Kampala depot and Mombasa/Entebbe freight corridors.',
  },
  {
    id: 'onsite-demo-training',
    question: 'Can we request on-site technical demonstration and user training?',
    answer:
      'Yes. Our technical team conducts on-site and virtual CAD/BIM demonstrations, hardware commissioning, and structured team training tailored to your project workflows.',
  },
];
