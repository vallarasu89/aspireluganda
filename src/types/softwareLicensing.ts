export interface LicensingPillItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface LicensingCardItem {
  id: string;
  title: string;
  description: string;
  footerLabel: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface SupportTeamMember {
  id: string;
  name: string;
  role: string;
  focus: string;
  avatar: string;
}

export interface CustomDevPhase {
  id: string;
  step: string;
  phaseLabel: string;
  title: string;
  description: string;
  footerLabel: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface SoftwareLicensingFaqItem {
  id: string;
  question: string;
  answer: string;
}
