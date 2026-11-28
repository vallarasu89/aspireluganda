export interface SoftwareProductTile {
  id: string;
  name: string;
  description: string;
  tag?: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export interface CollectionComparisonRow {
  id: string;
  scenario: string;
  audience: string;
  collectionName: string;
  badgeColorClass: string;
  tools: string;
}

export interface BrochureItem {
  id: string;
  title: string;
  description: string;
  badgeText: string;
  badgeBgClass: string;
  image: string;
  imageAlt: string;
}

export interface EnablementCardItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  ctaVariant: 'tint' | 'primary';
  highlightBox?: {
    title: string;
    subtitle: string;
  };
}

export interface AutodeskFaqItem {
  id: string;
  question: string;
  answer: string;
}
