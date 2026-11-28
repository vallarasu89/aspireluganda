export interface ProcurementAudienceItem {
  id: string;
  title: string;
  description: string;
  linkLabel: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface ProcurementPipelineStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface ProcurementSourceItem {
  id: string;
  title: string;
  description: string;
  brands: string;
  href: string;
  image: string;
  imageAlt: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface ProcurementSourcingHub {
  id: string;
  region: string;
  description: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface ProcurementDocItem {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface ProcurementClientItem {
  id: string;
  name: string;
  subtitle: string;
}

export interface ProcurementFaqItem {
  id: string;
  question: string;
  answer: string;
}
