import type {
  LogisticsBenefitItem,
  LogisticsCapabilityItem,
  LogisticsProcessStep,
} from '../types/logistics';

export const LOGISTICS_OVERVIEW_POINTS: string[] = [
  'Consolidated multi-vendor shipments into unified project deliveries',
  'International sourcing corridors across UK/EU, USA, China, and India',
  'Direct Kampala coordination and upcountry site dispatch across Uganda',
];

export const LOGISTICS_CAPABILITIES: LogisticsCapabilityItem[] = [
  {
    id: 'global-sourcing-import',
    title: 'International Sourcing & Import Corridors',
    category: 'Global Freight & Procurement',
    description:
      'Direct coordination with international manufacturers and vetted suppliers across UK & Netherlands (EU), United States, China, and India.',
    highlights: [
      'Supplier verification & pre-shipment coordination',
      'Explicit incoterm conditions on pro-forma quotes',
    ],
  },
  {
    id: 'order-consolidation-staging',
    title: 'Order Consolidation & Staging',
    category: 'Multi-Vendor Aggregation',
    description:
      'Combine software, electrical, civil, safety, and office items from multiple sources into a single coordinated shipment and delivery schedule.',
    highlights: [
      'Single-partner BOQ consolidation',
      'Reduced administrative & receiving overhead',
    ],
  },
  {
    id: 'upcountry-transportation',
    title: 'Kampala & Upcountry Site Dispatch',
    category: 'Regional Transportation',
    description:
      'Reliable delivery from our Kampala commercial desk to project sites, energy plants, ministries, and NGO field operations across Uganda.',
    highlights: [
      'Direct site haulage for civil & industrial lines',
      'Coordinated handover with site teams',
    ],
  },
  {
    id: 'customs-compliance',
    title: 'Customs Clearance & Compliance Documentation',
    category: 'Regulatory & Audit Readiness',
    description:
      'Complete tax-compliant billing, URA e-invoicing, PPDA vendor documentation, and OEM certificates of conformity.',
    highlights: [
      'URSB Inc. No. 96353 & TIN 1002634611',
      'Manufacturer datasheets & conformity records',
    ],
  },
];

export const LOGISTICS_PROCESS_STEPS: LogisticsProcessStep[] = [
  {
    step: '01',
    title: 'Submit BOQ or Delivery Schedule',
    description:
      'Share your required items, quantities, destination site, and target delivery timeline.',
  },
  {
    step: '02',
    title: 'Source & Consolidate',
    description:
      'Aspirel aggregates items across local inventory and international sourcing corridors into one pro-forma.',
  },
  {
    step: '03',
    title: 'Clearance & Quality Verification',
    description:
      'Complete customs clearance, regulatory documentation, and pre-dispatch verification in Kampala.',
  },
  {
    step: '04',
    title: 'Site Dispatch & Handover',
    description:
      'Deliver directly to your Kampala office or upcountry project site with compliant invoicing.',
  },
];

export const LOGISTICS_BENEFITS: LogisticsBenefitItem[] = [
  {
    id: 'single-accountability',
    title: 'One Partner from Sourcing to Site',
    description:
      'Eliminate fragmented freight agents and multiple vendor invoices with one accountable Ugandan partner.',
  },
  {
    id: 'audit-ready-paperwork',
    title: 'Audit-Ready Compliance',
    description:
      'Every dispatch is backed by URA-compliant tax documentation and PPDA-aligned vendor records.',
  },
  {
    id: 'kampala-hub',
    title: 'Kampala Commercial Desk',
    description:
      'Direct coordination from Plot 19, Kyambogo View Road, Ministers Village, Ntinda, Kampala.',
  },
];
