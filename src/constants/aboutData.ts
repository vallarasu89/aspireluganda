import pillarSoftwareIcon from '../assets/icons/about/pillar-software.svg';
import pillarIndustrialIcon from '../assets/icons/about/pillar-industrial.svg';
import pillarProcurementIcon from '../assets/icons/about/pillar-procurement.svg';

import tenetVisionIcon from '../assets/icons/about/tenet-vision.svg';
import tenetMissionIcon from '../assets/icons/about/tenet-mission.svg';
import tenetPhilosophyIcon from '../assets/icons/about/tenet-philosophy.svg';

import objIntegrityIcon from '../assets/icons/about/obj-integrity.svg';
import objCompetencesIcon from '../assets/icons/about/obj-competences.svg';
import objOpportunitiesIcon from '../assets/icons/about/obj-opportunities.svg';
import objWorkforceIcon from '../assets/icons/about/obj-workforce.svg';

import teamExecBadgeIcon from '../assets/icons/about/team-exec-badge.svg';
import teamSalesBadgeIcon from '../assets/icons/about/team-sales-badge.svg';
import teamTechBadgeIcon from '../assets/icons/about/team-tech-badge.svg';

import balitemaPaulImg from '../assets/images/team/balitema-paul.jpg';
import katereggaDavidImg from '../assets/images/team/kateregga-david.jpg';
import kimaniDavidImg from '../assets/images/team/kimani-david.jpg';
import kisituGhulamuImg from '../assets/images/team/kisitu-ghulamu.jpg';
import nabumbaMaxensiaImg from '../assets/images/team/nabumba-maxensia.jpg';
import ndawulaJosephImg from '../assets/images/team/ndawula-joseph.jpg';
import ndawulaSheilaImg from '../assets/images/team/ndawula-sheila.jpg';
import tomMwanjeImg from '../assets/images/team/tom-mwanje.jpg';
import wassajjaBrianImg from '../assets/images/team/wassajja-brian.jpg';
import teamCyrilImg from '../assets/images/software-licensing/team-avatar.png';
import teamOscarImg from '../assets/images/software-licensing/team-oscar.png';

import careersSupportIcon from '../assets/icons/about/careers-support.svg';
import careersSalesIcon from '../assets/icons/about/careers-sales.svg';
import careersProcurementIcon from '../assets/icons/about/careers-procurement.svg';
import careersTrainersIcon from '../assets/icons/about/careers-trainers.svg';

import type {
  AboutFaqItem,
  CareerTrackItem,
  CompanyCredentialItem,
  GuidingTenetItem,
  SourcingCorridorItem,
  SourcingNodeCallout,
  SourcingStatItem,
  StoryStatItem,
  StrategicObjectiveItem,
  SupplyPillarItem,
  TeamDepartmentItem,
} from '../types/about';

export const STORY_STATS: StoryStatItem[] = [
  {
    id: 'years',
    value: '14+',
    label: 'Years Institutional Track Record',
    valueColorClass: 'text-[var(--color-primary)]',
  },
  {
    id: 'contracts',
    value: '1,200+',
    label: 'Contracts Fulfilled in East Africa',
    valueColorClass: 'text-[var(--color-electric)]',
  },
];

export const SUPPLY_PILLARS: SupplyPillarItem[] = [
  {
    id: 'software-it',
    title: 'Software Reselling & IT Solutions',
    description:
      'Authorized regional distribution and local compliance for specialized design and technical modeling suites:',
    icon: pillarSoftwareIcon,
    iconWidth: 26.67,
    iconHeight: 21.33,
    items: [
      'Autodesk AEC Collection, AutoCAD, Civil 3D',
      'CADGlobal Engineering Software Licenses',
      'Rhino 3D, SketchUp Pro Institutional Seats',
      'Enterprise Servers, Firewalls & Workstations',
    ],
    ctaLabel: 'Explore Licensing',
    ctaHref: '/autodesk-software',
  },
  {
    id: 'industrial-electrical',
    title: 'Industrial & Electrical Supplies',
    description:
      'Heavy-duty infrastructure hardware and precision instrumentation built for demanding East African environments:',
    icon: pillarIndustrialIcon,
    iconWidth: 24.04,
    iconHeight: 24.68,
    items: [
      'Mechanical & High-Voltage Electrical Gear',
      'Surveying Instruments, Total Stations & GPS',
      'Industrial Power Tools, Generators & Pumps',
      'OSHA Certified Personal Protective Equipment (PPE)',
    ],
    ctaLabel: 'View Hardware Catalog',
    ctaHref: '/technology-solutions',
  },
  {
    id: 'corporate-procurement',
    title: 'Corporate & General Procurement',
    description:
      'Turnkey supply fulfillment ensuring seamless everyday corporate workflows and major mission deployments:',
    icon: pillarProcurementIcon,
    iconWidth: 26.67,
    iconHeight: 24,
    items: [
      'Commercial Ergonomic Furniture & Fit-outs',
      'Enterprise Stationery & Archival Systems',
      'Heavy Inverter, Solar & UPS Power Backup Equipment',
      'Institutional Event Logistics & Physical Assets',
    ],
    ctaLabel: 'Procurement Services',
    ctaHref: '/#get-a-quote',
  },
];

export const GUIDING_TENETS: GuidingTenetItem[] = [
  {
    id: 'vision',
    title: 'Our Vision',
    quote: '“Build Aspirel Uganda Ltd to be referred to as the most favorable company in our industry.”',
    icon: tenetVisionIcon,
    iconWidth: 25.67,
    iconHeight: 17.5,
  },
  {
    id: 'mission',
    title: 'Our Mission',
    quote:
      '“We are committed to provide our products at the right time at the right place with zero tolerance.”',
    icon: tenetMissionIcon,
    iconWidth: 23.39,
    iconHeight: 23.42,
  },
  {
    id: 'philosophy',
    title: 'Our Philosophy',
    quote: '“Deploy ethical systems and ideas that work.”',
    icon: tenetPhilosophyIcon,
    iconWidth: 17.5,
    iconHeight: 23.33,
  },
];

export const STRATEGIC_OBJECTIVES: StrategicObjectiveItem[] = [
  {
    id: 'brand-integrity',
    title: 'Brand Integrity',
    description: 'Uphold institutional reputation through 100% genuine origin certifications.',
    icon: objIntegrityIcon,
    iconWidth: 16.5,
    iconHeight: 15.75,
  },
  {
    id: 'core-competences',
    title: 'Core Competences',
    description:
      'Continuous technical upskilling across CAD engineering and modern industrial logistics.',
    icon: objCompetencesIcon,
    iconWidth: 14.26,
    iconHeight: 15,
  },
  {
    id: 'harness-opportunities',
    title: 'Harness Opportunities',
    description:
      'Anticipate East African infrastructure demand with proactive inventory reserves.',
    icon: objOpportunitiesIcon,
    iconWidth: 16.5,
    iconHeight: 12.75,
  },
  {
    id: 'committed-workforce',
    title: 'Committed Workforce',
    description:
      'Nurture a field team driven by high ethical standards and client responsiveness.',
    icon: objWorkforceIcon,
    iconWidth: 18,
    iconHeight: 9,
  },
];

export const SOURCING_CORRIDORS: SourcingCorridorItem[] = [
  {
    id: 'us-uk',
    region: 'United States & United Kingdom',
    specialty: 'Software & Precision Optics',
  },
  {
    id: 'netherlands',
    region: 'The Netherlands',
    specialty: 'Heavy Marine & Logistics Hardware',
  },
  {
    id: 'india-china',
    region: 'India & China',
    specialty: 'Industrial Tools, PPE & Electrical',
  },
];

export const SOURCING_NODE_CALLOUTS: SourcingNodeCallout[] = [
  { id: 'usa', line1: 'USA', line2: '(Cad/Autodesk)' },
  { id: 'uk', line1: 'UK (Tech &', line2: 'Standards)' },
  { id: 'nl', line1: 'Netherlands', line2: '(Supply)' },
  { id: 'in-cn', line1: 'India & China', line2: '(Industrial)' },
];

export const SOURCING_STATS: SourcingStatItem[] = [
  { id: 'customs', value: '100%', label: 'Customs Compliant' },
  { id: 'counterfeit', value: 'Zero', label: 'Counterfeit Tolerance' },
  { id: 'freight', value: 'Air/Sea', label: 'Dedicated Freight Routes' },
];

export const TEAM_DEPARTMENTS: TeamDepartmentItem[] = [
  {
    id: 'executive',
    title: 'Executive Leadership',
    badgeIcon: teamExecBadgeIcon,
    badgeIconWidth: 19.85,
    badgeIconHeight: 17,
    isExecutive: true,
    members: [
      {
        id: 'ndawula-joseph',
        name: 'Ndawula Joseph',
        role: 'Managing Director',
        bio: 'Steers strategic partnerships and institutional government relations.',
        photo: ndawulaJosephImg,
      },
      {
        id: 'ndawula-sheila',
        name: 'Ndawula Sheila',
        role: 'General Manager',
        bio: 'Oversees daily operational compliance, HR, and corporate governance.',
        photo: ndawulaSheilaImg,
      },
    ],
  },
  {
    id: 'sales-success',
    title: 'Sales & Customer Success',
    badgeIcon: teamSalesBadgeIcon,
    badgeIconWidth: 20,
    badgeIconHeight: 18,
    members: [
      {
        id: 'kimani-david',
        name: 'Kimani David',
        role: 'Sales & Marketing',
        bio: 'Enterprise account strategy and key institutional client relations.',
        photo: kimaniDavidImg,
      },
      {
        id: 'kisitu-ghulamu',
        name: 'Kisitu Ghulamu',
        role: 'Business Developer',
        bio: 'Infrastructure sector expansion and NGO tender procurement.',
        photo: kisituGhulamuImg,
      },
      {
        id: 'nabumba-maxensia',
        name: 'Nabumba Maxensia',
        role: 'Sales Officer',
        bio: 'Corporate supplies fulfillment and quote specifications.',
        photo: nabumbaMaxensiaImg,
      },
      {
        id: 'cyril-ateesa',
        name: 'Cyril Ateesa',
        role: 'Customer Success Officer',
        bio: 'Post-delivery SLA compliance and client satisfaction audit.',
        photo: teamCyrilImg,
      },
    ],
  },
  {
    id: 'procurement-tech',
    title: 'Procurement, Field & Technical Trainers',
    badgeIcon: teamTechBadgeIcon,
    badgeIconWidth: 21.9,
    badgeIconHeight: 18,
    members: [
      {
        id: 'balitema-paul',
        name: 'Balitema Paul',
        role: 'Purchase Executive',
        bio: 'Supplier vetting and global freight rate management.',
        photo: balitemaPaulImg,
      },
      {
        id: 'oscar-bwire',
        name: 'Oscar Bwire',
        role: 'Technical Manager',
        bio: 'Hardware diagnostic, warranty testing, and assembly.',
        photo: teamOscarImg,
      },
      {
        id: 'wassajja-brian',
        name: 'Wassajja Brian',
        role: 'Field Officer',
        bio: 'On-site logistics dispatch, commissioning and validation.',
        photo: wassajjaBrianImg,
      },
      {
        id: 'tom-mwanje',
        name: 'Eng. Tom Mwanje',
        role: 'Autodesk Certified Trainer',
        bio: 'Specialized Civil 3D & Revit instructional workshops.',
        photo: tomMwanjeImg,
      },
      {
        id: 'kateregga-david',
        name: 'Eng. Kateregga David',
        role: 'Autodesk Trainer',
        bio: 'BIM architecture implementations and licensing setup.',
        photo: katereggaDavidImg,
      },
    ],
  },
];

export const COMPANY_CREDENTIALS: CompanyCredentialItem[] = [
  {
    id: 'legal-entity',
    label: 'REGISTERED LEGAL ENTITY',
    value: 'Aspirel Uganda Limited',
    valueColorClass: 'text-[var(--color-ink-dark)]',
    valueFontClass: 'font-[var(--font-heading)] text-[18px] font-semibold',
    subtext: 'Limited Liability Corporation',
    subtextColorClass: 'text-[var(--color-eyebrow)]',
  },
  {
    id: 'ursb',
    label: 'REGISTRATION NUMBER (URSB)',
    value: 'Inc. No. 96353',
    valueColorClass: 'text-[var(--color-primary)]',
    valueFontClass: 'font-[var(--font-heading)] text-[18px] font-semibold',
    subtext: 'Uganda Registration Services Bureau',
    subtextColorClass: 'text-[var(--color-muted)]',
  },
  {
    id: 'ura-tin',
    label: 'TAXPAYER IDENTIFICATION (URA)',
    value: 'TIN 1002634611',
    valueColorClass: 'text-[var(--color-primary)]',
    valueFontClass: 'font-[var(--font-heading)] text-[18px] font-semibold',
    subtext: 'Compliant & Active Tax Clearance',
    subtextColorClass: 'font-medium text-[var(--color-status-green)]',
  },
  {
    id: 'kampala-office',
    label: 'KAMPALA COMMERCIAL OFFICE',
    value: 'Plot 19, Kyambogo View Road',
    valueColorClass: 'text-[var(--color-ink-dark)]',
    valueFontClass: 'font-[var(--font-body)] text-[16px] font-semibold',
    subtext: 'Ministers Village, Ntinda, P.O Box 127297, Kampala',
    subtextColorClass: 'text-[var(--color-muted)]',
  },
  {
    id: 'telephone',
    label: 'DIRECT TELEPHONE & INSTANT DESK',
    value: '+256 414 580 857',
    valueColorClass: 'text-[var(--color-ink-dark)]',
    valueFontClass: 'font-[var(--font-body)] text-[16px] font-semibold',
    subtext: 'WhatsApp Business: +256 782 726 275',
    subtextColorClass: 'text-[var(--color-muted)]',
  },
  {
    id: 'inquiries',
    label: 'INSTITUTIONAL INQUIRIES',
    value: 'info@aspireluganda.com',
    valueColorClass: 'text-[var(--color-ink-dark)]',
    valueFontClass: 'font-[var(--font-body)] text-[16px] font-semibold',
    subtext: 'Mon – Fri: 8:00 AM – 5:30 PM EAT',
    subtextColorClass: 'text-[var(--color-muted)]',
  },
];

export const CAREER_TRACKS: CareerTrackItem[] = [
  {
    id: 'tech-support',
    label: 'Technical Support',
    icon: careersSupportIcon,
    iconWidth: 16.43,
    iconHeight: 13.5,
  },
  {
    id: 'b2b-sales',
    label: 'B2B Sales',
    icon: careersSalesIcon,
    iconWidth: 15,
    iconHeight: 9,
  },
  {
    id: 'procurement',
    label: 'Procurement',
    icon: careersProcurementIcon,
    iconWidth: 15,
    iconHeight: 15,
  },
  {
    id: 'cad-trainers',
    label: 'CAD Trainers',
    icon: careersTrainersIcon,
    iconWidth: 16.5,
    iconHeight: 13.5,
  },
];

export const ABOUT_FAQ_ITEMS: AboutFaqItem[] = [
  {
    id: 'about-faq-1',
    question: 'Is Aspirel Uganda Limited legally incorporated and tax-registered?',
    answer:
      'Yes. Aspirel Uganda Limited is incorporated under the Companies Act of the Republic of Uganda (URSB Registration Inc. No. 96353) and maintains active URA tax registration (TIN 1002634611) and PPDA vendor compliance.',
  },
  {
    id: 'about-faq-2',
    question: 'Where are your physical headquarters located in Uganda?',
    answer:
      'Our commercial office and logistics desk are located at Plot 19, Kyambogo View Road, Ministers Village, Ntinda (P.O Box 127297), Kampala, Uganda, open Monday through Friday from 8:00 AM to 5:30 PM EAT.',
  },
  {
    id: 'about-faq-3',
    question: 'Who leads Aspirel’s corporate and technical governance?',
    answer:
      'Aspirel is led by Managing Director Ndawula Joseph and General Manager Ndawula Sheila, supported by specialized sales, procurement, field engineering, and Autodesk Certified Trainer teams.',
  },
  {
    id: 'about-faq-4',
    question: 'How can institutional procurement departments download your company profile?',
    answer:
      'Procurement officers can request or download our verified corporate profile and compliance pack directly via the Company Profile action on this page or by emailing info@aspireluganda.com.',
  },
  {
    id: 'about-faq-5',
    question: 'What is the process for applying for employment at Aspirel?',
    answer:
      'Submit your CV and relevant technical or commercial credentials directly to info@aspireluganda.com with your target discipline (Technical Support, B2B Sales, Procurement, or CAD Training) in the subject line.',
  },
];
