import cardCctvImg from '../assets/images/security/card-cctv.png';
import cardAccessImg from '../assets/images/security/card-access-control.png';
import cardBodyScannerImg from '../assets/images/security/card-body-scanners.png';
import cardPerimeterImg from '../assets/images/security/card-perimeter.png';
import cardRadiosImg from '../assets/images/security/card-radios.png';
import cardSatphonesImg from '../assets/images/security/card-satphones.png';

import secCctvIcon from '../assets/icons/security/sec-cctv.svg';
import secAccessIcon from '../assets/icons/security/sec-access.svg';
import secScannerIcon from '../assets/icons/security/sec-scanner.svg';
import secPerimeterIcon from '../assets/icons/security/sec-perimeter.svg';
import commRadioIcon from '../assets/icons/security/comm-radio.svg';
import commSatphoneIcon from '../assets/icons/security/comm-satphone.svg';
import supAssessmentIcon from '../assets/icons/security/sup-assessment.svg';
import supConfigIcon from '../assets/icons/security/sup-config.svg';
import supWarrantyIcon from '../assets/icons/security/sup-warranty.svg';

import type {
  CommunicationsCard,
  SecurityFaqItem,
  SecurityNavItem,
  SecuritySupportCallout,
  SurveillanceCard,
} from '../types/security';

export const SECURITY_NAV_ITEMS: SecurityNavItem[] = [
  { id: 'cctv-surveillance', label: 'CCTV & Surveillance' },
  { id: 'access-control', label: 'Access Control' },
  { id: 'body-scanners', label: 'Body Scanners' },
  { id: 'radio-comms', label: 'Radio Comms' },
  { id: 'satellite-phones', label: 'Satellite Phones' },
  { id: 'security-support', label: 'Support' },
];

export const SURVEILLANCE_CARDS: SurveillanceCard[] = [
  {
    id: 'cctv-surveillance',
    title: 'CCTV & surveillance cameras',
    description:
      'Indoor and outdoor IP/HD cameras, NVR/DVR recording systems, and perimeter monitoring units.',
    image: cardCctvImg,
    imageAlt: 'Commercial IP dome and bullet CCTV surveillance cameras',
    icon: secCctvIcon,
    ctaLabel: 'Request Quote',
  },
  {
    id: 'access-control',
    title: 'Access control systems',
    description:
      'Biometric terminals, RFID card readers, door controllers, turnstiles, and visitor management hardware.',
    image: cardAccessImg,
    imageAlt: 'Biometric and RFID access control terminal on glass entrance',
    icon: secAccessIcon,
    ctaLabel: 'Request Quote',
  },
  {
    id: 'body-scanners',
    title: 'Body scanners',
    description:
      'Walk-through metal-detection gates and handheld wands for controlled-entry venues, banks, and offices.',
    image: cardBodyScannerImg,
    imageAlt: 'Walk-through security metal detection body scanner gate',
    icon: secScannerIcon,
    ctaLabel: 'Request Quote',
  },
  {
    id: 'other-security',
    title: 'Other security equipment',
    description:
      'Alarms, intercoms, perimeter intrusion sensors, and integrated site-level surveillance accessories.',
    image: cardPerimeterImg,
    imageAlt: 'Perimeter security intrusion sensor and alarm unit',
    icon: secPerimeterIcon,
    ctaLabel: 'Request Quote',
  },
];

export const COMMUNICATIONS_CARDS: CommunicationsCard[] = [
  {
    id: 'radio-comms',
    title: 'Two-way radios',
    description:
      'VHF/UHF handheld transceivers and base-station units for site security teams, construction crews, and operations coordinators.',
    image: cardRadiosImg,
    imageAlt: 'Rugged VHF/UHF two-way handheld security radios',
    icon: commRadioIcon,
    highlights: [
      'UHF / VHF Commercial Bands',
      'IP67 Rugged Weatherproof Chassis',
      'Encrypted Team Channels',
    ],
    ctaLabel: 'Request Quote',
  },
  {
    id: 'satellite-phones',
    title: 'Satellite phones',
    description:
      'Global-coverage satellite handsets and airtime plans for remote sites, NGO field missions, and off-grid exploration.',
    image: cardSatphonesImg,
    imageAlt: 'Global satellite phone handset for remote field operations',
    icon: commSatphoneIcon,
    highlights: [
      'Global Off-Grid Voice & SOS',
      'Prepaid & Postpaid Airtime Plans',
      'Emergency Field Kit Configurations',
    ],
    ctaLabel: 'Request Quote',
  },
];

export const SECURITY_SUPPORT_CALLOUTS: SecuritySupportCallout[] = [
  {
    id: 'site-assessment',
    title: 'Site security assessments',
    description: 'Walkthrough surveys and blind-spot mapping before you buy.',
    icon: supAssessmentIcon,
  },
  {
    id: 'equipment-config',
    title: 'Equipment configuration',
    description: 'Pre-programming radios, NVR storage sizing, and firmware hardening.',
    icon: supConfigIcon,
  },
  {
    id: 'warranty-spares',
    title: 'Warranty and local spare parts',
    description: 'Direct warranty handling and replacement batteries, antennas, and cables.',
    icon: supWarrantyIcon,
  },
];

export const EQUIPMENT_REQUIREMENT_OPTIONS: string[] = [
  'CCTV & Surveillance Systems (IP / HD / NVR)',
  'Biometric & RFID Access Control Systems',
  'Walk-Through & Handheld Body Scanners',
  'Perimeter Alarms, Intercoms & Sensors',
  'Two-Way VHF/UHF Radios & Base Stations',
  'Satellite Phones & Airtime Packages',
  'Full Site Security & Comms BOQ Package',
];

export const PROCUREMENT_TIMELINE_OPTIONS: string[] = [
  'Immediate Dispatch (1–5 Days)',
  'Short-Term Project (2–4 Weeks)',
  'Scheduled Tender / RFP Cycle',
  'Budgetary Estimate Only',
];

export const SECURITY_FAQS: SecurityFaqItem[] = [
  {
    id: 'faq-cctv',
    number: '01',
    question: 'Do you install CCTV and access control?',
    answer:
      'Yes. We supply commercial CCTV cameras, NVRs, biometric readers, and turnstiles, and we also coordinate site surveys, cabling architecture, mounting, and commissioning across Uganda.',
  },
  {
    id: 'faq-scanners',
    number: '02',
    question: 'Do you supply walk-through body scanners?',
    answer:
      'Yes. We supply multi-zone walk-through metal-detection gates and handheld security wands suited for banks, government facilities, corporate lobbies, and event venues, complete with operator orientation.',
  },
  {
    id: 'faq-satphones',
    number: '03',
    question: 'Can satellite phones work at remote project sites?',
    answer:
      'Yes. Our Iridium, Inmarsat, and Thuraya handsets provide reliable off-grid voice, SMS, and SOS connectivity anywhere in Uganda and East Africa, with flexible prepaid or postpaid airtime plans.',
  },
  {
    id: 'faq-radios',
    number: '04',
    question: 'Do you supply two-way radios for security teams?',
    answer:
      'Yes. We supply licensed-band and commercial VHF/UHF handheld transceivers, repeaters, and base stations, pre-programmed with your team channels, privacy codes, and spare battery packs.',
  },
];
