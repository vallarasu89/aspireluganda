export interface StoryStatItem {
  id: string;
  value: string;
  label: string;
  valueColorClass: string;
}

export interface SupplyPillarItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
  items: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface GuidingTenetItem {
  id: string;
  title: string;
  quote: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface StrategicObjectiveItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface SourcingCorridorItem {
  id: string;
  region: string;
  specialty: string;
}

export interface SourcingNodeCallout {
  id: string;
  line1: string;
  line2: string;
}

export interface SourcingStatItem {
  id: string;
  value: string;
  label: string;
}

export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
}

export interface TeamDepartmentItem {
  id: string;
  title: string;
  badgeIcon: string;
  badgeIconWidth: number;
  badgeIconHeight: number;
  isExecutive?: boolean;
  members: TeamMemberItem[];
}

export interface CompanyCredentialItem {
  id: string;
  label: string;
  value: string;
  valueColorClass: string;
  valueFontClass: string;
  subtext: string;
  subtextColorClass: string;
}

export interface CareerTrackItem {
  id: string;
  label: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface AboutFaqItem {
  id: string;
  question: string;
  answer: string;
}
