export interface ConstructionPillNavItem {
  id: string;
  label: string;
  href: string;
}

export interface RoadSignageSpecItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface BitumenGradeItem {
  id: string;
  codeText?: string;
  icon?: string;
  iconWidth?: number;
  iconHeight?: number;
  title: string;
  badge: string;
  badgeClasses: string;
  description: string;
}

export interface GabionProductItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  image: string;
  imageAlt: string;
  specs: string[];
  footerNote: string;
}

export interface GuardrailSpecRow {
  label: string;
  value: string;
}

export interface GuardrailFeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface WaterEquipmentItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface SurveyingItem {
  id: string;
  title: string;
  description: string;
  highlight: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface BoqBenefitItem {
  id: string;
  title: string;
  description: string;
}

export interface ConstructionFaqItem {
  id: string;
  question: string;
  answer: string;
}
