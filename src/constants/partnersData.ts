import type { FaqAccordionItem } from '../components/common/FaqAccordionSection';
import type {
  BecomePartnerBenefit,
  PartnerCategory,
  PartnershipValuePillar,
  SourcingCorridor,
} from '../types/partners';

export const PARTNER_CATEGORIES: PartnerCategory[] = [
  {
    id: 'design-software',
    title: 'Design Software & Digital Engineering',
    iconKey: 'design',
    partners: [
      {
        id: 'autodesk',
        monogram: 'AD',
        name: 'Autodesk Inc.',
        country: 'USA',
        description:
          'Design, Engineering, BIM & Media software including AutoCAD, Revit, Civil 3D, and Inventor with genuine licensing and local customer onboarding.',
        badgeLabel: 'Authorized Licensing',
        badgeTone: 'green',
        ctaLabel: 'View Products',
        href: '/autodesk-software',
        isFeatured: true,
        isTier1: true,
        isWarranted: true,
      },
    ],
  },
  {
    id: 'electrical-lighting',
    title: 'Electrical, Power Generation & Lighting',
    iconKey: 'electrical',
    partners: [
      {
        id: 'city-electrical-factory',
        monogram: 'CEF',
        name: 'City Electrical Factory',
        country: 'United Kingdom',
        description:
          'Industrial distribution gear, certified conduit networks, switchgears, and heavy distribution enclosures.',
        badgeLabel: 'Direct Import',
        badgeTone: 'neutral',
        ctaLabel: 'Catalog',
        href: '/industrial-supplies',
        isTier1: true,
        isWarranted: true,
      },
      {
        id: 'al-reyami-lighting',
        monogram: 'ARG',
        name: 'Al Reyami Lighting',
        country: 'UAE',
        description:
          'Commercial and architectural luminaires, explosion-proof industrial fittings, and smart building illumination.',
        badgeLabel: 'Direct Import',
        badgeTone: 'neutral',
        ctaLabel: 'Catalog',
        href: '/construction-infrastructure',
        isTier1: false,
        isWarranted: true,
      },
      {
        id: 'max-electric-sanitary',
        monogram: 'MET',
        name: 'Max Electric & Sanitary',
        country: 'UAE',
        description:
          'Sanitary engineering assets, high-voltage cabling, circuit protection, and industrial hardware distribution.',
        badgeLabel: 'Direct Import',
        badgeTone: 'neutral',
        ctaLabel: 'Catalog',
        href: '/industrial-supplies',
        isTier1: false,
        isWarranted: true,
      },
      {
        id: 'jubaili-bros',
        monogram: 'JB',
        name: 'Jubaili Bros',
        country: 'UAE / Global',
        description:
          'Heavy diesel generating sets, sound-attenuated enclosures, sync panels, and certified OEM electrical service components.',
        badgeLabel: 'Direct Import',
        badgeTone: 'neutral',
        ctaLabel: 'Catalog',
        href: '/industrial-supplies',
        isTier1: true,
        isWarranted: true,
      },
    ],
  },
  {
    id: 'water-chemicals',
    title: 'Water Treatment, Filtration & Specialty Chemicals',
    iconKey: 'water',
    partners: [
      {
        id: 'lenntech',
        monogram: 'LT',
        name: 'Lenntech Ltd',
        country: 'Netherlands',
        description:
          'Turnkey reverse osmosis modules, ultrafiltration membrane housings, and municipal-scale desalinators.',
        badgeLabel: 'Browse Catalog',
        badgeTone: 'neutral',
        ctaLabel: 'Browse Catalog',
        href: '/industrial-supplies',
        isTier1: true,
        isWarranted: true,
      },
      {
        id: 'shandong-water-treatment',
        monogram: 'SWT',
        name: 'Shandong Water Treatment',
        country: 'China',
        description:
          'Antiscalants, corrosion inhibitors, scale control polyacrylic formulations, and bactericide additives.',
        badgeLabel: 'Browse Catalog',
        badgeTone: 'neutral',
        ctaLabel: 'Browse Catalog',
        href: '/industrial-supplies',
        isTier1: true,
        isWarranted: false,
      },
      {
        id: 'puxin-waste-water',
        monogram: 'PX',
        name: 'Puxin Waste Water',
        country: 'China',
        description:
          'Modular biological clarifiers, continuous anaerobic digesters, and rural wastewater treatment units.',
        badgeLabel: 'Browse Catalog',
        badgeTone: 'neutral',
        ctaLabel: 'Browse Catalog',
        href: '/industrial-supplies',
        isTier1: false,
        isWarranted: true,
      },
      {
        id: 'fine-chemical-changchun',
        monogram: 'FCC',
        name: 'Fine Chemical Changchun',
        country: 'China',
        description:
          'Industrial solvents, process reagents, purity-tested compounding chemicals, and raw bulk intermediates.',
        badgeLabel: 'Browse Catalog',
        badgeTone: 'neutral',
        ctaLabel: 'Browse Catalog',
        href: '/industrial-supplies',
        isTier1: true,
        isWarranted: false,
      },
      {
        id: 'shandong-taihe-chemicals',
        monogram: 'TH',
        name: 'Shandong Taihe Chemicals',
        country: 'China',
        description:
          'Specialized organophosphonates, chelating solutions, and water management stabilizers for industrial plants.',
        badgeLabel: 'Browse Catalog',
        badgeTone: 'neutral',
        ctaLabel: 'Browse Catalog',
        href: '/industrial-supplies',
        isTier1: true,
        isWarranted: false,
      },
      {
        id: 'vasu-chemicals',
        monogram: 'VC',
        name: 'Vasu Chemicals Ltd',
        country: 'India',
        description:
          'Boiler and cooling tower preservation chemistry, biocides, polymer flocculants, and hydrocarbon refining blends.',
        badgeLabel: 'Browse Catalog',
        badgeTone: 'neutral',
        ctaLabel: 'Browse Catalog',
        href: '/industrial-supplies',
        isTier1: true,
        isWarranted: true,
      },
      {
        id: 'maxwell-chemicals',
        monogram: 'MC',
        name: 'Maxwell Chemicals Corp',
        country: 'India / UAE',
        description:
          'Heavy extraction additives, certified mining reagents, surfactant formulas, and pipeline fluid treatments.',
        badgeLabel: 'Browse Catalog',
        badgeTone: 'neutral',
        ctaLabel: 'Browse Catalog',
        href: '/industrial-supplies',
        isTier1: false,
        isWarranted: true,
      },
    ],
  },
  {
    id: 'engineering-construction',
    title: 'Engineering & Construction Materials',
    iconKey: 'engineering',
    partners: [
      {
        id: 'square-engineering',
        monogram: 'SQ',
        name: 'Square Engineering LLC',
        country: 'UAE',
        description:
          'Structural steel profiles, fasteners, heavy piping fittings, and engineered anchor systems.',
        badgeLabel: 'Browse Catalog',
        badgeTone: 'neutral',
        ctaLabel: 'Browse Catalog',
        href: '/construction-infrastructure',
        isTier1: true,
        isWarranted: true,
      },
      {
        id: 'union-cement-company',
        monogram: 'UCC',
        name: 'Union Cement Company',
        country: 'UAE',
        description:
          'Sulfate-resistant cement, high-performance binders, and specialized clinker products for major infrastructure.',
        badgeLabel: 'Browse Catalog',
        badgeTone: 'neutral',
        ctaLabel: 'Browse Catalog',
        href: '/construction-infrastructure',
        isTier1: true,
        isWarranted: true,
      },
    ],
  },
  {
    id: 'general-trading',
    title: 'General Trading & Industrial Logistics',
    iconKey: 'logistics',
    partners: [
      {
        id: 'wellfix-general-trading',
        monogram: 'WG',
        name: 'Wellfix General Trading',
        country: 'UAE / Global',
        description:
          'Integrated consolidation hub managing cross-border bulk procurements, freight container marshaling, export clearance, and fast-track multi-origin consignments for institutional contractors in East Africa.',
        badgeLabel: 'Tier-1 Consolidated Partner',
        badgeTone: 'green',
        ctaLabel: 'Logistics Specs',
        href: '/logistics-services',
        isTier1: true,
        isWarranted: true,
      },
    ],
  },
];

export const SOURCING_CORRIDORS: SourcingCorridor[] = [
  {
    id: 'europe',
    regionLabel: 'EUROPEAN CORRIDOR',
    hubs: 'United Kingdom & Netherlands',
    iconKey: 'eu',
  },
  {
    id: 'north-america',
    regionLabel: 'NORTH AMERICAN ALLIANCE',
    hubs: 'United States of America',
    iconKey: 'us',
  },
  {
    id: 'asia',
    regionLabel: 'ASIAN MANUFACTURING HUB',
    hubs: 'China & India',
    iconKey: 'asia',
  },
  {
    id: 'gulf',
    regionLabel: 'GULF CONSOLIDATION HUB',
    hubs: 'United Arab Emirates',
    iconKey: 'gulf',
  },
];

export const PARTNERSHIP_VALUE_PILLARS: PartnershipValuePillar[] = [
  {
    id: 'genuine-products',
    title: 'Genuine Products',
    description:
      'Every piece of equipment, software license, or chemical drum arrives factory-sealed with direct OEM traceability.',
    highlights: [
      'Direct serial/batch lookup against manufacturer databases',
      'Zero gray-market or unauthorized reseller inventory',
    ],
    iconKey: 'genuine',
  },
  {
    id: 'verified-documentation',
    title: 'Verified Documentation',
    description:
      'Comprehensive compliance files essential for government tenders, UNBS checks, and audit frameworks.',
    highlights: [
      'Original Certificates of Origin & Batch Analysis (COA)',
      'MSDS safety datasheets & factory warranty cards',
    ],
    iconKey: 'docs',
  },
  {
    id: 'supply-chain-priority',
    title: 'Supply Chain Priority',
    description:
      'Preferential tier-1 pricing and dedicated manufacturing slot allocation even during global supply crunches.',
    highlights: [
      'Direct air/sea corridor dispatch via Mombasa & Entebbe',
      'Local technical escalation directly to partner factories',
    ],
    iconKey: 'supply',
  },
];

export const BECOME_PARTNER_BENEFITS: BecomePartnerBenefit[] = [
  {
    id: 'regional-reach',
    title: 'Regional Reach',
    description: 'Immediate entry to Uganda & EAC industrial corridors.',
    iconKey: 'reach',
  },
  {
    id: 'established-institutions',
    title: 'Established Institutions',
    description: 'Deep client network across govt, NGO, and enterprise.',
    iconKey: 'institutions',
  },
  {
    id: 'local-support',
    title: 'Local Technical Support',
    description: 'On-ground engineering & after-sales assistance.',
    iconKey: 'support',
  },
  {
    id: 'legal-compliance',
    title: 'Legal & Tax Compliance',
    description: 'Full UNBS, URA, and regulatory importation clearance.',
    iconKey: 'legal',
  },
];

export const PARTNERS_FAQ_ITEMS: FaqAccordionItem[] = [
  {
    id: 'verify-authenticity',
    question: 'How do you guarantee the authenticity of partner-sourced products?',
    answer:
      'All partner-sourced software, electrical systems, and industrial chemicals are procured directly from authorized OEMs or tier-1 factory distributors. Every consignment ships with verifiable serial numbers, original factory packaging, and Certificates of Origin.',
  },
  {
    id: 'manufacturer-warranties',
    question: 'Do manufacturer warranties remain valid when procured through Aspirel Uganda?',
    answer:
      'Yes. Because Aspirel Uganda operates through official OEM and regional distribution agreements, full manufacturer warranties and factory technical escalation remain valid in Uganda and across East Africa.',
  },
  {
    id: 'unlisted-oem-sourcing',
    question: 'Can Aspirel source from an OEM or supplier not currently listed on this page?',
    answer:
      'Yes. Through our Dubai consolidation hub and global sourcing corridors in the UK, EU, USA, China, and India, we can procure specialized OEM equipment and project-specific lines on request.',
  },
  {
    id: 'certificates-compliance',
    question: 'Can you provide Certificates of Origin, COA, and MSDS for tender submissions?',
    answer:
      'Yes. We supply complete compliance packs—including Certificates of Origin, Certificates of Analysis (COA), Material Safety Data Sheets (MSDS), and UNBS PVOC documentation—to support government, NGO, and enterprise tenders.',
  },
];
