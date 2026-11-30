export interface SecurityNavItem {
  id: string;
  label: string;
}

export interface SurveillanceCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: string;
  ctaLabel: string;
  badgeText?: string;
}

export interface CommunicationsCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: string;
  highlights: string[];
  ctaLabel: string;
}

export interface SecuritySupportCallout {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface SecurityFaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}
