import swArchicadIcon from '../assets/icons/technology/sw-archicad.svg';
import swArchicadBrand from '../assets/icons/technology/sw-archicad-brand.svg';
import swSketchupIcon from '../assets/icons/technology/sw-sketchup.svg';
import swSketchupBrand from '../assets/icons/technology/sw-sketchup-brand.svg';
import swRhinoIcon from '../assets/icons/technology/sw-rhino.svg';
import swRhinoBrand from '../assets/icons/technology/sw-rhino-brand.svg';
import swBentleyIcon from '../assets/icons/technology/sw-bentley.svg';
import swBentleyBrand from '../assets/icons/technology/sw-bentley-brand.svg';
import swCivilcadIcon from '../assets/icons/technology/sw-civilcad.svg';
import swCivilcadBrand from '../assets/icons/technology/sw-civilcad-brand.svg';
import swTopconIcon from '../assets/icons/technology/sw-topcon.svg';
import swTopconBrand from '../assets/icons/technology/sw-topcon-brand.svg';

import bizMicrosoftIcon from '../assets/icons/technology/biz-microsoft.svg';
import bizOracleIcon from '../assets/icons/technology/biz-oracle.svg';
import bizAdobeIcon from '../assets/icons/technology/biz-adobe.svg';

import sysHrIcon from '../assets/icons/technology/sys-hr.svg';
import sysSalesIcon from '../assets/icons/technology/sys-sales.svg';
import sysDbIcon from '../assets/icons/technology/sys-db.svg';

import hardwareComputersImg from '../assets/images/technology/hardware-computers.png';
import hardwarePrintersImg from '../assets/images/technology/hardware-printers.png';
import hardwareMobileImg from '../assets/images/technology/hardware-mobile.png';
import hardwareAccessoriesImg from '../assets/images/technology/hardware-accessories.png';

import surveyTopconImg from '../assets/images/technology/survey-topcon.png';
import surveyMappingDroneImg from '../assets/images/technology/survey-mapping-drone.png';
import surveyInspectionDroneImg from '../assets/images/technology/survey-inspection-drone.png';

import supportActivationIcon from '../assets/icons/technology/support-activation.svg';
import supportHelpdeskIcon from '../assets/icons/technology/support-helpdesk.svg';
import supportTrainingIcon from '../assets/icons/technology/support-training.svg';

import indEngineeringIcon from '../assets/icons/technology/ind-engineering.svg';
import indGovernmentIcon from '../assets/icons/technology/ind-government.svg';
import indManufacturingIcon from '../assets/icons/technology/ind-manufacturing.svg';
import indCorporateIcon from '../assets/icons/technology/ind-corporate.svg';
import indEnergyIcon from '../assets/icons/technology/ind-energy.svg';

import type {
  BusinessSoftwareItem,
  CustomSystemFeature,
  DashboardModuleRow,
  DesignSoftwareItem,
  HardwareItem,
  SupportPillar,
  SurveyingDroneItem,
  TechFaqItem,
  TechIndustryItem,
  TechPillNavItem,
} from '../types/technology';

export const TECH_PILL_NAV_ITEMS: TechPillNavItem[] = [
  { id: 'design-software', label: 'Design software', href: '#design-software' },
  { id: 'business-software', label: 'Business software', href: '#business-software' },
  { id: 'custom-systems', label: 'Custom systems', href: '#custom-systems' },
  { id: 'it-hardware', label: 'IT hardware', href: '#it-hardware' },
  { id: 'surveying-drones', label: 'Surveying & drones', href: '#surveying-drones' },
  { id: 'support-training', label: 'Support & Training', href: '#support-training' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

export const DESIGN_SOFTWARE_ITEMS: DesignSoftwareItem[] = [
  {
    id: 'archicad',
    title: 'Archicad',
    categoryLabel: 'GRAPHISOFT BIM',
    badgeText: 'ARCHICAD 27',
    badgeClasses: 'bg-[#eff6ff] border-[#bfdbfe] text-[#00529b]',
    iconBgClasses: 'bg-[rgba(0,82,155,0.1)] border-[rgba(0,82,155,0.2)]',
    icon: swArchicadIcon,
    brandMark: swArchicadBrand,
    brandMarkWidth: 9.17,
    brandMarkHeight: 15,
    description:
      'Industry-leading BIM software engineered for architects and engineers to design, model, and document buildings in full collaboration.',
    features: [
      'Native IFC & OpenBIM support',
      'Automated documentation & schedules',
      'BIMcloud multi-user collaboration',
    ],
    licenseType: 'Subscription / Perpetual',
    ctaLabel: 'Quote Archicad',
  },
  {
    id: 'sketchup',
    title: 'SketchUp Pro & Studio',
    categoryLabel: 'TRIMBLE SUITE',
    badgeText: 'SketchUp',
    badgeClasses: 'bg-[#fef2f2] border-[#fecaca] text-[#ed1c24]',
    iconBgClasses: 'bg-[rgba(0,95,158,0.1)] border-[rgba(0,95,158,0.2)]',
    icon: swSketchupIcon,
    brandMark: swSketchupBrand,
    brandMarkWidth: 16.67,
    brandMarkHeight: 16.67,
    description:
      'Intuitive, rapid 3D modelling for architecture, interior space planning, landscape development, and construction schematics.',
    features: [
      'LayOut 2D documentation tools',
      '3D Warehouse component library',
      'V-Ray rendering support (Studio)',
    ],
    licenseType: 'Pro & Studio Tiers',
    ctaLabel: 'Quote SketchUp',
  },
  {
    id: 'rhino-3d',
    title: 'Rhino 3D',
    categoryLabel: 'ROBERT MCNEEL',
    badgeText: 'Rhino 8 + Grasshopper',
    badgeClasses: 'bg-[#f1f5f9] border-[#cbd5e1] text-[#334155]',
    iconBgClasses: 'bg-[rgba(15,23,42,0.1)] border-[rgba(51,65,85,0.2)]',
    icon: swRhinoIcon,
    brandMark: swRhinoBrand,
    brandMarkWidth: 15,
    brandMarkHeight: 16.67,
    description:
      'Precise freeform 3D NURBS modeling platform capable of handling unconstrained parametric geometries, industrial design, and fabrication.',
    features: [
      'Built-in Grasshopper algorithmic editor',
      'Accurate curves, surfaces, and solids',
      'SubD organic geometry handling',
    ],
    licenseType: 'Perpetual Commercial',
    ctaLabel: 'Quote Rhino',
  },
  {
    id: 'bentley',
    title: 'Bentley Software',
    categoryLabel: 'INFRASTRUCTURE',
    badgeText: 'Bentley',
    badgeClasses: 'bg-[#ecfdf5] border-[#a7f3d0] text-[#008559]',
    iconBgClasses: 'bg-[rgba(0,133,89,0.1)] border-[rgba(0,133,89,0.2)]',
    icon: swBentleyIcon,
    brandMark: swBentleyBrand,
    brandMarkWidth: 16.67,
    brandMarkHeight: 15,
    description:
      'Comprehensive infrastructure engineering suite including MicroStation, STAAD.Pro structural analysis, and OpenRoads civil design.',
    features: [
      'STAAD.Pro FEA structural design',
      'Civil transportation & utilities modeling',
      'Enterprise asset twin coordination',
    ],
    licenseType: 'Enterprise Licensing',
    ctaLabel: 'Quote Bentley',
  },
  {
    id: 'civilcad',
    title: 'CADGlobal & CivilCAD',
    categoryLabel: 'CIVIL & DRAFTING',
    badgeText: 'CivilCAD',
    badgeClasses: 'bg-[#eef2ff] border-[#c7d2fe] text-[#3730a3]',
    iconBgClasses: 'bg-[rgba(79,70,229,0.1)] border-[rgba(99,102,241,0.2)]',
    icon: swCivilcadIcon,
    brandMark: swCivilcadBrand,
    brandMarkWidth: 16.67,
    brandMarkHeight: 10,
    description:
      'Versatile 2D/3D drafting solutions and civil road profile, earthwork volume calculation, and water drainage engineering utilities.',
    features: [
      'High DWG format interoperability',
      'Earthwork cut & fill calculations',
      'Topographic cross-section generation',
    ],
    licenseType: 'Perpetual Standalone',
    ctaLabel: 'Quote CivilCAD',
  },
  {
    id: 'topcon-survey-sw',
    title: 'Cubic & Topcon Survey',
    categoryLabel: 'GEOMATICS PROCESSING',
    badgeText: 'TOPCON',
    badgeClasses: 'bg-[#fef2f2] border-[#fecaca] text-[#e62e2d]',
    iconBgClasses: 'bg-[rgba(230,46,45,0.1)] border-[rgba(230,46,45,0.2)]',
    icon: swTopconIcon,
    brandMark: swTopconBrand,
    brandMarkWidth: 16.67,
    brandMarkHeight: 16.67,
    description:
      'Field data post-processing software for total station vectors, GNSS observations, digital contouring, and cadastral boundary verification.',
    features: [
      'MAGNET Field & Office integrations',
      'Direct raw coordinate import',
      'UTM coordinate datum transformation',
    ],
    licenseType: 'Dongle / Cloud Key',
    ctaLabel: 'Quote Survey Suite',
  },
];

export const BUSINESS_SOFTWARE_ITEMS: BusinessSoftwareItem[] = [
  {
    id: 'microsoft',
    title: 'Microsoft Commercial',
    icon: bizMicrosoftIcon,
    iconWrapperClasses:
      'bg-[var(--color-surface-tint)] border-[rgba(198,197,212,0.3)] p-[11px]',
    description:
      'Microsoft 365 Business & Enterprise, Windows 11 Enterprise OS, and Windows Server CAL licensing with tenant migration assistance.',
    features: [
      'M365 Business Standard & Premium',
      'Windows Server 2022/2025 Standard',
      'Exchange Online & Azure Hybrid Benefits',
    ],
    ctaLabel: 'Inquire Microsoft Licensing',
  },
  {
    id: 'oracle-mysql',
    title: 'Oracle & MySQL',
    icon: bizOracleIcon,
    iconWrapperClasses:
      'bg-[rgba(248,0,0,0.1)] border-[rgba(248,0,0,0.25)] p-[9px]',
    description:
      'High-availability enterprise database software, core-based licensing, and commercial MySQL subscriptions for transactional systems.',
    features: [
      'Oracle Database Enterprise & Standard',
      'MySQL Commercial Edition & Cluster',
      'Annual Support & Patch Maintenance',
    ],
    ctaLabel: 'Inquire Database Licensing',
  },
  {
    id: 'adobe-acrobat',
    title: 'Adobe Acrobat Pro',
    icon: bizAdobeIcon,
    iconWrapperClasses:
      'bg-[rgba(250,15,0,0.1)] border-[rgba(250,15,0,0.25)] p-[9px]',
    description:
      'The premier PDF tool for creating, combining, editing, electronically signing, and protecting institutional documents across devices.',
    features: [
      'Adobe Acrobat Pro for Teams / Enterprise',
      'Legally binding Adobe Sign workflows',
      'Centralized Admin Console user deployment',
    ],
    ctaLabel: 'Inquire Acrobat Seats',
  },
];

export const CUSTOM_SYSTEM_FEATURES: CustomSystemFeature[] = [
  {
    id: 'hr-management',
    title: 'HR Management System',
    description:
      'Centralized employee profiles, automated leave workflows, biometrics attendance integration, and local statutory tax/NSSF payroll input processing.',
    icon: sysHrIcon,
    iconWidth: 16.67,
    iconHeight: 16.67,
  },
  {
    id: 'sales-quotation',
    title: 'Sales & Quotation Management',
    description:
      'Track enterprise pipeline conversions, issue customized PDF price quotes in UGX/USD, track purchase orders, and monitor sales commissions in real-time.',
    icon: sysSalesIcon,
    iconWidth: 16.67,
    iconHeight: 16.67,
  },
  {
    id: 'custom-databases',
    title: 'Custom Relational Databases',
    description:
      'Scalable PostgreSQL/MySQL database architectures, automated daily backups, role-based access control (RBAC), and scheduled institutional dashboards.',
    icon: sysDbIcon,
    iconWidth: 14.17,
    iconHeight: 18.33,
  },
];

export const DASHBOARD_MODULE_ROWS: DashboardModuleRow[] = [
  {
    module: 'Payroll & Tax Engine',
    status: 'RUNNING',
    lastSync: '2 mins ago',
    action: 'Verify',
  },
  {
    module: 'Client CRM & Orders',
    status: 'RUNNING',
    lastSync: 'Just now',
    action: 'Details',
  },
  {
    module: 'Site Inventory & Drones',
    status: 'SYNCED',
    lastSync: '14 mins ago',
    action: 'Logs',
  },
];

export const IT_HARDWARE_ITEMS: HardwareItem[] = [
  {
    id: 'computers-workstations',
    brands: 'HP · DELL · LENOVO',
    title: 'Computers & Workstations',
    description:
      'High-spec corporate laptops, precision CAD engineering desktops, ECC RAM rendering towers, and mobile engineering workstations.',
    image: hardwareComputersImg,
    imageAlt: 'High-spec corporate laptops and engineering workstations',
    footerNote: '3-Year On-site Care',
  },
  {
    id: 'printers-scanners',
    brands: 'CANON · HP · EPSON',
    title: 'Printers & Scanners',
    description:
      'High-volume multifunction office laser printers, wide-format A0/A1 engineering plotters, and heavy-duty legal document scanners.',
    image: hardwarePrintersImg,
    imageAlt: 'Commercial multifunction office printers and wide-format plotters',
    footerNote: 'Toner & Parts Ready',
  },
  {
    id: 'mobile-tablets',
    brands: 'APPLE · SAMSUNG',
    title: 'Mobile Phones & Tablets',
    description:
      'Enterprise fleet smartphones, ruggedized site inspection tablets with stylus input, and secure MDM deployment options.',
    image: hardwareMobileImg,
    imageAlt: 'Ruggedized site inspection tablet used in the field',
    footerNote: 'Bulk Fleet Rates',
  },
  {
    id: 'enterprise-accessories',
    brands: 'APC · LOGITECH · SANDISK',
    title: 'Enterprise Accessories',
    description:
      'Thunderbolt docking stations, uninterruptible power supplies (UPS), hardware-encrypted SSDs, and executive conference room cameras.',
    image: hardwareAccessoriesImg,
    imageAlt: 'Enterprise server racks, UPS units, and accessories',
    footerNote: 'Kampala Stock',
  },
];

export const SURVEYING_DRONE_ITEMS: SurveyingDroneItem[] = [
  {
    id: 'topcon-surveying',
    badge: 'Topcon Authorized Supply',
    badgeBgClass: 'bg-[var(--color-primary)]',
    title: 'Topcon Surveying Equipment',
    description:
      'Robotic total stations, dual-frequency GNSS/RTK base and rover sets, digital auto-levels, optical prisms, and durable carbon-fiber surveying rods.',
    image: surveyTopconImg,
    imageAlt: 'Topcon robotic total station on road construction site',
    features: [
      'Topcon HiPer VR / HR Multi-constellation GNSS',
      'Topcon GT & OS Series Reflectorless Stations',
      'Calibration certification and factory test reports',
    ],
    ctaLabel: 'Request Topcon Specification & Price',
  },
  {
    id: 'mapping-drones',
    badge: 'RTK Photogrammetry',
    badgeBgClass: 'bg-[var(--color-electric)]',
    title: 'Drones for Surveying & Mapping',
    description:
      'Centimeter-accurate aerial mapping platforms with integrated RTK/PPK receivers for generating digital elevation models (DEM), contours, and high-res orthomosaics.',
    image: surveyMappingDroneImg,
    imageAlt: 'Enterprise RTK mapping drone flying over terrain',
    features: [
      'DJI Enterprise Matrice & Mavic 3 Enterprise',
      'Sub-3cm GSD terrain mapping capabilities',
      'Seamless import into CAD & GIS software',
    ],
    ctaLabel: 'Request Mapping Drone Quote',
  },
  {
    id: 'inspection-drones',
    badge: 'Thermal & Zoom Sensors',
    badgeBgClass: 'bg-[var(--color-secondary)]',
    title: 'Drones for Inspection & Monitoring',
    description:
      'Specialized payloads equipped with radiometric thermal cameras, laser rangefinders, and 200x hybrid zoom for telecommunication towers, bridges, and solar installations.',
    image: surveyInspectionDroneImg,
    imageAlt: 'Inspection drone monitoring utility tower infrastructure',
    features: [
      'Radiometric thermal hotspot detection',
      'IP55 weather resistance for harsh site rain/dust',
      'Safe stand-off distances around power corridors',
    ],
    ctaLabel: 'Request Inspection Drone Quote',
  },
];

export const SUPPORT_PILLARS: SupportPillar[] = [
  {
    id: 'authentic-activation',
    title: 'Authentic Activation',
    description: 'Direct license key assignment in official OEM customer portals.',
    icon: supportActivationIcon,
  },
  {
    id: 'kampala-helpdesk',
    title: 'Kampala Helpdesk',
    description: 'Direct phone & remote support with rapid East Africa response.',
    icon: supportHelpdeskIcon,
  },
  {
    id: 'corporate-training',
    title: 'Corporate Training',
    description: 'On-site tailored modules for engineering and survey staff.',
    icon: supportTrainingIcon,
  },
];

export const SUPPORT_SLA_ITEMS: string[] = [
  'Hardware & Software Compatibility Audit',
  'License Compliance & Multi-Seat Co-terming',
  'Field Surveyor RTK Instrument Calibration',
];

export const TECH_INDUSTRY_ITEMS: TechIndustryItem[] = [
  {
    id: 'engineering-construction',
    title: 'Engineering & Construction',
    description:
      'BIM design software, high-spec mobile workstations, and Topcon field total stations for contractors.',
    icon: indEngineeringIcon,
    iconWidth: 20.08,
    iconHeight: 16.5,
  },
  {
    id: 'government-public',
    title: 'Government & Public Sector',
    description:
      'Institutional volume licensing, secured custom HR/Payroll databases, and PPDA-compliant procurement.',
    icon: indGovernmentIcon,
    iconWidth: 18.33,
    iconHeight: 18.33,
  },
  {
    id: 'manufacturing-industry',
    title: 'Manufacturing & Industry',
    description:
      'Factory automation software, inventory tracking systems, rugged tablets, and thermal inspection drones.',
    icon: indManufacturingIcon,
    iconWidth: 16.53,
    iconHeight: 16.96,
  },
  {
    id: 'corporate-ngo',
    title: 'Corporate & NGO Missions',
    description:
      'Fleet laptop supplies, Microsoft 365 cloud, Adobe Acrobat seats, and custom CRM systems.',
    icon: indCorporateIcon,
    iconWidth: 18.33,
    iconHeight: 16.5,
  },
  {
    id: 'oil-gas-energy',
    title: 'Oil, Gas & Energy',
    description:
      'Bentley infrastructure software, pipeline thermal inspection drones, and geodetic surveying receivers.',
    icon: indEnergyIcon,
    iconWidth: 16.5,
    iconHeight: 16.5,
  },
];

export const TECH_QUOTE_PRODUCT_OPTIONS: string[] = [
  'Design Software (Archicad, SketchUp, Rhino)',
  'Autodesk Commercial & AEC Collection',
  'Business Software (Microsoft 365, Oracle, Adobe)',
  'Custom Enterprise Systems (HR, CRM, Database)',
  'IT Hardware & Corporate Workstations',
  'Topcon Surveying & Enterprise Drones',
];

export const TECH_FAQ_ITEMS: TechFaqItem[] = [
  {
    id: 'faq-1',
    question: 'Are the software licenses genuine and legally compliant in Uganda?',
    answer:
      "Yes, 100%. Aspirel Uganda Limited exclusively supplies authorized commercial, institutional, and educational licenses through official vendor distributor networks. All subscriptions and serials are tied directly to your organization's domain and verified customer admin portal.",
  },
  {
    id: 'faq-2',
    question: 'How does Aspirel develop and deliver Custom Systems?',
    answer:
      'Our engineering team conducts a workflow discovery workshop in Kampala or remotely, maps your statutory, banking, and reporting rules, and delivers modular web and database systems with role-based access control, automated backups, and staff onboarding.',
  },
  {
    id: 'faq-3',
    question: 'Do Topcon surveying instruments come with calibration certificates?',
    answer:
      'Yes. Every Topcon total station, GNSS/RTK rover, and digital level ships with factory test reports and valid calibration certification, alongside optional Kampala bench calibration checks prior to field deployment.',
  },
  {
    id: 'faq-4',
    question: 'Can Aspirel assist with enterprise drone flight permits and pilot training?',
    answer:
      'Yes. We advise institutional buyers on Uganda Civil Aviation Authority (UCAA) registration requirements and provide hands-on photogrammetry, RTK workflow, and safe inspection flight training for your engineering team.',
  },
  {
    id: 'faq-5',
    question: 'What are the typical lead times and delivery areas across Uganda?',
    answer:
      'Digital software licenses are provisioned within 24 hours. In-stock corporate laptops, UPS units, and accessories ship same-day within Kampala and within 24–48 hours to regional hubs including Entebbe, Jinja, Mbarara, Gulu, and Hoima.',
  },
];
