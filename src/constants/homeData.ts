import areaCorporateIcon from '../assets/icons/area-corporate.svg';
import areaIndustrialIcon from '../assets/icons/area-industrial.svg';
import areaSoftwareIcon from '../assets/icons/area-software.svg';
import advantageLayersIcon from '../assets/icons/advantage-layers.svg';
import advantageSectorsIcon from '../assets/icons/advantage-sectors.svg';
import advantageSupportIcon from '../assets/icons/advantage-support.svg';
import serviceLicensingIcon from '../assets/icons/service-licensing.svg';
import serviceSupplyIcon from '../assets/icons/service-supply.svg';
import caseStudy1Img from '../assets/images/all images/case-study-1.webp';
import caseStudy2Img from '../assets/images/all images/case-study-2.webp';
import caseStudy3Img from '../assets/images/all images/case-study-3.webp';
import industryCorporateImg from '../assets/images/all images/industry-corporate.webp';
import industryEnergyImg from '../assets/images/all images/industry-energy.webp';
import industryEngineeringImg from '../assets/images/all images/industry-engineering.webp';
import industryGovernmentImg from '../assets/images/all images/industry-government.webp';
import industryManufacturingImg from '../assets/images/all images/industry-manufacturing.webp';
import industryTradersImg from '../assets/images/all images/industry-traders.webp';
import productAutodeskImg from '../assets/images/product-autodesk.png';
import productConstructionImg from '../assets/images/product-construction.jpg';
import productIndustrialImg from '../assets/images/product-industrial-ppe-pipes.jpg';
import productOfficeImg from '../assets/images/product-office.jpg';
import productSecurityImg from '../assets/images/product-security.png';
import productTechImg from '../assets/images/all images/product-tech.webp';
import type {
  AdvantageItem,
  AutodeskSuiteItem,
  BusinessAreaItem,
  CaseStudyItem,
  ClientItem,
  FaqItem,
  IndustryItem,
  PartnerItem,
  ProcessStepItem,
  ProductLineItem,
  ServiceItem,
  StatItem,
} from '../types/home';

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    badge: 'EAST AFRICA ENTERPRISE SUPPLY CHAIN',
    headline:
      'Your single-source partner for software, industrial supplies and corporate procurement',
    description:
      "Supplying licensed Autodesk software, heavy industrial equipment, electrical assets, and enterprise supplies directly to Uganda's vital infrastructure and growth sectors.",
  },
  {
    id: 'slide-2',
    badge: 'AUTHORIZED AUTODESK RESELLER',
    headline:
      'Genuine BIM & CAD licensing with local UGX or USD institutional billing',
    description:
      'Deploy AutoCAD, Revit, Civil 3D, and AEC Collections across engineering bureaus and ministries with full manufacturer compliance.',
  },
  {
    id: 'slide-3',
    badge: 'PPDA-READY LOGISTICS & HARDWARE',
    headline:
      'End-to-end industrial supply from Kampala to every project site in Uganda',
    description:
      'Certified switchgear, PPE, Topcon survey instruments, and enterprise IT hardware delivered directly to your project site with full manufacturer warranties.',
  },
] as const;

export const BUSINESS_AREAS: BusinessAreaItem[] = [
  {
    id: 'software-it',
    title: 'Software & IT Solutions',
    description:
      'Official commercial software subscriptions, technical cloud workstations, enterprise cyber-architecture, and institutional Autodesk volume licensing for East African design bureaus.',
    icon: areaSoftwareIcon,
    iconWidth: 25,
    iconHeight: 20,
    href: '/technology-solutions',
  },
  {
    id: 'industrial-electrical',
    title: 'Industrial & Electrical Supplies',
    description:
      'High-voltage switchgear, safety PPE, pneumatic instrumentation, pumping mechanisms, generator components, and specialized tooling for oil, power generation, and manufacturing plants.',
    icon: areaIndustrialIcon,
    iconWidth: 22.54,
    iconHeight: 23.13,
    href: '/industrial-supplies',
  },
  {
    id: 'corporate-procurement',
    title: 'Corporate & General Procurement',
    description:
      'Turnkey office fit-outs, conference presentation suites, humanitarian agency logistics, institutional consumable contracts, and managed corporate requisition flows.',
    icon: areaCorporateIcon,
    iconWidth: 25,
    iconHeight: 23.75,
    href: '/corporate-procurement',
  },
];

export const PRODUCT_LINES: ProductLineItem[] = [
  {
    id: 'technology-solutions',
    title: 'Technology Solutions',
    description:
      'Rack servers, structured cabling, biometric access terminals, enterprise laptops, and uninterruptible power systems.',
    image: productTechImg,
    imageAlt: 'Enterprise rack servers and structured IT infrastructure',
    highAvailability: true,
    href: '/technology-solutions',
  },
  {
    id: 'autodesk-software',
    title: 'Autodesk Software',
    description:
      'AEC Collection, AutoCAD, Revit, Civil 3D, and Inventor with deployment advisory and authentic regional compliance.',
    image: productAutodeskImg,
    imageAlt: 'Autodesk BIM and CAD engineering software workspace',
    highAvailability: true,
    href: '/autodesk-software',
  },
  {
    id: 'industrial-safety',
    title: 'Industrial & Safety Supplies',
    description:
      'Certified PPE gear, spill containment kits, ATEX-rated lighting, hydraulic hoses, and specialized industrial maintenance supplies.',
    image: productIndustrialImg,
    imageAlt: 'Industrial safety equipment and PPE supplies',
    highAvailability: true,
    href: '/industrial-supplies',
  },
  {
    id: 'construction-infrastructure',
    title: 'Construction & Infrastructure',
    description:
      'Topcon optical survey gear, soil testing sensors, rebar accessories, scaffolding clamps, and specialized heavy site machinery tooling.',
    image: productConstructionImg,
    imageAlt: 'Construction surveying and civil infrastructure equipment',
    highAvailability: false,
    href: '/construction-infrastructure',
  },
  {
    id: 'office-home-event',
    title: 'Office, Home & Event Supplies',
    description:
      'Executive ergonomic furnishing, high-throughput digital printing systems, corporate event audiovisual assets, and facility utilities.',
    image: productOfficeImg,
    imageAlt: 'Corporate office furnishing and printing systems',
    highAvailability: true,
    href: '/office-home-event',
  },
  {
    id: 'security-communications',
    title: 'Security & Communications',
    description:
      'CCTV analytics cameras, VHF/UHF tactical radio transceivers, perimeter alarm arrays, and industrial intercoms.',
    image: productSecurityImg,
    imageAlt: 'Security CCTV surveillance and communications equipment',
    highAvailability: false,
    href: '/security-communications',
  },
];

export const AUTODESK_SUITES: AutodeskSuiteItem[] = [
  {
    id: 'aec-collection',
    eyebrow: 'FLAGSHIP SUITE',
    title: 'AEC Collection',
    description:
      'Includes Revit, AutoCAD, Civil 3D, Navisworks Manage, and InfraWorks in one complete design package.',
    footerLabel: 'Annual & 3-Year Subscriptions',
    href: '/autodesk-software#aec-collection',
  },
  {
    id: 'product-design-mfg',
    eyebrow: 'MANUFACTURING',
    title: 'Product Design & Manufacturing Collection (PDMC)',
    description:
      'Inventor, AutoCAD, Fusion 360, and Navisworks tailored for mechanical drafting, fabrication, and tooling.',
    footerLabel: 'Dedicated Workstation Keys',
    href: '/autodesk-software#pdmc-collection',
  },
  {
    id: 'autodesk-forma',
    eyebrow: 'AECO INDUSTRY CLOUD',
    title: 'Autodesk Forma',
    description:
      'AI-native, end-to-end industry cloud platform (formerly Autodesk Construction Cloud) connecting planning, design, and construction workflows.',
    footerLabel: 'Explore Autodesk Forma',
    href: '/autodesk-software#autodesk-forma',
  },
  {
    id: 'media-entertainment',
    eyebrow: 'CREATIVE VISUALS',
    title: 'Media & Entertainment (M&E) Collection',
    description:
      '3ds Max, Maya, and Arnold rendering for architectural walkthroughs, broadcast design, and simulations.',
    footerLabel: 'Studio Network Licensing',
    href: '/autodesk-software#media-entertainment',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'software-licensing',
    title: 'Software Licensing & Technical Support',
    description:
      'Comprehensive entitlement management, seat assignment optimization, version migration, and technical troubleshooting. We prevent license non-compliance risks and handle vendor billing directly in Ugandan Shillings (UGX) or USD with all local tax deductions handled.',
    icon: serviceLicensingIcon,
    iconWidth: 24,
    iconHeight: 30,
    highlights: [
      'Centralized enterprise license pooling',
      'Installation scripts & admin tenant setup',
      'Guaranteed authentic software certificates',
    ],
    href: '/software-licensing',
  },
  {
    id: 'procurement-supply-chain',
    title: 'Industrial, Hardware & Corporate Supply',
    description:
      'Direct supply of mechanical & industrial items, lubricants & chemicals, workplace safety & site consumables, commercial kitchen equipment & catering supplies, computers & components, and corporate office infrastructure across Uganda.',
    icon: serviceSupplyIcon,
    iconWidth: 33,
    iconHeight: 24,
    highlights: [
      'Mechanical, electrical, lubricants & industrial tools',
      'Commercial kitchen equipment & corporate office fit-outs',
      'Single supplier credit terms for repeat institutional clients',
    ],
    href: '/corporate-procurement',
  },
];

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    id: 'engineering-construction',
    title: 'Engineering & Construction',
    description:
      'Surveying gear, BIM design software, site equipment, and safety supplies.',
    image: industryEngineeringImg,
    imageAlt: 'Engineering and construction project site',
  },
  {
    id: 'government-public',
    title: 'Government & Public Sector',
    description:
      'PPDA-compliant tenders, IT infrastructure, and ministerial office assets.',
    image: industryGovernmentImg,
    imageAlt: 'Government and public sector institutional building',
  },
  {
    id: 'manufacturing-industrial',
    title: 'Manufacturing & Industrial',
    description:
      'Hydraulics, electrical switchboards, automation tools, and replacement components.',
    image: industryManufacturingImg,
    imageAlt: 'Manufacturing plant and industrial automation',
  },
  {
    id: 'corporate-ngo',
    title: 'Corporate & NGO Missions',
    description:
      'Field operations communication gear, laptops, solar power backups, and office fleets.',
    image: industryCorporateImg,
    imageAlt: 'Corporate headquarters and NGO operations',
  },
  {
    id: 'oil-gas-energy',
    title: 'Oil, Gas & Energy',
    description:
      'ATEX equipment, specialized flow meters, turbine monitoring, and heavy cabling.',
    image: industryEnergyImg,
    imageAlt: 'Oil, gas, and energy sector operations',
  },
  {
    id: 'importers-traders',
    title: 'Importers & Regional Traders',
    description:
      'Wholesale software distributorship, specialized hardware re-export, and clearance.',
    image: industryTradersImg,
    imageAlt: 'Regional trade and logistics distribution',
  },
];

export const RELIABILITY_STATS: StatItem[] = [
  {
    id: 'product-ranges',
    value: '6',
    label: 'Core Product Ranges',
    sublabel: 'Covering tech, industrial & enterprise',
  },
  {
    id: 'global-partners',
    value: '15+',
    label: 'Global Tier-1 Partners',
    sublabel: 'Direct OEM supply channels',
  },
  {
    id: 'enterprise-clients',
    value: '18+',
    label: 'Featured Enterprise Clients',
    sublabel: 'Energy, ministries & EPC contractors',
  },
  {
    id: 'authentic-procurement',
    value: '100%',
    label: 'Authentic Procurement',
    sublabel: 'Zero gray-market gray list items',
  },
];

export const ADVANTAGES_LIST: AdvantageItem[] = [
  {
    id: 'one-partner',
    title: 'One Partner, Many Lines',
    description:
      'Consolidate diverse purchase requisitions —from high-end Autodesk BIM licenses to site safety gear—under a unified supplier account, reducing administrative overhead and vendor compliance risk.',
    icon: advantageLayersIcon,
    iconWidth: 26,
    iconHeight: 24.92,
  },
  {
    id: 'experience-sectors',
    title: 'Experience Across Sectors',
    description:
      'We understand the specific documentation, delivery safety protocols, and tax frameworks required by power generation plants, NGO programs, and national public-sector agencies in Uganda.',
    icon: advantageSectorsIcon,
    iconWidth: 21.67,
    iconHeight: 19.5,
  },
  {
    id: 'technical-support',
    title: 'Technical & Procurement Support',
    description:
      "Our engineers and specialists don't just quote product codes—we verify spec compatibility, advise on optimal software tiering, and support post-delivery commissioning.",
    icon: advantageSupportIcon,
    iconWidth: 21.67,
    iconHeight: 19.5,
  },
];

export const CLIENTS_LIST: ClientItem[] = [
  { id: 'fbw', name: 'FBW Group', sector: 'Architecture & Eng.' },
  { id: 'bujagali', name: 'Bujagali Energy', sector: 'Hydro Generation' },
  { id: 'uetcl', name: 'UETCL', sector: 'Electricity Transmission' },
  { id: 'uedcl', name: 'UEDCL', sector: 'Electricity Distribution' },
  { id: 'memd', name: 'MEMD', sector: 'Ministry of Energy' },
  { id: 'dott', name: 'Dott Services', sector: 'Infrastructure' },
  { id: 'nwsc', name: 'NWSC', sector: 'Water & Sewerage' },
  { id: 'unra', name: 'UNRA', sector: 'National Roads Auth.' },
  { id: 'roko', name: 'Roko Constr.', sector: 'Civil Contracting' },
  { id: 'kakira', name: 'Kakira Sugar', sector: 'Industrial Agro' },
  { id: 'tororo', name: 'Tororo Cement', sector: 'Manufacturing' },
  // { id: 'hima', name: 'Hima Cement', sector: 'Industrial Heavy' },
  // { id: 'umeme', name: 'Umeme Ltd', sector: 'Power Utility' },
  { id: 'kcca', name: 'KCCA', sector: 'City Authority' },
  { id: 'mota-engil', name: 'Mota-Engil', sector: 'Civil EPC Uganda' },
  { id: 'totalenergies', name: 'TotalEnergies', sector: 'EP Tilenga Supply' },
  { id: 'cnooc', name: 'CNOOC', sector: 'Kingfisher Field' },
  { id: 'makerere', name: 'Makerere Univ.', sector: 'CEDAT Engineering' },
];

export const PARTNERS_LIST: PartnerItem[] = [
  { id: 'autodesk', name: 'AUTODESK' },
  { id: 'fine-chemical', name: 'FINE CHEMICAL DEVELOPMENT CHANGCHUN' },
  { id: 'jubaili-bros', name: 'JUBAILI BROS (UAE)' },
  { id: 'al-reyami', name: 'AL REYAMI LIGHTING GROUP' },
  { id: 'shandong-taihe', name: 'SHANDONG TAIHE CHEMICALS CO LTD' },
  { id: 'lenntech', name: 'LENNTECH LTD' },
  { id: 'vasu-chemicals', name: 'VASU CHEMICALS LTD' },
  { id: 'maxwell-chemicals', name: 'MAXWELL CHEMICALS CORPORATION' },
  { id: 'square-engineering', name: 'SQUARE ENGINEERING LLC' },
  { id: 'union-cement', name: 'UNION CEMENT COMPANY' },
  { id: 'city-electrical', name: 'CITY ELECTRICAL FACTORY LTD' },
  { id: 'wellfix-trading', name: 'WELLFIX GENERAL TRADING' },
  { id: 'max-electric', name: 'MAX ELECTRIC AND SANITORY MATERIALS TRADING' },
  { id: 'shandong-water', name: 'SHANDONG WATER TREATMENT CHEMICALS' },
  { id: 'puxin-waste-water', name: 'PUXIN WASTE WATER SYSTEMS' },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    step: 1,
    title: 'Consult',
    description:
      'Share your technical Bill of Quantities (BOQ) or software requirement list. Our team validates specifications against local operating constraints.',
  },
  {
    step: 2,
    title: 'Source',
    description:
      'Direct procurement through verified tier-1 global partners with authentic manufacturer warranties and fixed competitive pricing in UGX or USD.',
  },
  {
    step: 3,
    title: 'Supply',
    description:
      'Quality verification, physical inspection, and coordinated delivery straight to your Kampala facility or upcountry site.',
  },
  {
    step: 4,
    title: 'Support',
    description:
      'Onboarding assistance, digital seat activations, warranty escalation, and dedicated account relationship management for future replenishment.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-autodesk',
    question: 'Are your Autodesk licenses fully genuine and compliant for Uganda?',
    answer:
      'Yes. Aspirel Uganda Limited supplies 100% genuine Autodesk commercial and institutional subscriptions through authorized distribution channels, complete with official entitlement certificates and direct tenant assignment.',
  },
  {
    id: 'faq-ppda',
    question: 'Can Aspirel handle institutional public procurement (PPDA) tenders?',
    answer:
      'Yes. We are a registered Ugandan company (Inc. No. 96353, TIN 1002634611) with certified tax clearance and national PPDA supplier registry compliance for public-sector and multilateral tenders.',
  },
  {
    id: 'faq-turnaround',
    question: 'What are your typical turnaround times for industrial equipment delivery?',
    answer:
      'In-stock Kampala items are dispatched within 24–48 hours. Specialized OEM imports and custom-configured industrial hardware are typically sourced and delivered within 2–4 weeks depending on manufacturer lead times.',
  },
  {
    id: 'faq-payment',
    question: 'What payment terms and currencies do you support?',
    answer:
      'We invoice in both Ugandan Shillings (UGX) and US Dollars (USD) with all local withholding and VAT documentation handled. Approved corporate and repeat institutional clients qualify for structured credit terms.',
  },
];

export const HOME_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'aec-bim-rollout',
    sector: 'Architecture & Engineering',
    clientType: 'Civil & Infrastructure Consultancy',
    title: 'Multi-Seat Autodesk AEC & BIM Deployment for Engineering Teams',
    summary:
      'Standardized engineering workstations on genuine AutoCAD, Civil 3D, and Revit subscriptions with structured CAD onboarding and centralized license governance.',
    outcomes: [
      'Genuine Autodesk commercial seat provisioning',
      'Team onboarding & BIM workflow enablement',
    ],
    image: caseStudy1Img,
    imageAlt: 'Civil engineering and BIM design team collaborating on infrastructure blueprints',
    ctaLabel: 'Explore Autodesk Solutions',
    href: '/autodesk-software',
  },
  {
    id: 'industrial-oem-supply',
    sector: 'Energy & Utilities',
    clientType: 'Hydro & Industrial Plant Operations',
    title: 'Direct OEM Switchgear, Water Treatment & PPE Supply Chain',
    summary:
      'Consolidated recurring industrial procurement—including water treatment chemicals, certified electrical switchgear, and EN-rated PPE—with full COA and UNBS documentation.',
    outcomes: [
      'Direct tier-1 OEM traceability & factory warranties',
      'Audit-ready COA, MSDS & UNBS compliance packs',
    ],
    image: caseStudy2Img,
    imageAlt: 'Industrial engineer inspecting plant piping and valve assemblies',
    ctaLabel: 'Explore Industrial Supplies',
    href: '/industrial-supplies',
  },
  {
    id: 'public-sector-it-comms',
    sector: 'Government & Enterprise',
    clientType: 'Public-Sector & Field Operations',
    title: 'Enterprise Hardware, GNSS Surveying & Secure Communications',
    summary:
      'Delivered GNSS surveying rovers, enterprise workstations, and encrypted VHF/UHF site communications backed by local commissioning and SLA warranty support.',
    outcomes: [
      'PPDA-compliant institutional tender fulfilment',
      'Local commissioning & post-delivery SLA support',
    ],
    image: caseStudy3Img,
    imageAlt: 'Enterprise IT, surveying, and public-sector infrastructure deployment',
    ctaLabel: 'Explore Technology Solutions',
    href: '/technology-solutions',
  },
];
