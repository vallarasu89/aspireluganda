export interface ContactStepItem {
  step: number;
  title: string;
  description: string;
  metaLabel: string;
  iconKey: 'step1' | 'step2' | 'step3';
  metaIconKey: 'meta1' | 'meta2' | 'meta3';
}

export interface ContactLocationCard {
  id: string;
  title: string;
  description: string;
  meta?: string;
  iconKey: 'hq' | 'reception' | 'depot';
}

export interface ConciergeOfficer {
  id: string;
  department: string;
  name: string;
  role: string;
  email: string;
  extension: string;
  avatarKey: 'cyril' | 'oscar';
}
