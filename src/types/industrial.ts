export interface IndustrialPillNavItem {
  id: string;
  label: string;
  href: string;
}

export interface IndustrialCatalogCard {
  id: string;
  badge: string;
  title: string;
  description: string;
  footerNote: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
  wide?: boolean;
  tags?: string[];
}

export interface IndustrialCatalogCategory {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  complianceLabel: string;
  complianceIcon: string;
  complianceIconWidth: number;
  complianceIconHeight: number;
  bgClass: string;
  cards: IndustrialCatalogCard[];
}

export interface CleaningSupplyCard {
  id: string;
  badge: string;
  title: string;
  description: string;
  bullets: string[];
  footerNote: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface LabEquipmentCard {
  id: string;
  badge: string;
  title: string;
  description: string;
  footerNote: string;
  image: string;
  imageAlt: string;
}

export interface IndustrialBrandItem {
  id: string;
  name: string;
  category: string;
}

export interface IndustrialFaqItem {
  id: string;
  question: string;
  answer: string;
}
