import pillLicensingIcon from '../assets/icons/software-licensing/pill-licensing.svg';
import pillSupportIcon from '../assets/icons/software-licensing/pill-support.svg';
import pillTrainingIcon from '../assets/icons/software-licensing/pill-training.svg';
import pillCustomIcon from '../assets/icons/software-licensing/pill-custom.svg';
import licNewIcon from '../assets/icons/software-licensing/lic-new.svg';
import licRenewalIcon from '../assets/icons/software-licensing/lic-renewal.svg';
import licUsersIcon from '../assets/icons/software-licensing/lic-users.svg';
import licComplianceIcon from '../assets/icons/software-licensing/lic-compliance.svg';
import devScopeIcon from '../assets/icons/software-licensing/dev-scope.svg';
import devWireframesIcon from '../assets/icons/software-licensing/dev-wireframes.svg';
import devUatIcon from '../assets/icons/software-licensing/dev-uat.svg';
import devGoliveIcon from '../assets/icons/software-licensing/dev-golive.svg';
import teamOscarImg from '../assets/images/software-licensing/team-oscar.png';
import teamCyrilImg from '../assets/images/software-licensing/team-cyril.png';

import type {
  CustomDevPhase,
  LicensingCardItem,
  LicensingPillItem,
  SoftwareLicensingFaqItem,
  SupportTeamMember,
} from '../types/softwareLicensing';

export const LICENSING_PILL_NAV: LicensingPillItem[] = [
  {
    id: 'licensing-renewals',
    label: 'Licensing & Renewals',
    href: '#licensing-renewals',
    icon: pillLicensingIcon,
    iconWidth: 12,
    iconHeight: 15,
  },
  {
    id: 'technical-support',
    label: 'Technical Support',
    href: '#technical-support',
    icon: pillSupportIcon,
    iconWidth: 15,
    iconHeight: 13.5,
  },
  {
    id: 'customer-training',
    label: 'Customer Training',
    href: '#customer-training',
    icon: pillTrainingIcon,
    iconWidth: 16.5,
    iconHeight: 13.5,
  },
  {
    id: 'custom-systems',
    label: 'Custom Systems',
    href: '#custom-systems',
    icon: pillCustomIcon,
    iconWidth: 13.5,
    iconHeight: 16.5,
  },
];

export const LICENSING_CARDS: LicensingCardItem[] = [
  {
    id: 'new-licences',
    title: 'New licences',
    description:
      'The right licence type and number of users, quoted clearly. Multi-user, single-user, AEC Collections, and Revit standalone deployments tailored to project needs.',
    footerLabel: 'Fast turnaround quotes',
    icon: licNewIcon,
    iconWidth: 25,
    iconHeight: 13,
  },
  {
    id: 'renewals-upgrades',
    title: 'Renewals & upgrades',
    description:
      'Renewal reminders and quotations before your subscription ends, preventing critical work stoppages, design lockouts, or legacy format obsolescence.',
    footerLabel: 'Zero downtime cutovers',
    icon: licRenewalIcon,
    iconWidth: 17,
    iconHeight: 24,
  },
  {
    id: 'user-seat-management',
    title: 'User & seat management',
    description:
      'Add or reassign users and cloud seats as your team changes. We assist project leads with Autodesk Account admin, SSO setups, and access tiering.',
    footerLabel: 'Cloud & team flexibility',
    icon: licUsersIcon,
    iconWidth: 22,
    iconHeight: 18,
  },
  {
    id: 'compliance-institutions',
    title: 'Compliance for institutions',
    description:
      'Tax-compliant documentation, audit readiness, and URA e-invoicing for donors and public procurement across Uganda and East Africa.',
    footerLabel: '100% Audit-certified',
    icon: licComplianceIcon,
    iconWidth: 17,
    iconHeight: 22,
  },
];

export const SUPPORT_SCOPE_ITEMS: string[] = [
  'Installation and activation across workstations',
  'Workstation hardware specs & GPU driver configuration',
  'Troubleshooting file crashes, plug-ins & licensing errors',
  'Autodesk account sync, single sign-on & cloud pools',
  'After-sales queries on supplied surveying & IT equipment',
];

export const SUPPORT_TEAM_MEMBERS: SupportTeamMember[] = [
  {
    id: 'oscar-bwire',
    name: 'Oscar Bwire',
    role: 'Technical Manager',
    focus: 'Licence deployments & CAD systems',
    avatar: teamOscarImg,
  },
  {
    id: 'cyril-ateesa',
    name: 'Cyril Ateesa',
    role: 'Customer Success',
    focus: 'Order management & URA compliance',
    avatar: teamCyrilImg,
  },
];

export const CUSTOM_DEV_PHASES: CustomDevPhase[] = [
  {
    id: 'phase-1',
    step: '1',
    phaseLabel: 'PHASE 01',
    title: 'Understand',
    description:
      'Map processes, users, reports, legacy systems, operational pain points, and administrative workflows on-site.',
    footerLabel: 'Requirements & Scope',
    icon: devScopeIcon,
    iconWidth: 13,
    iconHeight: 12,
  },
  {
    id: 'phase-2',
    step: '2',
    phaseLabel: 'PHASE 02',
    title: 'Design',
    description:
      'Agree screens, data schemas, access rights, role hierarchies, audit logs, and approval hierarchies before writing code.',
    footerLabel: 'Interactive Wireframes',
    icon: devWireframesIcon,
    iconWidth: 13,
    iconHeight: 12,
  },
  {
    id: 'phase-3',
    step: '3',
    phaseLabel: 'PHASE 03',
    title: 'Build & test',
    description:
      'Develop system, integrate regional payment/tax APIs, and conduct thorough user acceptance testing with departmental leads.',
    footerLabel: 'UAT & Security Audits',
    icon: devUatIcon,
    iconWidth: 13,
    iconHeight: 11,
  },
  {
    id: 'phase-4',
    step: '4',
    phaseLabel: 'PHASE 04',
    title: 'Launch & support',
    description:
      'Train staff, execute safe data migration, launch production instance, and provide dedicated SLA maintenance.',
    footerLabel: 'Go-Live & Local SLA',
    icon: devGoliveIcon,
    iconWidth: 15,
    iconHeight: 14,
  },
];

export const SOFTWARE_LICENSING_FAQS: SoftwareLicensingFaqItem[] = [
  {
    id: 'which-software',
    question: 'Which software can you license?',
    answer:
      'We supply and manage official subscriptions for Autodesk (AutoCAD, Revit, Civil 3D, AEC Collection, PDMC, Forma, Maya, 3ds Max), Microsoft 365 and Windows Server, plus leading GIS, structural, and business software.',
  },
  {
    id: 'renewal-reminders',
    question: 'Can you remind us before our licences expire?',
    answer:
      'Yes. Our Customer Success desk tracks your renewal dates and sends proactive reminders and compliant renewal quotations well ahead of expiry so your teams never experience lockouts or project downtime.',
  },
  {
    id: 'software-training',
    question: 'Do you offer software training?',
    answer:
      'Yes. Customers who procure software through Aspirel can request tailored onboarding and workflow training delivered by our certified Autodesk trainers, Eng. Tom Mwanje and Eng. Kateregga David.',
  },
  {
    id: 'technical-support',
    question: 'How do I get technical support?',
    answer:
      'You can reach our Kampala technical desk directly by phone (+256 414 580 857), WhatsApp (+256 782 726 275), or email (info@aspireluganda.com), with an average initial response under 45 minutes.',
  },
  {
    id: 'custom-hr-sales',
    question: 'Can you build a custom HR or sales system?',
    answer:
      'Yes. Our software engineering team designs and builds bespoke web-based database, HR, inventory, and sales management systems tailored to Ugandan and East African approval workflows, reporting, and local or cloud hosting.',
  },
];
