import { FileText, Globe2, Receipt, SearchCheck, Truck } from 'lucide-react';
import { TimelineStepsSection } from '../../components/common/TimelineStepsSection';
import { PROCUREMENT_PIPELINE_STEPS } from '../../constants/procurementData';

const PIPELINE_ICONS = [FileText, SearchCheck, Globe2, Receipt, Truck];

export function ProcurementPipelineSection() {
  return (
    <TimelineStepsSection
      id="how-it-works"
      headingId="how-it-works-heading"
      eyebrow="STANDARD OPERATING PROCEDURE"
      title="5-Step Procurement Pipeline"
      description="From complex line-item specifications to bonded warehouse delivery, we condense multi-supplier friction into a unified SLA."
      sectionClassName="scroll-mt-36 bg-[var(--color-surface-alt)] py-6 lg:py-8"
      cardClassName="bg-white"
      steps={PROCUREMENT_PIPELINE_STEPS.map((step, idx) => {
        const Icon = PIPELINE_ICONS[idx % PIPELINE_ICONS.length];
        return {
          key: step.stepNumber,
          step: step.stepNumber,
          title: step.title,
          description: step.description,
          badgeLabel: `Step ${step.stepNumber}`,
          icon: <Icon size={18} strokeWidth={1.9} aria-hidden="true" />,
        };
      })}
    />
  );
}
