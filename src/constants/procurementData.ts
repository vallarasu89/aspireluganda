import serveContractorsIcon from '../assets/icons/procurement/serve-contractors.svg';
import serveGovIcon from '../assets/icons/procurement/serve-gov.svg';
import serveImportersIcon from '../assets/icons/procurement/serve-importers.svg';
import serveNgoIcon from '../assets/icons/procurement/serve-ngo.svg';

import sourceAutodeskIcon from '../assets/icons/procurement/source-autodesk-icon.svg';
import sourceConstructionIcon from '../assets/icons/procurement/source-construction-icon.svg';
import sourceIndustrialIcon from '../assets/icons/procurement/source-industrial-icon.svg';
import sourceOfficeIcon from '../assets/icons/procurement/source-office-icon.svg';
import sourceSecurityIcon from '../assets/icons/procurement/source-security-icon.svg';
import sourceTechIcon from '../assets/icons/procurement/source-tech-icon.svg';

import sourceAutodeskImg from '../assets/images/procurement/source-autodesk.png';
import sourceConstructionImg from '../assets/images/procurement/source-construction.png';
import sourceIndustrialImg from '../assets/images/procurement/source-industrial.png';
import sourceOfficeImg from '../assets/images/procurement/source-office.png';
import sourceSecurityImg from '../assets/images/procurement/source-security.png';
import sourceTechnologyImg from '../assets/images/procurement/source-technology.png';

import hubChinaIcon from '../assets/icons/procurement/hub-china.svg';
import hubEuIcon from '../assets/icons/procurement/hub-eu.svg';
import hubIndiaIcon from '../assets/icons/procurement/hub-india.svg';
import hubUsIcon from '../assets/icons/procurement/hub-us.svg';

import docAuditIcon from '../assets/icons/procurement/doc-audit.svg';
import docCredentialsIcon from '../assets/icons/procurement/doc-credentials.svg';
import docDatasheetsIcon from '../assets/icons/procurement/doc-datasheets.svg';
import docProformaIcon from '../assets/icons/procurement/doc-proforma.svg';

import type {
  ProcurementAudienceItem,
  ProcurementClientItem,
  ProcurementDocItem,
  ProcurementFaqItem,
  ProcurementPipelineStep,
  ProcurementSourceItem,
  ProcurementSourcingHub,
} from '../types/procurement';

export const PROCUREMENT_AUDIENCES: ProcurementAudienceItem[] = [
  {
    id: 'gov-public',
    title: 'Government & Public Institutions',
    description:
      'Fully aligned with statutory procurement acts, PPDA standard bidding document formats, and institutional audit trails.',
    linkLabel: 'Formal tender submissions',
    icon: serveGovIcon,
    iconWidth: 21.67,
    iconHeight: 21.67,
  },
  {
    id: 'companies-ngos',
    title: 'Companies & NGOs',
    description:
      'Turnkey vendor consolidation for regional country offices, donor-funded grant programs, and cross-border field operations.',
    linkLabel: 'Framework agreements',
    icon: serveNgoIcon,
    iconWidth: 21.67,
    iconHeight: 19.5,
  },
  {
    id: 'contractors-engineers',
    title: 'Contractors & Engineers',
    description:
      'Precision procurement directly from Bill of Quantities (BOQs), architectural specs, and certified heavy civil equipment rosters.',
    linkLabel: 'BOQ line matching',
    icon: serveContractorsIcon,
    iconWidth: 23.73,
    iconHeight: 19.5,
  },
  {
    id: 'importers-wholesalers',
    title: 'Importers & Wholesalers',
    description:
      'Bulk container-load fulfillment, factory-gate origin sourcing, and managed freight clearing through Mombasa & Entebbe corridors.',
    linkLabel: 'High-volume freight',
    icon: serveImportersIcon,
    iconWidth: 23.83,
    iconHeight: 17.33,
  },
];

export const PROCUREMENT_PIPELINE_STEPS: ProcurementPipelineStep[] = [
  {
    stepNumber: 1,
    title: 'Send Requirement',
    description:
      'Submit your RFQ, tender schedule, or multi-line Bill of Quantities through our online portal or direct dispatch.',
  },
  {
    stepNumber: 2,
    title: 'We Clarify',
    description:
      'Our engineering buyers audit standards, electrical tolerances, brand equivalence, and lead-time constraints.',
  },
  {
    stepNumber: 3,
    title: 'We Source',
    description:
      'Direct procurement across our global tier-1 manufacturer network spanning UK, USA, China, India, and EU hubs.',
  },
  {
    stepNumber: 4,
    title: 'One Quotation',
    description:
      'Receive a consolidated, itemized proforma invoice inclusive of duty, logistics, and localized warranty coverage.',
  },
  {
    stepNumber: 5,
    title: 'We Supply',
    description:
      'Inspected, packaged, customs-cleared, and delivered directly to your project site or corporate facility across East Africa.',
  },
];

export const PROCUREMENT_SOURCE_ITEMS: ProcurementSourceItem[] = [
  {
    id: 'tech-solutions',
    title: 'Technology Solutions',
    description:
      'Enterprise servers, high-density storage arrays, certified business laptops, VoIP infrastructure, and industrial networking switches.',
    brands: 'HPE, Dell, Cisco, Lenovo',
    href: '/technology-solutions',
    image: sourceTechnologyImg,
    imageAlt: 'Enterprise server racks and networking infrastructure',
    icon: sourceTechIcon,
    iconWidth: 20,
    iconHeight: 14.17,
  },
  {
    id: 'autodesk-software',
    title: 'Autodesk & Engineering Software',
    description:
      'Genuine commercial licensing for AutoCAD, Revit, Civil 3D, AEC Collection, and cloud collaboration seats with local billing in UGX/USD.',
    brands: 'Authorized Reseller Channel',
    href: '/autodesk-software',
    image: sourceAutodeskImg,
    imageAlt: 'Engineer working on Autodesk CAD and BIM software',
    icon: sourceAutodeskIcon,
    iconWidth: 9.17,
    iconHeight: 15,
  },
  {
    id: 'industrial-supplies',
    title: 'Industrial & Heavy Supplies',
    description:
      'Backup power generators, fluid control systems, three-phase motors, electrical switchgear, pneumatic tools, and PPE safety ensembles.',
    brands: 'Perkins, Cummins, Schneider',
    href: '/industrial-supplies',
    image: sourceIndustrialImg,
    imageAlt: 'Industrial heavy supplies and warehouse inventory',
    icon: sourceIndustrialIcon,
    iconWidth: 15.03,
    iconHeight: 15.42,
  },
  {
    id: 'civil-construction',
    title: 'Civil Construction Equipment',
    description:
      'Total stations, laser levels, concrete batching auxiliary gear, soil compaction test rigs, scaffolding systems, and core drilling tools.',
    brands: 'Leica, Bosch, Topcon',
    href: '/construction-infrastructure',
    image: sourceConstructionImg,
    imageAlt: 'Civil construction surveying equipment on project site',
    icon: sourceConstructionIcon,
    iconWidth: 15.44,
    iconHeight: 15.02,
  },
  {
    id: 'office-event-assets',
    title: 'Corporate Office & Event Assets',
    description:
      'Ergonomic workspace desking, heavy-duty commercial shredders, multifunction laser printers, and modular corporate exhibition setups.',
    brands: 'Turnkey Facility Outfitting',
    href: '/office-home-event',
    image: sourceOfficeImg,
    imageAlt: 'Modern corporate office conference room interior',
    icon: sourceOfficeIcon,
    iconWidth: 15,
    iconHeight: 15,
  },
  {
    id: 'security-surveillance',
    title: 'Security & Surveillance Systems',
    description:
      'IP optical CCTV arrays, motorized PTZ cameras, biometric turnstiles, walk-through metal detectors, and luggage scanner machines.',
    brands: 'Hikvision, Dahua, ZKTeco',
    href: '/security-communications',
    image: sourceSecurityImg,
    imageAlt: 'Security operations center monitoring CCTV feeds',
    icon: sourceSecurityIcon,
    iconWidth: 16.67,
    iconHeight: 13.33,
  },
];

export const PROCUREMENT_SOURCING_HUBS: ProcurementSourcingHub[] = [
  {
    id: 'eu-uk',
    region: 'UK & Netherlands (EU)',
    description:
      'Specialized hydraulic valves, marine components, ISO-certified medical apparatus, and European precision testing standards.',
    icon: hubEuIcon,
    iconWidth: 18.33,
    iconHeight: 18.33,
  },
  {
    id: 'usa',
    region: 'United States',
    description:
      'Enterprise cloud licenses, Autodesk seats, Cisco backbone networking devices, and heavy industrial instrumentation.',
    icon: hubUsIcon,
    iconWidth: 18.33,
    iconHeight: 14.67,
  },
  {
    id: 'china',
    region: 'China (Shenzhen & Ningbo)',
    description:
      'Direct factory-floor mass electronics, construction structural steel, solar PV hardware, and commercial furniture fabrication.',
    icon: hubChinaIcon,
    iconWidth: 22,
    iconHeight: 21.08,
  },
  {
    id: 'india',
    region: 'India (Mumbai & Delhi)',
    description:
      'Heavy mechanical pump spares, electrical distribution transformers, testing chemicals, and textile institutional workwear.',
    icon: hubIndiaIcon,
    iconWidth: 16.53,
    iconHeight: 16.96,
  },
];

export const PROCUREMENT_DOC_ITEMS: ProcurementDocItem[] = [
  {
    id: 'proforma-boq',
    title: 'Itemized Proforma & BOQ Quotes',
    description:
      'Granular line-by-line pricing with clear duty breaks, currency conversion locks, and specified delivery schedule timelines.',
    bullets: ['Validity periods up to 90 days', 'Explicit incoterm conditions'],
    icon: docProformaIcon,
    iconWidth: 18,
    iconHeight: 20,
  },
  {
    id: 'datasheets',
    title: 'Manufacturer Datasheets',
    description:
      'Official technical brochures, laboratory test certificates, CE/UL markings, and authorized manufacturer authorization letters (MAL).',
    bullets: ['Tender evaluation matrices', 'OEM Certificate of Conformity'],
    icon: docDatasheetsIcon,
    iconWidth: 16,
    iconHeight: 20,
  },
  {
    id: 'credentials',
    title: 'Corporate Credentials',
    description:
      'All legal incorporation, tax clearance, and institutional registration proofs ready for automated bid compliance packaging.',
    bullets: ['URB Certificate of Inc. #96353', 'Valid URA Tax Clearance'],
    icon: docCredentialsIcon,
    iconWidth: 20,
    iconHeight: 20,
  },
  {
    id: 'audit-trail',
    title: 'Audit Compliance Trail',
    description:
      'Full customs clearance documentation, bill of lading receipts, local EFRIS fiscalized e-invoices, and signed delivery notes.',
    bullets: ['EFRIS Fiscalized Invoicing', 'Goods Received Note (GRN)'],
    icon: docAuditIcon,
    iconWidth: 20,
    iconHeight: 18,
  },
];

export const PROCUREMENT_CLIENTS: ProcurementClientItem[] = [
  { id: 'unra', name: 'UNRA', subtitle: 'Roads Authority' },
  { id: 'makerere', name: 'MAKERERE', subtitle: 'University Tech Dept' },
  { id: 'stanbic', name: 'STANBIC', subtitle: 'Corporate Infrastructure' },
  { id: 'totalenergies', name: 'TOTALENERGIES', subtitle: 'Upstream Facilities' },
  { id: 'nwsc', name: 'NWSC', subtitle: 'Water & Sewerage Corp' },
  { id: 'care', name: 'CARE', subtitle: 'International NGO' },
  { id: 'roko', name: 'ROKO', subtitle: 'Construction Group' },
];

export const PROCUREMENT_FAQ_ITEMS: ProcurementFaqItem[] = [
  {
    id: 'p-faq-1',
    question: 'What file formats can we submit for Bill of Quantities (BOQs) and RFQs?',
    answer:
      'We accept Excel spreadsheets (.xlsx, .xls), PDF tender schedules, CSV item lists, and scanned specification sheets. Our procurement engineers normalize line items and return a structured, itemized quotation.',
  },
  {
    id: 'p-faq-2',
    question: 'Can Aspirel handle clearing and customs duties at Entebbe or Mombasa?',
    answer:
      'Yes. We manage end-to-end freight forwarding, customs brokerage, URA assessments, and last-mile delivery from origin ports through Mombasa and Entebbe directly to your Kampala or upcountry site.',
  },
  {
    id: 'p-faq-3',
    question: 'What are your standard institutional payment milestones?',
    answer:
      'For verified government bodies, NGOs, and enterprise framework clients, we support LPO-backed terms, milestone-based bank guarantees, and dual-currency UGX or USD EFRIS fiscalized invoicing.',
  },
  {
    id: 'p-faq-4',
    question: 'Are hardware items and engineering machinery covered under local warranty?',
    answer:
      'Yes. All OEM hardware, generators, ICT infrastructure, and surveying instruments are backed by manufacturer warranties with local support and RMA coordination through our Kampala service desk.',
  },
  {
    id: 'p-faq-5',
    question: 'How quickly can we expect quotes for large multi-line schedules?',
    answer:
      'Standard RFQs and multi-line BOQs receive an itemized proforma quotation with availability and freight options within 24 business hours.',
  },
];
