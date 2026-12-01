import type { ElementType, ReactNode } from 'react';
import { FadeInView } from './MotionPrimitives';

export type ProcessBadgeVariant = 'amber' | 'navy' | 'blue' | 'soft';

export interface ProcessStepItemProps {
  /** Step number or short label rendered in the badge (e.g. 1, 2, "01") */
  step?: string | number;
  /** Optional icon alternative rendered inside the badge when step is omitted */
  icon?: ElementType;
  /** Visual color variant for the step badge */
  badgeVariant?: ProcessBadgeVariant;
  /** Content alignment */
  align?: 'center' | 'left';
  /** Heading title for the step */
  title: string;
  /** Body description or custom node */
  description: string | ReactNode;
  /** Stagger animation delay in seconds */
  delay?: number;
  /** Additional CSS class names */
  className?: string;
}

const BADGE_VARIANTS: Record<ProcessBadgeVariant, string> = {
  amber: 'bg-[#e8c265] text-[#161b2a] shadow-[0_6px_16px_rgba(232,194,101,0.32)]',
  navy: 'bg-[#112587] text-white shadow-[0_6px_16px_rgba(17,37,135,0.22)]',
  blue: 'bg-[#2b4cc4] text-white shadow-[0_6px_16px_rgba(43,76,196,0.22)]',
  soft: 'bg-[#edf2fc] text-[#112587]',
};

/**
 * Reusable minimal process step item for multi-phase workflow frameworks
 * (e.g., 3-step or 4-step delivery frameworks without enclosing card borders).
 */
export function ProcessStepItem({
  step,
  icon: Icon,
  badgeVariant = 'amber',
  align = 'center',
  title,
  description,
  delay = 0,
  className = '',
}: ProcessStepItemProps) {
  const isCentered = align === 'center';

  return (
    <FadeInView
      delay={delay}
      className={`group flex flex-col ${
        isCentered ? 'items-center text-center' : 'items-start text-left'
      } ${className}`}
    >
      {(step !== undefined || Icon) && (
        <div
          className={`flex size-9 sm:size-10 items-center justify-center rounded-[8px] font-[var(--font-heading)] text-[15px] font-bold transition-transform duration-300 group-hover:-translate-y-0.5 ${BADGE_VARIANTS[badgeVariant]}`}
        >
          {step !== undefined ? step : Icon ? <Icon className="size-5" strokeWidth={2} /> : null}
        </div>
      )}

      <h3 className="mt-4 sm:mt-5 font-[var(--font-heading)] text-[16px] sm:text-[17px] font-bold leading-[24px] text-[#161b2a]">
        {title}
      </h3>

      <div className="mt-2 font-[var(--font-body)] text-[13px] sm:text-[13.5px] leading-[21px] text-[#555b6e]">
        {description}
      </div>
    </FadeInView>
  );
}
