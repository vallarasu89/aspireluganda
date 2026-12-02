export type PartnerFilterTab = 'all' | 'tier-1' | 'warranted';

export type PartnerCategoryId =
  | 'design-software'
  | 'electrical-lighting'
  | 'water-chemicals'
  | 'engineering-construction'
  | 'general-trading';

export interface PartnerBrand {
  id: string;
  monogram: string;
  name: string;
  country: string;
  description: string;
  badgeLabel: string;
  badgeTone: 'green' | 'neutral';
  ctaLabel: string;
  href: string;
  isFeatured?: boolean;
  isTier1?: boolean;
  isWarranted?: boolean;
}

export interface PartnerCategory {
  id: PartnerCategoryId;
  title: string;
  iconKey: 'design' | 'electrical' | 'water' | 'engineering' | 'logistics';
  partners: PartnerBrand[];
}

export interface SourcingCorridor {
  id: string;
  regionLabel: string;
  hubs: string;
  iconKey: 'eu' | 'us' | 'asia' | 'gulf';
}

export interface PartnershipValuePillar {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  iconKey: 'genuine' | 'docs' | 'supply';
}

export interface BecomePartnerBenefit {
  id: string;
  title: string;
  description: string;
  iconKey: 'reach' | 'institutions' | 'support' | 'legal';
}
