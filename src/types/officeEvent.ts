export interface OfficePillNavItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface StationeryHighlightItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface FurnitureCardItem {
  id: string;
  title: string;
  description: string;
  components: string[];
  linkLabel: string;
  image: string;
  imageAlt: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface KitchenFeatureItem {
  id: string;
  label: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface FitnessCardItem {
  id: string;
  title: string;
  description: string;
  equipmentRange: string[];
  linkLabel: string;
  image: string;
  imageAlt: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
  bulletIcon: string;
  bulletIconWidth: number;
  bulletIconHeight: number;
}

export interface EventHireCardItem {
  id: string;
  title: string;
  description: string;
  availabilityRows: { label: string; status: string }[];
  ctaLabel: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface CorporateOrderBenefit {
  id: string;
  title: string;
  description: string;
}

export interface OfficeFaqItem {
  id: string;
  question: string;
  answer: string;
}
