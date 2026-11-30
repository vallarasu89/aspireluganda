import eventChairsIcon from '../assets/icons/office/event-chairs.svg';
import eventTentsIcon from '../assets/icons/office/event-tents.svg';
import fitBoltIcon from '../assets/icons/office/fit-bolt.svg';
import fitCardioIcon from '../assets/icons/office/fit-cardio.svg';
import fitCheckIcon from '../assets/icons/office/fit-check.svg';
import fitStrengthIcon from '../assets/icons/office/fit-strength.svg';
import furnHomeIcon from '../assets/icons/office/furn-home.svg';
import furnOfficeIcon from '../assets/icons/office/furn-office.svg';
import kitCoffeeIcon from '../assets/icons/office/kit-coffee.svg';
import kitCookwareIcon from '../assets/icons/office/kit-cookware.svg';
import kitCutleryIcon from '../assets/icons/office/kit-cutlery.svg';
import pillCorporateIcon from '../assets/icons/office/pill-corporate.svg';
import pillEventsIcon from '../assets/icons/office/pill-events.svg';
import pillFitnessIcon from '../assets/icons/office/pill-fitness.svg';
import pillFurnitureIcon from '../assets/icons/office/pill-furniture.svg';
import pillKitchenIcon from '../assets/icons/office/pill-kitchen.svg';
import pillStationeryIcon from '../assets/icons/office/pill-stationery.svg';
import statDeskIcon from '../assets/icons/office/stat-desk.svg';
import statFilesIcon from '../assets/icons/office/stat-files.svg';
import statPaperIcon from '../assets/icons/office/stat-paper.svg';
import statTonerIcon from '../assets/icons/office/stat-toner.svg';

import fitnessCardioImg from '../assets/images/office/fitness-cardio.png';
import fitnessStrengthImg from '../assets/images/office/fitness-strength.png';
import homeFurnitureImg from '../assets/images/office/home-furniture.png';
import officeFurnitureImg from '../assets/images/office/office-furniture.png';

import type {
  CorporateOrderBenefit,
  EventHireCardItem,
  FitnessCardItem,
  FurnitureCardItem,
  KitchenFeatureItem,
  OfficeFaqItem,
  OfficePillNavItem,
  StationeryHighlightItem,
} from '../types/officeEvent';

export const OFFICE_PILL_NAV: OfficePillNavItem[] = [
  {
    id: 'stationery',
    label: 'Stationery',
    href: '#stationery',
    icon: pillStationeryIcon,
    iconWidth: 13.5,
    iconHeight: 12,
  },
  {
    id: 'furniture',
    label: 'Furniture',
    href: '#furniture',
    icon: pillFurnitureIcon,
    iconWidth: 16.5,
    iconHeight: 13.5,
  },
  {
    id: 'kitchen',
    label: 'Kitchen & Home',
    href: '#kitchen',
    icon: pillKitchenIcon,
    iconWidth: 13.5,
    iconHeight: 13.5,
  },
  {
    id: 'fitness',
    label: 'Fitness',
    href: '#fitness',
    icon: pillFitnessIcon,
    iconWidth: 14.85,
    iconHeight: 14.85,
  },
  {
    id: 'event-hire',
    label: 'Event Hire',
    href: '#event-hire',
    icon: pillEventsIcon,
    iconWidth: 16.5,
    iconHeight: 15,
  },
  {
    id: 'corporate-orders',
    label: 'Corporate Orders',
    href: '#corporate-orders',
    icon: pillCorporateIcon,
    iconWidth: 15,
    iconHeight: 15,
  },
];

export const STATIONERY_HIGHLIGHTS: StationeryHighlightItem[] = [
  {
    id: 'archival-files',
    title: 'Archival Files',
    subtitle: 'Heavy-duty box & ringbinders',
    icon: statFilesIcon,
    iconWidth: 16.67,
    iconHeight: 13.33,
  },
  {
    id: 'a4-reams',
    title: 'A4 Copy Reams',
    subtitle: '75gsm & 80gsm pallet volumes',
    icon: statPaperIcon,
    iconWidth: 13.33,
    iconHeight: 16.67,
  },
  {
    id: 'laser-toner',
    title: 'Laser Toner Cartridges',
    subtitle: 'OEM HP, Canon & Kyocera',
    icon: statTonerIcon,
    iconWidth: 16.67,
    iconHeight: 15,
  },
  {
    id: 'desk-accessories',
    title: 'Desk Accessories',
    subtitle: 'Staplers, pens & organizers',
    icon: statDeskIcon,
    iconWidth: 15.83,
    iconHeight: 15,
  },
];

export const FURNITURE_CARDS: FurnitureCardItem[] = [
  {
    id: 'office-furniture',
    title: 'Office Furniture',
    description:
      'Engineered for sustained posture and heavy commercial use. Turnkey delivery and assembly across Kampala, Entebbe, and regional corporate branches.',
    components: [
      'Desks & Workstations',
      'Ergonomic Task Chairs',
      'Meeting & Board Tables',
      'Storage, Credenzas & Safes',
    ],
    linkLabel: 'Request fit-out catalogue',
    image: officeFurnitureImg,
    imageAlt: 'Executive office furniture fit-out',
    icon: furnOfficeIcon,
    iconWidth: 23.33,
    iconHeight: 21,
  },
  {
    id: 'home-furniture',
    title: 'Home Furniture',
    description:
      'Curated home collections tailored for residential residences, diplomatic compounds, senior executive villas, and serviced apartment projects.',
    components: [
      'Living Room Suites',
      'Solid Wood Dining Tables',
      'Master Bedroom Sets',
      'Wardrobes & Accent Consoles',
    ],
    linkLabel: 'Request residential packages',
    image: homeFurnitureImg,
    imageAlt: 'Contemporary home furniture suite',
    icon: furnHomeIcon,
    iconWidth: 23.33,
    iconHeight: 16.33,
  },
];

export const KITCHEN_FEATURES: KitchenFeatureItem[] = [
  {
    id: 'cutlery-crockery',
    label: 'Cutlery, Crockery & Glassware Sets',
    icon: kitCutleryIcon,
    iconWidth: 13.75,
    iconHeight: 18.33,
  },
  {
    id: 'coffee-appliances',
    label: 'Office Coffee Brewers, Kettles & Microwaves',
    icon: kitCoffeeIcon,
    iconWidth: 14.67,
    iconHeight: 18.33,
  },
  {
    id: 'stainless-cookware',
    label: 'Heavy Gauge Commercial Stainless Cookware',
    icon: kitCookwareIcon,
    iconWidth: 19.53,
    iconHeight: 15.58,
  },
];

export const FITNESS_CARDS: FitnessCardItem[] = [
  {
    id: 'strength-weights',
    title: 'Strength & Weights',
    description:
      'Commercial-grade strength conditioning stations designed for durability in hotel leisure centers, institutional staff clubs, and private gyms.',
    equipmentRange: [
      'Rubber Hex Dumbbells (2.5kg to 50kg)',
      'Olympic Barbells, Bumper Plates & Collars',
      'Heavy Duty Half Racks & Power Cages',
      'Flat, Incline & Decline Adjustable Benches',
    ],
    linkLabel: 'Configure strength package',
    image: fitnessStrengthImg,
    imageAlt: 'Strength and weight training equipment',
    icon: fitStrengthIcon,
    iconWidth: 25.67,
    iconHeight: 21,
    bulletIcon: fitCheckIcon,
    bulletIconWidth: 13.2,
    bulletIconHeight: 13.2,
  },
  {
    id: 'cardio-abs',
    title: 'Cardio & Abs',
    description:
      'Reliable cardio units fitted with digital telemetry, interactive console programs, emergency auto-stops, and quiet electromagnetic mechanisms.',
    equipmentRange: [
      'Commercial Motorized Treadmills (AC 4.0HP)',
      'Upright & Recumbent Magnetic Exercise Bikes',
      'Commercial Ellipticals & Rowing Ergometers',
      'Core-training Ab Coasters & Hyperextensions',
    ],
    linkLabel: 'Configure cardio package',
    image: fitnessCardioImg,
    imageAlt: 'Cardiovascular and core training equipment',
    icon: fitCardioIcon,
    iconWidth: 18.67,
    iconHeight: 25.08,
    bulletIcon: fitBoltIcon,
    bulletIconWidth: 10.67,
    bulletIconHeight: 14.33,
  },
];

export const EVENT_HIRE_CARDS: EventHireCardItem[] = [
  {
    id: 'tents-marquees',
    title: 'Tents & Marquees',
    description:
      'Event tents in a range of sizes: 50 to 1,000+ guest marquees, high-peak tents. UV-resistant, weatherproof canopy systems with optional transparent side panels and internal staging frames.',
    availabilityRows: [
      { label: 'High-Peak Pavilion (50–150 Pax)', status: 'Available' },
      { label: 'Alpine / A-Frame (200–500 Pax)', status: 'Available' },
      { label: 'Dome & Clear-Span (1,000+ Pax)', status: 'Available' },
    ],
    ctaLabel: 'Check tent availability',
    icon: eventTentsIcon,
    iconWidth: 25.67,
    iconHeight: 23.33,
  },
  {
    id: 'tables-chairs',
    title: 'Tables & Chairs',
    description:
      'Banquet tables, round tables, conference chairs. Clean, sturdy seating and table systems supplied with optional high-thread linen covers and conference accessories.',
    availabilityRows: [
      { label: 'Round Banquet Tables (10-Seater)', status: 'Available' },
      { label: 'Trestle / Rectangular Seminar Tables', status: 'Available' },
      { label: 'Padded Chiavari & Conference Chairs', status: 'Available' },
    ],
    ctaLabel: 'Check seating availability',
    icon: eventChairsIcon,
    iconWidth: 16.33,
    iconHeight: 21,
  },
];

export const CORPORATE_ORDER_BENEFITS: CorporateOrderBenefit[] = [
  {
    id: 'single-invoice',
    title: 'Single-Invoice Accounting',
    description: 'Avoid managing dozens of disjointed suppliers.',
  },
  {
    id: 'ura-efris',
    title: 'URA Compliant EFRIS Receipts',
    description: 'Instant tax clearance invoices with TIN 1002634611.',
  },
  {
    id: 'scheduled-freight',
    title: 'Branch-to-Door Scheduled Freight',
    description: 'Dedicated fleet transport covering all Uganda districts.',
  },
];

export const CORPORATE_RFQ_CATEGORIES: string[] = [
  'Stationery Consumables',
  'Office Furniture',
  'Event Hire',
  'Kitchenware',
  'Gym Equipment',
  'IT & Software Bundles',
];

export const OFFICE_FAQ_ITEMS: OfficeFaqItem[] = [
  {
    id: 'o-faq-1',
    question: 'Do you hire out tents, tables and chairs?',
    answer:
      'Yes. We hire out high-peak pavilions, alpine marquees, clear-span tents (50 to 1,000+ guests), round banquet tables, trestle tables, and conference seating with delivery and setup across Kampala, Wakiso, Mukono, and upcountry venues.',
  },
  {
    id: 'o-faq-2',
    question: 'Can you furnish a complete office?',
    answer:
      'Yes. We handle turnkey office fit-outs including workstations, ergonomic chairs, boardroom tables, storage cabinets, kitchen appliances, and IT hardware under a single consolidated quotation and EFRIS invoice.',
  },
  {
    id: 'o-faq-3',
    question: 'Do you supply stationery regularly?',
    answer:
      'Yes. Corporate clients and institutions can set up scheduled monthly or quarterly replenishment contracts for A4 copy paper, archival files, OEM toners, and everyday desk consumables.',
  },
  {
    id: 'o-faq-4',
    question: 'Do you supply gym equipment for offices and hotels?',
    answer:
      'Yes. We supply commercial strength racks, dumbbells, benches, treadmills, exercise bikes, and rowing machines with layout advisory, installation, and warranty support.',
  },
];
