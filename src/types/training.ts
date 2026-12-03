export interface TrainingCourseItem {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
  format: string;
  level?: string;
  duration?: string;
}

export interface TrainingBenefitItem {
  id: string;
  title: string;
  description: string;
}

export interface TrainingProcessStep {
  step: string;
  title: string;
  description: string;
}
