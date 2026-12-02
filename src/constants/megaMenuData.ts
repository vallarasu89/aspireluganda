export type MegaMenuKey = 'products' | 'services' | 'industries' | 'partners';

export interface MegaMenuLinkItem {
  label: string;
  description: string;
  href: string;
  badge?: string;
}

export interface MegaMenuColumn {
  heading: string;
  items: MegaMenuLinkItem[];
}

export interface MegaMenuConfig {
  key: MegaMenuKey;
  label: string;
  overviewHref: string;
  sectionTitle?: string;
  sectionDescription?: string;
  columns: MegaMenuColumn[];
  adviceTitle: string;
  adviceDescription: string;
}

export const MEGA_MENUS: MegaMenuConfig[] = [
  {
    key: 'products',
    label: 'Products',
    overviewHref: '/#products',
    adviceTitle: 'Need help selecting the right equipment or software?',
    adviceDescription:
      'Share your BOQ or technical specification with our Kampala procurement engineers.',
    columns: [
      {
        heading: 'Software & Field Technology',
        items: [
          {
            label: 'Autodesk Software',
            description: 'AutoCAD, Revit, Civil 3D, AEC Collection, PDMC & Forma subscriptions.',
            href: '/autodesk-software',
            badge: 'Popular',
          },
          {
            label: 'Technology Solutions',
            description: 'Enterprise IT hardware, servers, Topcon surveying gear & drones.',
            href: '/technology-solutions',
          },
          {
            label: 'Security & Communications',
            description: 'CCTV analytics, access control, body scanners, radios & satphones.',
            href: '/security-communications',
          },
        ],
      },
      {
        heading: 'Industrial & Civil Supply',
        items: [
          {
            label: 'Construction & Infrastructure',
            description: 'Road signage, bitumen, gabions, guardrails, water & survey equipment.',
            href: '/construction-infrastructure',
          },
          {
            label: 'Industrial, Safety & Engineering',
            description: 'PPE gear, switchgear, pumps, laboratory instruments & cleaning systems.',
            href: '/industrial-supplies',
          },
          {
            label: 'Office, Home & Event Supplies',
            description: 'Workspace furniture, stationery, kitchenware, fitness & event hire.',
            href: '/office-home-event',
          },
        ],
      },
    ],
  },
  {
    key: 'services',
    label: 'Services',
    overviewHref: '/#services',
    adviceTitle: 'Need a compliant quotation or technical escalation?',
    adviceDescription:
      'PPDA-registered, URA e-invoicing ready, with 4-hour response from Kampala.',
    columns: [
      {
        heading: 'Software & Engineering Services',
        items: [
          {
            label: 'Software Licensing & Support',
            description: 'New licences, renewals, seat management & local technical helpdesk.',
            href: '/software-licensing',
            badge: 'Core',
          },
          {
            label: 'Customer Enablement & Training',
            description: 'Workflow-tailored Autodesk and engineering software training on request.',
            href: '/training',
          },
          {
            label: 'Custom Software Development',
            description: 'Bespoke database, HR, and sales management systems for East Africa.',
            href: '/custom-software-development',
          },
        ],
      },
      {
        heading: 'Procurement & Fulfillment',
        items: [
          {
            label: 'Corporate & General Procurement',
            description: 'Multi-source BOQ consolidation, global sourcing & tender fulfillment.',
            href: '/corporate-procurement',
            badge: 'Core',
          },
          {
            label: 'Logistics Services',
            description: 'International sourcing corridors, consolidation & Uganda site dispatch.',
            href: '/logistics-services',
          },
          {
            label: 'Request a Formal Quotation',
            description: 'Submit segmented RFQs, BOQs, and tender schedules online.',
            href: '/request-quote',
          },
        ],
      },
    ],
  },
  {
    key: 'industries',
    label: 'Industries',
    overviewHref: '/#industries',
    sectionTitle: 'Industries We Serve',
    sectionDescription:
      'Specialized solutions tailored to the demands of diverse industries, helping organizations operate efficiently and confidently.',
    adviceTitle: 'Sourcing for a sector-specific tender or site rollout?',
    adviceDescription:
      'We align software, hardware, and safety documentation to your industry standards.',
    columns: [
      {
        heading: 'Infrastructure & Public Sector',
        items: [
          {
            label: 'Engineering & Construction',
            description: 'BIM software, Topcon survey gear, bitumen, gabions & site PPE.',
            href: '/construction-infrastructure',
          },
          {
            label: 'Government & Public Sector',
            description: 'PPDA-compliant tenders, URA e-invoicing & ministry IT deployments.',
            href: '/corporate-procurement',
          },
          {
            label: 'Manufacturing & Assembly',
            description: 'Industrial tooling, electrical switchgear, PDMC & plant safety.',
            href: '/industrial-supplies',
          },
        ],
      },
      {
        heading: 'Commercial, Energy & NGOs',
        items: [
          {
            label: 'Corporate & NGO Missions',
            description: 'Office fit-outs, satellite comms, laptops & humanitarian logistics.',
            href: '/office-home-event',
          },
          {
            label: 'Oil, Gas & Energy Operations',
            description: 'ATEX safety, flow instrumentation, heavy cabling & security telemetry.',
            href: '/security-communications',
          },
          {
            label: 'Importers & Regional Traders',
            description: 'Wholesale software licensing & cross-border East African fulfillment.',
            href: '/corporate-procurement',
          },
        ],
      },
    ],
  },
  {
    key: 'partners',
    label: 'Partners',
    overviewHref: '/partners',
    adviceTitle: 'Looking for genuine OEM-backed equipment?',
    adviceDescription:
      'Direct supply channels with manufacturer warranty support in Uganda.',
    columns: [
      {
        heading: 'Software & Geospatial OEMs',
        items: [
          {
            label: 'All Business Partners',
            description: 'Explore our full directory of authorized global OEMs & suppliers.',
            href: '/partners',
            badge: 'A-03',
          },
          {
            label: 'Autodesk',
            description: 'AutoCAD, Revit, Civil 3D, AEC Collection, Inventor & Forma.',
            href: '/autodesk-software',
          },
          {
            label: 'Microsoft & Enterprise IT',
            description: 'Microsoft 365, Windows Server, Dell, HP, Lenovo & Cisco.',
            href: '/technology-solutions',
          },
          {
            label: 'Topcon Positioning',
            description: 'Optical total stations, GNSS rovers & construction surveying drones.',
            href: '/technology-solutions#surveying-drones',
          },
        ],
      },
      {
        heading: 'Industrial, Security & Comms',
        items: [
          {
            label: 'Hikvision, Dahua & ZKTeco',
            description: 'Commercial IP CCTV, biometric access control & screening gates.',
            href: '/security-communications',
          },
          {
            label: 'Iridium, Inmarsat & Thuraya',
            description: 'Remote-site satellite phones, airtime & two-way VHF/UHF radios.',
            href: '/security-communications#satellite-phones',
          },
          {
            label: 'Schneider, 3M & Honeywell',
            description: 'Switchgear, certified PPE, electrical & laboratory equipment.',
            href: '/industrial-supplies',
          },
        ],
      },
    ],
  },
];
