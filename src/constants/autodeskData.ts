import aec3dsmaxIcon from '../assets/icons/autodesk/aec-3dsmax.svg';
import aecAdvanceSteelIcon from '../assets/icons/autodesk/aec-advance-steel.svg';
import aecAutocadIcon from '../assets/icons/autodesk/aec-autocad.svg';
import aecCadmepIcon from '../assets/icons/autodesk/aec-cadmep.svg';
import aecCivil3dIcon from '../assets/icons/autodesk/aec-civil3d.svg';
import aecFormaIcon from '../assets/icons/autodesk/aec-forma.svg';
import aecInfraworksIcon from '../assets/icons/autodesk/aec-infraworks.svg';
import aecInsightIcon from '../assets/icons/autodesk/aec-insight.svg';
import aecNavisworksIcon from '../assets/icons/autodesk/aec-navisworks.svg';
import aecRecapIcon from '../assets/icons/autodesk/aec-recap.svg';
import aecRevitIcon from '../assets/icons/autodesk/aec-revit.svg';
import aecRobotIcon from '../assets/icons/autodesk/aec-robot.svg';
import enablementBuyIcon from '../assets/icons/autodesk/enablement-buy.svg';
import enablementSupportIcon from '../assets/icons/autodesk/enablement-support.svg';
import enablementTrainingIcon from '../assets/icons/autodesk/enablement-training.svg';
import formaBoardIcon from '../assets/icons/autodesk/forma-board.svg';
import formaBuildingIcon from '../assets/icons/autodesk/forma-building.svg';
import formaDataIcon from '../assets/icons/autodesk/forma-data.svg';
import formaSiteIcon from '../assets/icons/autodesk/forma-site.svg';
import me3dsmaxIcon from '../assets/icons/autodesk/me-3dsmax.svg';
import meArnoldIcon from '../assets/icons/autodesk/me-arnold.svg';
import meBifrostIcon from '../assets/icons/autodesk/me-bifrost.svg';
import meFlowIcon from '../assets/icons/autodesk/me-flow.svg';
import meGolaemIcon from '../assets/icons/autodesk/me-golaem.svg';
import meMayaIcon from '../assets/icons/autodesk/me-maya.svg';
import meMotionbuilderIcon from '../assets/icons/autodesk/me-motionbuilder.svg';
import meMudboxIcon from '../assets/icons/autodesk/me-mudbox.svg';
import pdmcAutocadMechIcon from '../assets/icons/autodesk/pdmc-autocad-mech.svg';
import pdmcCamIcon from '../assets/icons/autodesk/pdmc-cam.svg';
import pdmcFactoryIcon from '../assets/icons/autodesk/pdmc-factory.svg';
import pdmcFusionIcon from '../assets/icons/autodesk/pdmc-fusion.svg';
import pdmcInventorIcon from '../assets/icons/autodesk/pdmc-inventor.svg';
import pdmcNastranIcon from '../assets/icons/autodesk/pdmc-nastran.svg';
import pdmcNavisworksIcon from '../assets/icons/autodesk/pdmc-navisworks.svg';
import pdmcNestingIcon from '../assets/icons/autodesk/pdmc-nesting.svg';
import pdmcToleranceIcon from '../assets/icons/autodesk/pdmc-tolerance.svg';
import pdmcVaultIcon from '../assets/icons/autodesk/pdmc-vault.svg';
import brochureAecImg from '../assets/images/autodesk/brochure-aec.png';
import brochureFaqImg from '../assets/images/autodesk/brochure-faq.png';
import brochureFormaImg from '../assets/images/autodesk/brochure-forma.png';
import brochurePdmImg from '../assets/images/autodesk/brochure-pdm.png';
import type {
  AutodeskFaqItem,
  BrochureItem,
  CollectionComparisonRow,
  EnablementCardItem,
  SoftwareProductTile,
} from '../types/autodesk';

export const STICKY_PILL_LINKS = [
  { id: 'aec-collection', label: 'AEC Collection' },
  { id: 'pdmc-collection', label: 'Product Design & Manufacturing' },
  { id: 'autodesk-forma', label: 'Autodesk Forma' },
  { id: 'media-entertainment', label: 'Media & Entertainment' },
  { id: 'comparison-guide', label: 'Which collection?' },
  { id: 'brochures', label: 'Brochures' },
  { id: 'training-support', label: 'Training & Support' },
] as const;

export const AEC_PRODUCTS: SoftwareProductTile[] = [
  {
    id: 'revit',
    name: 'Revit',
    description:
      'Unified BIM software for architectural design, MEP engineering, structural workflows, and construction detailing.',
    tag: 'BIM Modeling',
    icon: aecRevitIcon,
    iconWidth: 21,
    iconHeight: 21,
  },
  {
    id: 'autocad-specialized',
    name: 'AutoCAD Specialized',
    description:
      'Industry-standard 2D drafting and 3D design including Architecture, Electrical, and Mechanical toolsets.',
    tag: '2D/3D Drafting',
    icon: aecAutocadIcon,
    iconWidth: 22.17,
    iconHeight: 21,
  },
  {
    id: 'civil-3d',
    name: 'Civil 3D',
    description:
      'Civil infrastructure design, corridor modeling, earthwork volumetric calculation, and production documentation.',
    tag: 'Civil Infrastructure',
    icon: aecCivil3dIcon,
    iconWidth: 25.67,
    iconHeight: 14,
  },
  {
    id: 'infraworks',
    name: 'InfraWorks',
    description:
      'Preliminary civil design, site context modeling, environmental impact visualization, and feasibility analysis.',
    tag: 'Concept Engineering',
    icon: aecInfraworksIcon,
    iconWidth: 21,
    iconHeight: 21,
  },
  {
    id: 'navisworks-manage',
    name: 'Navisworks Manage',
    description:
      'Project review, multi-disciplinary clash detection, 4D schedule simulation, and construction coordination.',
    tag: 'Clash Detection',
    icon: aecNavisworksIcon,
    iconWidth: 23.33,
    iconHeight: 18.75,
  },
  {
    id: 'robot-structural',
    name: 'Robot Structural',
    description:
      'Advanced structural load testing, finite element verification, and code-compliant structural simulation.',
    tag: 'Structural Analysis',
    icon: aecRobotIcon,
    iconWidth: 12.83,
    iconHeight: 21,
  },
  {
    id: 'advance-steel',
    name: 'Advance Steel',
    description:
      '3D steel detailing, automatic fabrication drawings, connection modeling, and direct CNC integration.',
    tag: 'Steel Detailing',
    icon: aecAdvanceSteelIcon,
    iconWidth: 21.61,
    iconHeight: 21.03,
  },
  {
    id: 'fabrication-cadmep',
    name: 'Fabrication CADmep',
    description:
      'Mechanical, electrical, and plumbing fabrication drafting with manufacturer-specific component libraries.',
    tag: 'MEP Fabrication',
    icon: aecCadmepIcon,
    iconWidth: 19.02,
    iconHeight: 22.81,
  },
  {
    id: 'recap-pro',
    name: 'ReCap Pro',
    description:
      'Point cloud processing and reality capture tools turning drone photogrammetry and laser scans into 3D models.',
    tag: 'Reality Capture',
    icon: aecRecapIcon,
    iconWidth: 23.33,
    iconHeight: 23.33,
  },
  {
    id: '3ds-max',
    name: '3ds Max',
    description:
      'High-fidelity architectural rendering, photorealistic lighting simulation, and cinematic walkthrough animation.',
    tag: 'High-End Visuals',
    icon: aec3dsmaxIcon,
    iconWidth: 23.33,
    iconHeight: 23.33,
  },
  {
    id: 'insight',
    name: 'Insight',
    description:
      'Cloud-driven environmental building performance analysis, solar exposure calculations, and energy optimization.',
    tag: 'Building Analytics',
    icon: aecInsightIcon,
    iconWidth: 18.67,
    iconHeight: 18.67,
  },
  {
    id: 'forma-early-bim',
    name: 'Forma (Early BIM)',
    description:
      'Next-generation cloud planning software assessing microclimate, daylight, and wind profiles from day zero.',
    tag: 'Conceptual Planning',
    icon: aecFormaIcon,
    iconWidth: 25.67,
    iconHeight: 18.67,
  },
];

export const PDMC_PRODUCTS: SoftwareProductTile[] = [
  {
    id: 'inventor-pro',
    name: 'Inventor Pro',
    description:
      'Professional-grade 3D mechanical design, simulation, and documentation.',
    tag: 'Parametric CAD',
    icon: pdmcInventorIcon,
    iconWidth: 18.03,
    iconHeight: 18.51,
  },
  {
    id: 'autocad-mech',
    name: 'AutoCAD Mech',
    description:
      'Standard-based drafting with 700,000+ intelligent manufacturing parts.',
    tag: 'Mechanical Drafting',
    icon: pdmcAutocadMechIcon,
    iconWidth: 20.1,
    iconHeight: 20,
  },
  {
    id: 'fusion',
    name: 'Fusion',
    description:
      'Cloud CAD, CAM, CAE, and PCB integration for rapid collaborative prototyping.',
    tag: 'Integrated Cloud',
    icon: pdmcFusionIcon,
    iconWidth: 24,
    iconHeight: 23,
  },
  {
    id: 'nastran-fea',
    name: 'Nastran FEA',
    description:
      'CAD-embedded finite element analysis for linear and non-linear stress.',
    tag: 'Stress Simulation',
    icon: pdmcNastranIcon,
    iconWidth: 20,
    iconHeight: 19,
  },
  {
    id: 'tolerance-analysis',
    name: 'Tolerance Analysis',
    description:
      '1D stackup analysis to evaluate geometric tolerances before production.',
    tag: 'Quality Assurance',
    icon: pdmcToleranceIcon,
    iconWidth: 20,
    iconHeight: 12,
  },
  {
    id: 'inventor-nesting',
    name: 'Inventor Nesting',
    description:
      'Automated raw sheet metal and panel layout optimization to eliminate waste.',
    tag: 'Material Optimization',
    icon: pdmcNestingIcon,
    iconWidth: 18,
    iconHeight: 18,
  },
  {
    id: 'inventor-cam',
    name: 'Inventor CAM',
    description:
      'Integrated 2.5-axis to 5-axis milling, turning, and mill-turn CNC programming.',
    tag: 'CNC Toolpaths',
    icon: pdmcCamIcon,
    iconWidth: 17.2,
    iconHeight: 20.38,
  },
  {
    id: 'factory-design',
    name: 'Factory Design',
    description:
      'Plan, optimize, and validate entire industrial workshop layouts in 3D.',
    tag: 'Facility Layout',
    icon: pdmcFactoryIcon,
    iconWidth: 20,
    iconHeight: 20,
  },
  {
    id: 'vault-basic',
    name: 'Vault Basic',
    description:
      'Secure file management, version tracking, and revision governance for CAD files.',
    tag: 'Data Management',
    icon: pdmcVaultIcon,
    iconWidth: 20,
    iconHeight: 20,
  },
  {
    id: 'pdmc-navisworks',
    name: 'Navisworks',
    description:
      'Large-scale mechanical assembly inspection and layout coordination review.',
    tag: 'Coordination',
    icon: pdmcNavisworksIcon,
    iconWidth: 22,
    iconHeight: 21,
  },
];

export const FORMA_PRODUCTS: SoftwareProductTile[] = [
  {
    id: 'forma-site-design',
    name: 'Forma Site Design',
    description:
      'Rapid contextual modeling with automated terrain imports, real-time microclimate predictions, solar tracking, and daylight evaluations.',
    tag: 'Microclimate Simulation',
    icon: formaSiteIcon,
    iconWidth: 25.67,
    iconHeight: 25.67,
  },
  {
    id: 'forma-building-design',
    name: 'Forma Building Design',
    description:
      'Intuitive volumetric massing and unit mix tools calculating gross floor area, building parking capacity, and tenant floor yields instantly.',
    tag: 'Massing & Density Metrics',
    icon: formaBuildingIcon,
    iconWidth: 23.33,
    iconHeight: 21,
  },
  {
    id: 'forma-data-management',
    name: 'Forma Data Management',
    description:
      'Centralized project intelligence linking geotechnical surveys, parcel boundaries, and team revisions within the Autodesk Forma industry cloud.',
    tag: 'Unified Cloud Repository',
    icon: formaDataIcon,
    iconWidth: 21,
    iconHeight: 21,
  },
  {
    id: 'forma-board',
    name: 'Forma Board',
    description:
      'Interactive proposal dashboards for client pitches, municipal approvals, and collaborative feasibility reviews between partners.',
    tag: 'Stakeholder Presentations',
    icon: formaBoardIcon,
    iconWidth: 21,
    iconHeight: 21,
  },
];

export const ME_PRODUCTS: SoftwareProductTile[] = [
  {
    id: 'maya',
    name: 'Maya',
    description:
      'Flagship 3D computer animation, modeling, simulation, and rendering for cinema.',
    icon: meMayaIcon,
    iconWidth: 20,
    iconHeight: 20,
  },
  {
    id: '3ds-max-me',
    name: '3ds Max M&E',
    description:
      'Broad toolset for expansive virtual worlds, video game assets, and TV commercials.',
    icon: me3dsmaxIcon,
    iconWidth: 18,
    iconHeight: 20,
  },
  {
    id: 'arnold',
    name: 'Arnold',
    description:
      'Academy Award-winning Monte Carlo ray tracing renderer for complex lighting setups.',
    icon: meArnoldIcon,
    iconWidth: 22,
    iconHeight: 22,
  },
  {
    id: 'motionbuilder',
    name: 'MotionBuilder',
    description:
      'Real-time 3D character motion capture playback, rigging, and virtual staging.',
    icon: meMotionbuilderIcon,
    iconWidth: 18,
    iconHeight: 20,
  },
  {
    id: 'mudbox',
    name: 'Mudbox',
    description:
      'Digital 3D sculpting and high-resolution texture painting application.',
    icon: meMudboxIcon,
    iconWidth: 19,
    iconHeight: 17.99,
  },
  {
    id: 'bifrost',
    name: 'Bifrost',
    description:
      'Visual programming environment for procedural generation, fire, liquids, and particles.',
    icon: meBifrostIcon,
    iconWidth: 16,
    iconHeight: 20,
  },
  {
    id: 'golaem',
    name: 'Golaem',
    description:
      'Crowd simulation pipeline tool for populating stadium seats and battle scenes.',
    icon: meGolaemIcon,
    iconWidth: 24,
    iconHeight: 12,
  },
  {
    id: 'flow-studio',
    name: 'Flow Studio',
    description:
      'Cloud production tracking, project asset scheduling, and remote creative review.',
    icon: meFlowIcon,
    iconWidth: 20,
    iconHeight: 16,
  },
];

export const COLLECTION_COMPARISON_ROWS: CollectionComparisonRow[] = [
  {
    id: 'aec',
    scenario: 'Designs buildings, infrastructure, roads, and bridges',
    audience: 'Civil contractors, architectural consultants, MEP designers, structural firms.',
    collectionName: 'AEC Collection',
    badgeColorClass: 'bg-[var(--color-primary)] text-[var(--color-white)]',
    tools:
      'Revit, AutoCAD, Civil 3D, Navisworks Manage, InfraWorks, Robot Structural Analysis',
  },
  {
    id: 'pdmc',
    scenario: 'Fabricates machinery, factory setups, or consumer products',
    audience: 'Manufacturing plants, machine shops, sheet metal fabricators, plant operators.',
    collectionName: 'PD&M Collection',
    badgeColorClass: 'bg-[var(--color-eyebrow)] text-[var(--color-white)]',
    tools:
      'Inventor Professional, AutoCAD Mechanical, Fusion, Nastran, Vault Basic, Inventor CAM',
  },
  {
    id: 'me',
    scenario: 'Produces film visual effects, 3D games, and animations',
    audience: 'Broadcasters, creative studios, commercial animators, visualization artists.',
    collectionName: 'M&E Collection',
    badgeColorClass: 'bg-[var(--color-secondary)] text-[var(--color-white)]',
    tools: 'Maya, 3ds Max, Arnold, MotionBuilder, Mudbox, Bifrost procedural graph',
  },
  {
    id: 'autocad',
    scenario: 'Only needs general 2D drafting and documentation',
    audience: 'Quantity surveyors, site supervisors, general draftsmen.',
    collectionName: 'AutoCAD / AutoCAD LT',
    badgeColorClass: 'bg-[var(--color-surface-tint)] text-[var(--color-body)] font-semibold',
    tools:
      'Standalone AutoCAD, Web and Mobile App access, Standard 2D drafting toolsets',
  },
];

export const BROCHURES_LIST: BrochureItem[] = [
  {
    id: 'aec-guide',
    title: 'AEC Collection Guide',
    description: 'Complete overview of Revit, Civil 3D, and workflow integrations.',
    badgeText: 'PDF · 4.2 MB',
    badgeBgClass: 'bg-[var(--color-primary)]',
    image: brochureAecImg,
    imageAlt: 'Autodesk AEC Collection technical brochure cover',
  },
  {
    id: 'pdm-sheet',
    title: 'PD&M Solution Sheet',
    description: 'Inventor Pro, Nastran FEA simulation, and tooling utilities guide.',
    badgeText: 'PDF · 3.8 MB',
    badgeBgClass: 'bg-[var(--color-eyebrow)]',
    image: brochurePdmImg,
    imageAlt: 'Product Design and Manufacturing solution sheet cover',
  },
  {
    id: 'forma-whitepaper',
    title: 'Forma Cloud Whitepaper',
    description: 'Real-time microclimate analytics and early-stage sustainability metrics.',
    badgeText: 'PDF · 2.9 MB',
    badgeBgClass: 'bg-[var(--color-badge-amber)]',
    image: brochureFormaImg,
    imageAlt: 'Autodesk Forma cloud whitepaper cover',
  },
  {
    id: 'uganda-faq',
    title: 'Uganda Licensing FAQ',
    description: 'URA tax withholding, named user setups, and genuine compliance check.',
    badgeText: 'PDF · 1.7 MB',
    badgeBgClass: 'bg-[var(--color-secondary)]',
    image: brochureFaqImg,
    imageAlt: 'Uganda Autodesk licensing FAQ guide cover',
  },
];

export const ENABLEMENT_CARDS: EnablementCardItem[] = [
  {
    id: 'buy-renew',
    title: 'Buy & Renew Locally',
    description:
      'Avoid foreign card limits and international wire complications. Transact in UGX or USD with formal EFRIS fiscalized tax invoices, valid withholding tax documentation, and automated annual renewal notifications.',
    icon: enablementBuyIcon,
    iconWidth: 26.67,
    iconHeight: 21.33,
    bullets: [
      'URA & EFRIS compliant tax documentation',
      'Named user assignment & license allocation',
      'Co-termed multi-year subscription plans',
    ],
    ctaLabel: 'Licensing Quotation',
    ctaHref: '#autodesk-quote-form',
    ctaVariant: 'tint',
  },
  {
    id: 'local-support',
    title: 'Local Technical Support',
    description:
      'Fast, Kampala-based turnaround for installation, Autodesk Account governance, workstation hardware profiling, and license re-assignment without overseas call delays.',
    icon: enablementSupportIcon,
    iconWidth: 29.2,
    iconHeight: 24,
    bullets: [
      'Same-day remote diagnostic assistance',
      'On-premise deployment across office LANs',
      'Version migration & file template audits',
    ],
    ctaLabel: 'Call Support Desk',
    ctaHref: 'tel:+256414580857',
    ctaVariant: 'tint',
  },
  {
    id: 'certified-training',
    title: 'Certified Team Training',
    description:
      "Upskill engineers and architects with customized corporate workshops delivered by Uganda's leading certified practitioners:",
    icon: enablementTrainingIcon,
    iconWidth: 29.33,
    iconHeight: 24,
    highlightBox: {
      title: 'Eng. Tom Mwanje & Eng. Kateregga David',
      subtitle:
        'Senior Structural & BIM Systems Specialists leading live practical sessions on Revit, Civil 3D, and Navisworks.',
    },
    bullets: [
      'Project-based company cohort syllabus',
      'Accredited CPD certification for engineers',
    ],
    ctaLabel: 'Book Training Workshop',
    ctaHref: '#autodesk-quote-form',
    ctaVariant: 'primary',
  },
];

export const AUTODESK_FAQS: AutodeskFaqItem[] = [
  {
    id: 'faq-purchase',
    question: 'How do I purchase genuine Autodesk software licenses in Uganda?',
    answer:
      'Request an itemized quotation from Aspirel Uganda Limited via our online form, email (info@aspireluganda.com), or WhatsApp desk. We issue an official proforma invoice in UGX or USD, process payment locally, and assign seats directly to your Autodesk Account.',
  },
  {
    id: 'faq-difference',
    question:
      'What is the difference between individual products (e.g., Revit) and industry Collections?',
    answer:
      'Individual subscriptions cover a single tool (such as AutoCAD or Revit), whereas an Industry Collection (AEC, PD&M, or M&E) bundles 8–12 interconnected applications at a significantly lower cost than licensing two or more standalone tools.',
  },
  {
    id: 'faq-efris',
    question:
      'Can Aspirel handle Uganda Revenue Authority (URA) tax compliance and EFRIS invoicing?',
    answer:
      'Yes. All Autodesk software transactions are billed locally by Aspirel Uganda Limited (TIN 1002634611) with formal EFRIS fiscalized tax invoices and full URA withholding tax documentation.',
  },
  {
    id: 'faq-delivery',
    question: 'How are licenses delivered, assigned, and managed after payment?',
    answer:
      'Subscriptions are provisioned electronically to your organization’s Autodesk Account admin portal. Named users receive instant activation invites, and our Kampala technical team assists with seat assignment and installation.',
  },
  {
    id: 'faq-training',
    question:
      'Do you offer on-premise training and engineering software rollout in Uganda?',
    answer:
      'Yes. Our certified specialists (including Eng. Tom Mwanje and Eng. Kateregga David) deliver customized, project-based Revit, Civil 3D, and Navisworks workshops at client premises across Uganda.',
  },
  {
    id: 'faq-renew',
    question: 'Can we renew existing Autodesk subscriptions through Aspirel?',
    answer:
      'Yes. We can renew, co-term, or consolidate your existing Autodesk subscriptions into a single annual or 3-year institutional contract with zero downtime.',
  },
];
