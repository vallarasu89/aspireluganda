export interface NavLinkItem {
  label: string;
  href: string;
}

export interface BusinessAreaItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
  href: string;
}

export interface ProductLineItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  highAvailability: boolean;
  href: string;
}

export interface AutodeskSuiteItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  footerLabel: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
  highlights: string[];
  href?: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  sublabel: string;
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface ClientItem {
  id: string;
  name: string;
  sector: string;
}

export interface PartnerItem {
  id: string;
  name: string;
}

export interface ProcessStepItem {
  step: number;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CaseStudyItem {
  id: string;
  sector: string;
  clientType: string;
  title: string;
  summary: string;
  outcomes: string[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
  href: string;
}
