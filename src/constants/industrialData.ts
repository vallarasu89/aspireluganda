import cleanChemicalsIcon from '../assets/icons/industrial/clean-chemicals-icon.svg';
import cleanEquipmentIcon from '../assets/icons/industrial/clean-equipment-icon.svg';

import elecBatteriesIcon from '../assets/icons/industrial/elec-batteries-icon.svg';
import elecCablesIcon from '../assets/icons/industrial/elec-cables-icon.svg';
import elecCertifiedIcon from '../assets/icons/industrial/elec-certified.svg';
import elecLightingIcon from '../assets/icons/industrial/elec-lighting-icon.svg';
import elecSwitchgearIcon from '../assets/icons/industrial/elec-switchgear-icon.svg';
import elecUpsIcon from '../assets/icons/industrial/elec-ups-icon.svg';

import engBoltsIcon from '../assets/icons/industrial/eng-bolts-icon.svg';
import engCertifiedIcon from '../assets/icons/industrial/eng-certified.svg';
import engPipesIcon from '../assets/icons/industrial/eng-pipes-icon.svg';
import engPumpsIcon from '../assets/icons/industrial/eng-pumps-icon.svg';
import engSparesIcon from '../assets/icons/industrial/eng-spares-icon.svg';
import engToolsIcon from '../assets/icons/industrial/eng-tools-icon.svg';

import safetyCertifiedIcon from '../assets/icons/industrial/safety-certified.svg';
import safetyMatsIcon from '../assets/icons/industrial/safety-mats-icon.svg';
import safetyPpeIcon from '../assets/icons/industrial/safety-ppe-icon.svg';
import safetySignsIcon from '../assets/icons/industrial/safety-signs-icon.svg';
import safetySlingsIcon from '../assets/icons/industrial/safety-slings-icon.svg';
import safetySpillIcon from '../assets/icons/industrial/safety-spill-icon.svg';

import batteriesImg from '../assets/images/industrial/batteries.png';
import boltsFastenersImg from '../assets/images/industrial/bolts-fasteners.png';
import cleaningChemicalsImg from '../assets/images/industrial/cleaning-chemicals.png';
import cleaningEquipmentImg from '../assets/images/industrial/cleaning-equipment.png';
import draglineMatsImg from '../assets/images/industrial/dragline-mats.png';
import industrialLightingImg from '../assets/images/industrial/industrial-lighting.png';
import labGlasswareImg from '../assets/images/industrial/lab-glassware.png';
import labMicroscopesImg from '../assets/images/industrial/lab-microscopes.png';
import labPpeImg from '../assets/images/industrial/lab-ppe.png';
import labWaterMetersImg from '../assets/images/industrial/lab-water-meters.png';
import mechanicalToolsImg from '../assets/images/industrial/mechanical-tools.png';
import onlineUpsImg from '../assets/images/industrial/online-ups.png';
import pipesFittingsImg from '../assets/images/industrial/pipes-fittings.png';
import powerCablesImg from '../assets/images/industrial/power-cables.png';
import ppeGearImg from '../assets/images/industrial/ppe-gear.png';
import safetySignageImg from '../assets/images/industrial/safety-signage.png';
import slingsShacklesImg from '../assets/images/industrial/slings-shackles.png';
import sparePartsImg from '../assets/images/industrial/spare-parts.png';
import spillContainmentImg from '../assets/images/industrial/spill-containment.png';
import switchgearImg from '../assets/images/industrial/switchgear.png';
import waterPumpsImg from '../assets/images/industrial/water-pumps.png';

import type {
  CleaningSupplyCard,
  IndustrialBrandItem,
  IndustrialCatalogCategory,
  IndustrialFaqItem,
  IndustrialPillNavItem,
  LabEquipmentCard,
} from '../types/industrial';

export const INDUSTRIAL_PILL_NAV: IndustrialPillNavItem[] = [
  { id: 'safety-ppe', label: 'Safety & PPE', href: '#safety-ppe' },
  { id: 'engineering-parts', label: 'Engineering Parts', href: '#engineering-parts' },
  { id: 'electrical', label: 'Electrical', href: '#electrical' },
  { id: 'cleaning', label: 'Cleaning', href: '#cleaning' },
  { id: 'laboratory', label: 'Laboratory', href: '#laboratory' },
];

export const INDUSTRIAL_CATALOG_CATEGORIES: IndustrialCatalogCategory[] = [
  {
    id: 'safety-ppe',
    eyebrow: 'CATEGORY 01',
    title: 'Safety & Personal Protective Equipment (PPE)',
    description:
      'Certified occupational health & safety assets compliant with EN, ANSI, and ISO standards for civil engineering, mining, refining, and industrial manufacturing sites across Uganda.',
    complianceLabel: 'Batch Test Certification Included',
    complianceIcon: safetyCertifiedIcon,
    complianceIconWidth: 15,
    complianceIconHeight: 15,
    bgClass: 'bg-[var(--color-background)]',
    cards: [
      {
        id: 'ppe-equipment',
        badge: 'EN 397 / ANSI Z89.1',
        title: 'Personal Protective Equipment',
        description:
          'Certified vented helmets, Class 2 & 3 hi-vis vests, cut-resistant Kevlar gloves, steel-toe composite work boots, ballistic eye protection, and N95/FFP3 respiratory filtering masks.',
        footerNote: 'Bulk & Site Packs',
        linkLabel: 'Inquire Batch',
        image: ppeGearImg,
        imageAlt: 'Certified helmets, hi-vis vests, gloves, and industrial PPE',
        icon: safetyPpeIcon,
        iconWidth: 13.33,
        iconHeight: 16.67,
      },
      {
        id: 'slings-shackles',
        badge: 'EN 1492 / Grade 80',
        title: 'Certified Slings & Shackles',
        description:
          'Heavy-capacity duplex webbing slings, endless round polyester slings, Grade 80/100 chain slings, and forged alloy safety bow shackles with individual proof-load mill test certificates.',
        footerNote: '1T to 50T Working Load',
        linkLabel: 'Inquire Specs',
        image: slingsShacklesImg,
        imageAlt: 'Certified lifting slings, chain slings, and forged shackles',
        icon: safetySlingsIcon,
        iconWidth: 15.03,
        iconHeight: 15.42,
      },
      {
        id: 'dragline-mats',
        badge: 'High Load Capacity',
        title: 'Dragline Mats & Ground Protection',
        description:
          'Heavy-duty hardwood timber and engineered composite ground protection mats designed for crawler excavators, mobile cranes, pipeline crossings, and swamp terrain stabilization.',
        footerNote: 'Custom Dimensions',
        linkLabel: 'Inquire Supply',
        image: draglineMatsImg,
        imageAlt: 'Heavy-duty timber and composite dragline ground protection mats',
        icon: safetyMatsIcon,
        iconWidth: 15,
        iconHeight: 15.88,
      },
      {
        id: 'safety-signage',
        badge: 'ISO 7010 Weatherproof',
        title: 'Safety Signage & Notice Boards',
        description:
          'Standardized mandatory PPE signs, high-voltage prohibition warnings, flammable hazard notices, photoluminescent escape route boards, and custom bilingual site safety notice boards.',
        footerNote: 'Aluminium & Rigid PVC',
        linkLabel: 'Inquire Signs',
        image: safetySignageImg,
        imageAlt: 'ISO 7010 industrial safety signage and site notice boards',
        icon: safetySignsIcon,
        iconWidth: 18.33,
        iconHeight: 15.83,
      },
      {
        id: 'spill-containment',
        badge: 'EPA Compliant',
        title: 'Spill Containment & Environmental Kits',
        description:
          'Hydrocarbon and aggressive chemical spill response kits, hydrophobic oil-only absorbent pads, universal containment booms, secondary containment bunds, and drum spill pallets ensuring strict environmental and NEMA compliance on site.',
        footerNote: 'Immediate Emergency Stock Available',
        linkLabel: 'Inquire Containment',
        image: spillContainmentImg,
        imageAlt: 'Industrial spill containment kits, bunds, and drum pallets',
        icon: safetySpillIcon,
        iconWidth: 13.33,
        iconHeight: 15.83,
        wide: true,
        tags: ['30L to 1000L Response Kits', 'NEMA Compatible'],
      },
    ],
  },
  {
    id: 'engineering-parts',
    eyebrow: 'CATEGORY 02',
    title: 'Engineering Parts, Pumps, Pipes & Fittings',
    description:
      'Heavy-duty mechanical assemblies, industrial fluid transfer pumps, piping manifolds, and high-tensile structural hardware supporting manufacturing plants, municipal utilities, and civil engineering infrastructure.',
    complianceLabel: 'Original OEM Specifications',
    complianceIcon: engCertifiedIcon,
    complianceIconWidth: 16.5,
    complianceIconHeight: 15.75,
    bgClass: 'bg-[var(--color-surface-alt)]',
    cards: [
      {
        id: 'water-pumps',
        badge: 'Fluid Handling',
        title: 'Water Pumps & Flow Systems',
        description:
          'End-suction centrifugal pumps, deep-well submersible borehole pumps, multi-stage pressure boosters, and heavy slurry dewatering pumps for municipal and civil applications.',
        footerNote: '0.75kW to 75kW Units',
        linkLabel: 'Pump Specs',
        image: waterPumpsImg,
        imageAlt: 'Industrial centrifugal water pumps and flow systems',
        icon: engPumpsIcon,
        iconWidth: 18.33,
        iconHeight: 13.33,
      },
      {
        id: 'pipes-fittings',
        badge: 'PN10 - PN25 Rating',
        title: 'Pipes & Industrial Fittings',
        description:
          'High-pressure gate and check valves, ductile iron flanged connections, PN16 HDPE/PPR water distribution pipelines, and stainless hydraulic compression fittings.',
        footerNote: 'DN20 to DN800',
        linkLabel: 'Fittings Quote',
        image: pipesFittingsImg,
        imageAlt: 'Industrial flanged pipes, gate valves, and fittings',
        icon: engPipesIcon,
        iconWidth: 13.58,
        iconHeight: 16.29,
      },
      {
        id: 'engineering-spares',
        badge: 'Precision Tolerance',
        title: 'Engineering Spare Parts',
        description:
          'Precision ball and spherical roller bearings, single & cartridge mechanical seals, flexible shaft couplings, spiral wound gaskets, and industrial timing drive belts.',
        footerNote: 'SKF / Timken Matching',
        linkLabel: 'Spare Inquiry',
        image: sparePartsImg,
        imageAlt: 'Precision bearings, mechanical seals, and engineering spares',
        icon: engSparesIcon,
        iconWidth: 17.65,
        iconHeight: 16.67,
      },
      {
        id: 'bolts-fasteners',
        badge: 'Grade 8.8 / 10.9 / SS316',
        title: 'Screws, Bolts & Fasteners',
        description:
          'High-tensile structural hex bolts, shear studs, chemical anchors, threaded rods, DIN/ISO compliant standard nuts, and stainless steel hardware for structural steel erection.',
        footerNote: 'Bulk Crates & Pallets',
        linkLabel: 'Fastener List',
        image: boltsFastenersImg,
        imageAlt: 'High-tensile structural bolts, nuts, and industrial fasteners',
        icon: engBoltsIcon,
        iconWidth: 13.33,
        iconHeight: 15,
      },
      {
        id: 'mechanical-tools',
        badge: 'Industrial Heavy Duty',
        title: 'Mechanical Tools & Workshop Gear',
        description:
          'Complete fleet workshop maintenance tool chests, certified torque wrenches, industrial pneumatic air tools, heavy-duty cordless impact tools, pipe threaders, and precision mechanical pullers built for field-tested reliability.',
        footerNote: 'Individual or Mobile Kit Packages',
        linkLabel: 'Inquire Tools',
        image: mechanicalToolsImg,
        imageAlt: 'Industrial workshop tool chests and mechanical tools',
        icon: engToolsIcon,
        iconWidth: 15,
        iconHeight: 15,
        wide: true,
        tags: ['ISO Calibrated Tools', '1-Year Warranty'],
      },
    ],
  },
  {
    id: 'electrical',
    eyebrow: 'CATEGORY 03',
    title: 'Electrical Equipment & Power Backup',
    description:
      'Commercial power distribution switchgear, armored cabling, high-output solar inverter systems, and uninterrupted online UPS infrastructure protecting mission-critical operations.',
    complianceLabel: 'IEC / BS Standard Compliant',
    complianceIcon: elecCertifiedIcon,
    complianceIconWidth: 12,
    complianceIconHeight: 15,
    bgClass: 'bg-[var(--color-background)]',
    cards: [
      {
        id: 'switchgear',
        badge: 'IEC 61439-2',
        title: 'Electrical Switchgear & Distribution',
        description:
          'Factory main distribution boards (MDBs), automatic transfer switches (ATS), air circuit breakers (ACB), molded case circuit breakers (MCCB), and motor control centers (MCC).',
        footerNote: 'Custom Panel Building',
        linkLabel: 'Inquire Boards',
        image: switchgearImg,
        imageAlt: 'Commercial electrical distribution switchgear panel',
        icon: elecSwitchgearIcon,
        iconWidth: 18.33,
        iconHeight: 10,
      },
      {
        id: 'power-cables',
        badge: 'BS 5467 / IEC 60502',
        title: 'Power & Control Cables',
        description:
          'Copper & aluminum steel wire armored (SWA) cables, fire-resistant low-smoke zero-halogen (LSZH) lines, instrumentation cables, and heavy-duty galvanized ladder trays.',
        footerNote: 'Reels & Cut Lengths',
        linkLabel: 'Cable Sizing',
        image: powerCablesImg,
        imageAlt: 'Armored industrial power and control cable drums',
        icon: elecCablesIcon,
        iconWidth: 15,
        iconHeight: 15,
      },
      {
        id: 'industrial-batteries',
        badge: 'LiFePO4 & Gel Deep-Cycle',
        title: 'Industrial Batteries & Converters',
        description:
          'High-cycle lithium iron phosphate (LiFePO4) storage banks, sealed maintenance-free GEL deep-cycle batteries, industrial pure sine wave inverters, and hybrid solar charge controllers.',
        footerNote: '12V to 48V / 6000+ Cycles',
        linkLabel: 'Battery Storage',
        image: batteriesImg,
        imageAlt: 'Industrial LiFePO4 battery storage racks and power converters',
        icon: elecBatteriesIcon,
        iconWidth: 10.83,
        iconHeight: 16.67,
      },
      {
        id: 'online-ups',
        badge: 'Double Conversion',
        title: 'Power Backup & Online UPS',
        description:
          'Zero-transfer true online double-conversion UPS systems from 1kVA to 200kVA, scalable modular architectures with SNMP network management cards for data centers and hospitals.',
        footerNote: '1kVA - 200kVA Range',
        linkLabel: 'UPS Specs',
        image: onlineUpsImg,
        imageAlt: 'Enterprise online double-conversion UPS power backup cabinet',
        icon: elecUpsIcon,
        iconWidth: 10,
        iconHeight: 15,
      },
      {
        id: 'industrial-lighting',
        badge: 'IP66 / ATEX Certified',
        title: 'Industrial & Commercial Lighting',
        description:
          'Ultra-efficient UFO LED high bays, sports and perimeter high-lumen floodlights, explosion-proof ATEX-rated light fittings for fuel storage and dusty factory locations, and solar mast arrays.',
        footerNote: 'Commercial Photometric Design Available',
        linkLabel: 'Inquire Lighting',
        image: industrialLightingImg,
        imageAlt: 'High-efficiency LED high-bay industrial warehouse lighting',
        icon: elecLightingIcon,
        iconWidth: 15,
        iconHeight: 15,
        wide: true,
        tags: ['150 lm/W Efficiency', 'Al Reyami / Philips Sourced'],
      },
    ],
  },
];

export const CLEANING_CARDS: CleaningSupplyCard[] = [
  {
    id: 'cleaning-equipment',
    badge: 'Machinery & Fleet',
    title: 'Commercial Cleaning Equipment',
    description:
      'Ride-on and walk-behind automatic floor scrubber dryers, industrial high-pressure hot/cold water washers (up to 250 Bar), two-motor wet/dry vacuums, and commercial carpet extraction systems engineered for daily high-traffic demands.',
    bullets: [
      'Electric & Petrol Powered',
      'Full Spare Parts Support',
      'Up to 4500 m²/h Scrubbing',
      'On-Site Operator Training',
    ],
    footerNote: 'Institutional Demonstration Available',
    linkLabel: 'Inquire Equipment',
    image: cleaningEquipmentImg,
    imageAlt: 'Industrial walk-behind floor scrubber dryers in a warehouse',
    icon: cleanEquipmentIcon,
    iconWidth: 15,
    iconHeight: 18.33,
  },
  {
    id: 'cleaning-chemicals',
    badge: 'Certified SDS Included',
    title: 'Specialized Cleaning Chemicals',
    description:
      'Heavy hydrocarbon workshop degreasers, mechanical rust removers, hospital-grade broad-spectrum disinfectants, bio-enzymatic drain cleaners, and food-grade sanitation concentrates supplied in bulk drums and jerrycans.',
    bullets: [
      'OSHA SDS Documentation',
      'Biodegradable Formulations',
      '5L, 20L, 200L Packaging',
      'Industrial Batch Certificates',
    ],
    footerNote: 'Bulk Consignment Supply',
    linkLabel: 'Request Chemical Catalog',
    image: cleaningChemicalsImg,
    imageAlt: 'Palletized bulk industrial cleaning chemical drums and jerrycans',
    icon: cleanChemicalsIcon,
    iconWidth: 15.05,
    iconHeight: 15,
  },
];

export const LAB_CARDS: LabEquipmentCard[] = [
  {
    id: 'precision-microscopes',
    badge: 'Optics & Imaging',
    title: 'Precision Microscopes',
    description:
      'Trinocular biological research microscopes, metallurgical inspection scopes, clinical teaching optics with integrated high-resolution digital imaging systems.',
    footerNote: '40x - 1600x Mag',
    image: labMicroscopesImg,
    imageAlt: 'Laboratory trinocular optical microscope',
  },
  {
    id: 'water-quality-meters',
    badge: 'Analytical Meters',
    title: 'Water Quality & Analytical Meters',
    description:
      'Handheld and benchtop multi-parameter digital pH meters, electrical conductivity (EC) sensors, portable turbidity testers, and spectrophotometric water test units.',
    footerNote: 'NIST Traceable',
    image: labWaterMetersImg,
    imageAlt: 'Analytical water quality testing and laboratory meters',
  },
  {
    id: 'glassware-consumables',
    badge: 'Class A Glassware',
    title: 'Laboratory Glassware & Consumables',
    description:
      'Autoclavable 3.3 Borosilicate beakers, Erlenmeyer flasks, graduated volumetric cylinders, adjustable precision micropipettes, and hemocytometer counting chambers.',
    footerNote: 'DIN ISO 3819',
    image: labGlasswareImg,
    imageAlt: 'Borosilicate Class A laboratory glassware and flasks',
  },
  {
    id: 'lab-ppe',
    badge: 'Bio & Chemical Safety',
    title: 'Specialized Laboratory PPE',
    description:
      'Chemotherapy & solvent-rated powder-free nitrile gloves, indirect vent anti-splash chemical goggles, acid-resistant flame-retardant lab coats, and face shields.',
    footerNote: 'AQL 1.5 Quality',
    image: labPpeImg,
    imageAlt: 'Laboratory chemical-resistant nitrile gloves and safety PPE',
  },
];

export const INDUSTRIAL_BRANDS: IndustrialBrandItem[] = [
  { id: 'lenntech', name: 'Lenntech', category: 'Water & Fluid Tech' },
  { id: 'city-elec', name: 'City Elec', category: 'Switchgear Factory' },
  { id: 'al-reyami', name: 'Al Reyami', category: 'Industrial Lighting' },
  { id: 'puxin', name: 'Puxin', category: 'Biogas & Energy' },
  { id: 'schneider', name: 'Schneider', category: 'Distribution Partner' },
  { id: '3m-safety', name: '3M Safety', category: 'Certified PPE Sourcing' },
];

export const INDUSTRIAL_QUOTE_CATEGORIES: string[] = [
  'Safety Equipment & PPE',
  'Engineering Parts, Pumps & Pipes',
  'Electrical Equipment & Power Backup',
  'Cleaning Equipment & Chemicals',
  'Laboratory & Analytical Equipment',
];

export const INDUSTRIAL_FAQ_ITEMS: IndustrialFaqItem[] = [
  {
    id: 'i-faq-1',
    question: 'How does Aspirel fulfill large bulk orders for construction site PPE?',
    answer:
      'We maintain standing stock of core EN/ANSI-certified PPE in Kampala and consolidate high-volume container consignments directly from vetted manufacturers, supplying batch test certificates with every delivery.',
  },
  {
    id: 'i-faq-2',
    question: 'Do your lifting slings, shackles, and rigging gear come with proof load certificates?',
    answer:
      'Yes. All Grade 80/100 chain slings, duplex webbing slings, and forged alloy shackles are supplied with individual mill test and proof-load certificates traceable by serial number.',
  },
  {
    id: 'i-faq-3',
    question: 'Can Aspirel assist in matching obsolete or hard-to-find engineering spare parts?',
    answer:
      'Yes. Share OEM part numbers, dimensional drawings, or nameplate photos with our engineering desk—we cross-reference SKF, Timken, Grundfos, and industrial OEM equivalents for fast replacement.',
  },
  {
    id: 'i-faq-4',
    question: 'Are Chemical Safety Data Sheets (SDS) provided with all industrial cleaning solvents?',
    answer:
      'Yes. Every chemical consignment is accompanied by OSHA-compliant Safety Data Sheets (SDS), batch certificates, and safe-handling documentation.',
  },
];
