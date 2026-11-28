export interface TechPillNavItem {
  id: string;
  label: string;
  href: string;
}

export interface DesignSoftwareItem {
  id: string;
  title: string;
  categoryLabel: string;
  badgeText: string;
  badgeClasses: string;
  iconBgClasses: string;
  icon: string;
  brandMark: string;
  brandMarkWidth: number;
  brandMarkHeight: number;
  description: string;
  features: string[];
  licenseType: string;
  ctaLabel: string;
}

export interface BusinessSoftwareItem {
  id: string;
  title: string;
  icon: string;
  iconWrapperClasses: string;
  description: string;
  features: string[];
  ctaLabel: string;
}

export interface CustomSystemFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface DashboardModuleRow {
  module: string;
  status: string;
  lastSync: string;
  action: string;
}

export interface HardwareItem {
  id: string;
  brands: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  footerNote: string;
}

export interface SurveyingDroneItem {
  id: string;
  badge: string;
  badgeBgClass: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
  ctaLabel: string;
}

export interface SupportPillar {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface TechIndustryItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface TechFaqItem {
  id: string;
  question: string;
  answer: string;
}
