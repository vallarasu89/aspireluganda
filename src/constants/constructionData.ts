import signRegulatoryIcon from '../assets/icons/construction/sign-regulatory.svg';
import signDirectionalIcon from '../assets/icons/construction/sign-directional.svg';
import signPostsIcon from '../assets/icons/construction/sign-posts.svg';
import signFixingsIcon from '../assets/icons/construction/sign-fixings.svg';

import bitumenCutbackIcon from '../assets/icons/construction/bitumen-cutback.svg';
import bitumenEmulsionIcon from '../assets/icons/construction/bitumen-emulsion.svg';

import gabionBoxesImg from '../assets/images/construction/gabion-boxes.jpg';
import gabionMattressesImg from '../assets/images/construction/gabion-mattresses.jpg';

import guardrailCrashIcon from '../assets/icons/construction/guardrail-crash.svg';
import guardrailDelineatorIcon from '../assets/icons/construction/guardrail-delineator.svg';

import waterPipesIcon from '../assets/icons/construction/water-pipes-icon.svg';
import waterValvesIcon from '../assets/icons/construction/water-valves-icon.svg';
import waterPumpsIcon from '../assets/icons/construction/water-pumps-icon.svg';

import surveyTotalStationIcon from '../assets/icons/construction/survey-total-station.svg';
import surveyOpticalLevelIcon from '../assets/icons/construction/survey-optical-level.svg';
import surveyLaserIcon from '../assets/icons/construction/survey-laser.svg';
import surveyAccessoriesIcon from '../assets/icons/construction/survey-accessories.svg';

import type {
  BitumenGradeItem,
  BoqBenefitItem,
  ConstructionFaqItem,
  ConstructionPillNavItem,
  GabionProductItem,
  GuardrailFeatureItem,
  GuardrailSpecRow,
  RoadSignageSpecItem,
  SurveyingItem,
  WaterEquipmentItem,
} from '../types/construction';

export const CONSTRUCTION_PILL_NAV: ConstructionPillNavItem[] = [
  { id: 'road-signage', label: 'Road signage', href: '#road-signage' },
  { id: 'bitumen', label: 'Bitumen', href: '#bitumen' },
  { id: 'gabions', label: 'Gabions', href: '#gabions' },
  { id: 'guardrails', label: 'Guardrails', href: '#guardrails' },
  { id: 'water-engineering', label: 'Water & engineering', href: '#water-engineering' },
  { id: 'surveying', label: 'Surveying', href: '#surveying' },
];

export const ROAD_SIGNAGE_SPECS: RoadSignageSpecItem[] = [
  {
    id: 'regulatory-warning',
    title: 'Regulatory & Warning',
    description:
      'Octagonal stop, triangular cautionary, speed restriction, and priority crossing signage manufactured to strict dimensional tolerances.',
    icon: signRegulatoryIcon,
    iconWidth: 13.33,
    iconHeight: 15,
  },
  {
    id: 'directional-info',
    title: 'Directional & Informational',
    description:
      'Extruded aluminum channel guide signs, advance junction signboards, route confirmation, and toll barrier markers.',
    icon: signDirectionalIcon,
    iconWidth: 15,
    iconHeight: 15,
  },
  {
    id: 'galvanized-posts',
    title: 'Heavy Galvanized Posts',
    description:
      'Hot-dip galvanized circular hollow section (CHS) and universal beam uprights engineered for heavy tropical wind resistance.',
    icon: signPostsIcon,
    iconWidth: 13.33,
    iconHeight: 15,
  },
  {
    id: 'tamper-proof-fixings',
    title: 'Tamper-Proof Fixings',
    description:
      'Anti-theft shear nuts, stainless steel banding, backplates, and reinforced base plates for vandal-resistant installation.',
    icon: signFixingsIcon,
    iconWidth: 13.33,
    iconHeight: 17.5,
  },
];

export const BITUMEN_GRADES: BitumenGradeItem[] = [
  {
    id: 'grade-60-70',
    codeText: '60/70',
    title: 'Penetration Grade 60/70',
    badge: 'Primary Roadwear',
    badgeClasses: 'bg-[var(--color-cream)] text-[var(--color-badge-amber)]',
    description:
      'Standard binder for asphalt concrete surface courses and heavy highway wearing layers across East African trunk roads.',
  },
  {
    id: 'grade-80-100',
    codeText: '80/100',
    title: 'Penetration Grade 80/100',
    badge: 'Pavement Base',
    badgeClasses: 'bg-[var(--color-on-dark)] text-[#333f86]',
    description:
      'Engineered for base course construction, feeder road surfacing, and high-flexibility asphalt pavements in varied terrain.',
  },
  {
    id: 'cutback-mc',
    icon: bitumenCutbackIcon,
    iconWidth: 18,
    iconHeight: 18,
    title: 'Cutback Bitumen (MC-30 & MC-70)',
    badge: 'Prime Coat',
    badgeClasses: 'bg-[var(--color-surface-tint)] text-[var(--color-body)]',
    description:
      'Rapid and medium curing cutbacks optimized for priming untreated granular road bases prior to hot asphalt overlay.',
  },
  {
    id: 'emulsion-k1',
    icon: bitumenEmulsionIcon,
    iconWidth: 16,
    iconHeight: 20,
    title: 'Cationic Bitumen Emulsion (K1-40 & K1-60)',
    badge: 'Tack Coat & Slurry',
    badgeClasses: 'bg-[var(--color-surface-tint)] text-[var(--color-body)]',
    description:
      'Eco-compatible cold application emulsion for tack coating, surface dressing, crack sealing, and pothole patching maintenance.',
  },
];

export const GABION_PRODUCTS: GabionProductItem[] = [
  {
    id: 'gabion-boxes',
    title: 'Gabion Boxes',
    badge: 'Retaining Walls & Headwalls',
    description:
      'Heavily zinc-galvanized (Class A) and optional PVC-coated woven wire mesh structures partitioned into internal cells. Designed for mass gravity retaining structures, deep soil stabilization, highway cut slope protection, and culvert headwalls.',
    image: gabionBoxesImg,
    imageAlt: 'Gabion box retaining wall protecting highway slope',
    specs: [
      'Standard Dimensions: 2×1×1m, 3×1×1m, 1.5×1×1m',
      'Wire Diameter: 2.7mm – 3.4mm heavy galvanized core',
      'Mesh Size: 80×100mm double-twisted non-raveling weave',
    ],
    footerNote: 'Includes tie wire & bracing lacing',
  },
  {
    id: 'gabion-mattresses',
    title: 'Gabion Mattresses',
    badge: 'Erosion & River Training',
    description:
      'Low-profile, large planar area mesh cages engineered for high flexibility and hydraulic scour prevention. Ideally suited for river bank linings, drainage channels, bridge pier protection, and spillway aprons.',
    image: gabionMattressesImg,
    imageAlt: 'Gabion mattress lining river bank against hydraulic erosion',
    specs: [
      'Standard Dimensions: 6×2×0.3m, 4×2×0.3m, 3×2×0.23m',
      'Flexible articulation accommodates ground settlement',
      'High-density zinc coating (>245 g/m²) for submerged durability',
    ],
    footerNote: 'Non-woven geotextile underlay available',
  },
];

export const GUARDRAIL_SPEC_ROWS: GuardrailSpecRow[] = [
  { label: 'Material Grade', value: 'High-tensile steel (Q235B / Q345B)' },
  { label: 'Galvanization', value: 'Hot-dip galvanized (550 g/m² - 600 g/m²)' },
  { label: 'Beam Dimensions', value: '4320mm × 312mm × 3.0mm thickness' },
  { label: 'Component Supply', value: 'Posts (C-Post / Sigma), Spacer blocks, End Fish-tails' },
];

export const GUARDRAIL_FEATURES: GuardrailFeatureItem[] = [
  {
    id: 'crash-cushions',
    title: 'Crash Cushions',
    description: 'Impact energy absorbing end terminals & flared transitions.',
    icon: guardrailCrashIcon,
    iconWidth: 12,
    iconHeight: 15,
  },
  {
    id: 'reflector-delineators',
    title: 'Reflector Delineators',
    description: 'Trapezoidal retroreflective delineators fitted directly to post bolts.',
    icon: guardrailDelineatorIcon,
    iconWidth: 16.5,
    iconHeight: 16.5,
  },
];

export const WATER_EQUIPMENT_ITEMS: WaterEquipmentItem[] = [
  {
    id: 'ductile-hdpe-pipes',
    title: 'Ductile Iron & HDPE Pressure Pipes',
    description:
      'Ductile iron class C25/C30/C40 with cement mortar lining (DN100 to DN1200), alongside PE100 HDPE coils and straight lengths (PN10, PN16).',
    icon: waterPipesIcon,
    iconWidth: 14.94,
    iconHeight: 17.92,
  },
  {
    id: 'sluice-valves',
    title: 'Heavy Sluice Valves & Air Release',
    description:
      'Resilient seated gate valves, double eccentric butterfly valves, kinetic air valves, and check valves tested to ISO 5752 standards.',
    icon: waterValvesIcon,
    iconWidth: 14.67,
    iconHeight: 16.5,
  },
  {
    id: 'dewatering-pumps',
    title: 'Industrial Dewatering & Booster Pumps',
    description:
      'High-flow submersible drainage pumps, diesel trash pumps for active trench excavation dewatering, and multi-stage pressure booster sets.',
    icon: waterPumpsIcon,
    iconWidth: 20.17,
    iconHeight: 14.67,
  },
];

export const SURVEYING_ITEMS: SurveyingItem[] = [
  {
    id: 'total-stations',
    title: 'Total Stations (Topcon)',
    description:
      'Reflectorless range up to 800m, dual-axis tilt compensation, fast distance EDM, and IP66 dust/water resistance for harsh sites.',
    highlight: '1" and 2" angular accuracy',
    icon: surveyTotalStationIcon,
    iconWidth: 18.67,
    iconHeight: 18.67,
  },
  {
    id: 'optical-levels',
    title: 'Automatic Optical Levels',
    description:
      '24x, 28x, and 32x optical magnification with magnetic-damped compensators for precise road alignment and elevation setting.',
    highlight: 'Supplied with tripod & 5m staff',
    icon: surveyOpticalLevelIcon,
    iconWidth: 18.67,
    iconHeight: 21,
  },
  {
    id: 'laser-measures',
    title: 'Handheld Laser Measures',
    description:
      'Long-range outdoor digital viewfinders, Bluetooth integration for mobile CAD apps, and continuous area/volume calculations.',
    highlight: 'Up to 200m range with target plate',
    icon: surveyLaserIcon,
    iconWidth: 18.67,
    iconHeight: 14,
  },
  {
    id: 'survey-accessories',
    title: 'Survey Accessories',
    description:
      'Prisms with copper coating, heavy-duty aluminum tripods, fiberglass leveling rods, range poles, and prism tribrachs.',
    highlight: 'Factory pre-calibrated',
    icon: surveyAccessoriesIcon,
    iconWidth: 24.5,
    iconHeight: 24.5,
  },
];

export const BOQ_BENEFITS: BoqBenefitItem[] = [
  {
    id: 'single-invoicing',
    title: 'Single Point of Invoicing:',
    description:
      'Reduce accounting bottlenecks and simplified supplier tax clearances with URA compliance.',
  },
  {
    id: 'synchronized-logistics',
    title: 'Synchronized Site Logistics:',
    description:
      'We stage freight delivery to match your civil work programme phases (earthworks, pavement, finishing).',
  },
  {
    id: 'volume-pricing',
    title: 'Volume Tier Pricing:',
    description:
      'Unlock bulk discounts across varied categories when consolidated under one master agreement.',
  },
];

export const BOQ_CATEGORY_OPTIONS: string[] = [
  'Road Signs',
  'Bitumen',
  'Gabions',
  'Guardrails',
  'Water & Pipes',
  'Survey Equipment',
];

export const CONSTRUCTION_FAQ_ITEMS: ConstructionFaqItem[] = [
  {
    id: 'c-faq-1',
    question: 'What are the exact wire specifications and coatings for your gabion boxes?',
    answer:
      'Our gabion boxes are woven from heavy zinc-coated steel wire compliant with BS EN 10223-3 and ASTM A975. The tensile strength of the wire is 380–550 N/mm² with a minimum zinc coating weight of 245 g/m² to prevent rust in tropical wet zones. For acidic soil or brackish water installations, we supply fusion-bonded PVC-coated mesh with an additional 0.5mm protective polymer sheath.',
  },
  {
    id: 'c-faq-2',
    question: 'Are your road signs guaranteed to pass UNRA site inspection audits?',
    answer:
      'Yes. All regulatory, warning, and directional signage is fabricated with Class 1 or Class 2 high-intensity microprismatic reflective sheeting on compliant aluminum or galvanized substrates, paired with hot-dip galvanized posts matching UNRA and EAC highway standards.',
  },
  {
    id: 'c-faq-3',
    question: 'Can Aspirel handle multi-item civil BOQ consolidation in a single contract?',
    answer:
      'Yes. We consolidate road signage, bitumen, gabions, W-beam guardrails, HDPE/ductile iron pipes, and surveying instruments under a single pro-forma invoice and master supply agreement with URA EFRIS tax compliance.',
  },
  {
    id: 'c-faq-4',
    question: 'How do you handle upcountry haulage and site delivery across Uganda?',
    answer:
      'We coordinate staged site deliveries from our Kampala logistics desk directly to contractor staging yards across Central, Eastern, Northern, and Western Uganda to align with your construction programme.',
  },
];
