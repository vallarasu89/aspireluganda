import type { NavLinkItem } from '../types/home';

export const CONTACT_INFO = {
  phone: '+256 414 580 857',
  phoneHref: 'tel:+256414580857',
  whatsappDisplay: 'WhatsApp: +256 782 726 275',
  whatsappHref: 'https://wa.me/256782726275',
  email: 'info@aspireluganda.com',
  emailHref: 'mailto:info@aspireluganda.com',
  address:
    'Plot 19, Kyambogo View Road, Ministers Village, Ntinda, P.O Box 127297, Kampala, Uganda',
  topBarTagline: 'EAST AFRICA B2B OPERATIONS',
} as const;

export const HEADER_NAV_LINKS: NavLinkItem[] = [
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_SOLUTIONS: string[] = [
  'Technology Solutions',
  'Autodesk Software & Licensing',
  'Industrial & Heavy Supplies',
  'Civil Construction Equipment',
  'Corporate Office & Event Assets',
  'Security & Surveillance Systems',
];

export const FOOTER_INDUSTRIES: string[] = [
  'Engineering & Construction',
  'Government & Public Sector',
  'Manufacturing & Assembly',
  'Corporate & NGO Missions',
  'Oil, Gas & Energy Operations',
  'Software Licensing & Support',
];

export const FOOTER_LEGAL_LINKS: NavLinkItem[] = [
  { label: 'Terms of Procurement', href: '/terms-of-use' },
  { label: 'Compliance & Ethics', href: '/legal' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];
