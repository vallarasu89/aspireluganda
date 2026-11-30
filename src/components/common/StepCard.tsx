import type { ElementType, ReactNode } from 'react';
import { FadeInView } from './MotionPrimitives';

export interface StepCardProps {
  /** The step number or label displayed in the top-left amber badge (e.g. 1, 2, "01") */
  step?: string | number;
  /** Primary icon component rendered in the top-left container */
  icon?: ElementType;
  /** Primary title of the step or card */
  title?: string;
  /** Body description or custom content */
  description?: string | ReactNode;
  /** Text shown in the bottom metadata tag */
  tagText?: string;
  /** Lucide icon component rendered next to the bottom tag */
  tagIcon?: ElementType;
  /** Lucide icon component rendered in the top-right corner */
  cornerIcon?: ElementType;
  /** Animation stagger delay in seconds */
  delay?: number;
  /** Additional CSS classes for custom styling */
  className?: string;
  /** Optional custom children if used as a flexible container */
  children?: ReactNode;
}

/**
 * Reusable StepCard container component matching the institutional SOP / workflow card design.
 * Can be used with structured props (step, icon, title, description, tagText, icons) or with custom children.
 */
export function StepCard({
  step,
  icon: Icon,
  title,
  description,
  tagText,
  tagIcon: TagIcon,
  cornerIcon: CornerIcon,
  delay = 0,
  className = '',
  children,
}: StepCardProps) {
  return (
    <FadeInView
      delay={delay}
      className={`flex flex-col justify-between rounded-[12px] border border-[#e2e8f5] bg-white p-5 sm:p-6 lg:p-7 shadow-[0_4px_16px_rgba(17,37,135,0.04)] transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(17,37,135,0.08)] ${className}`}
    >
      <div>
        {/* Top Header: Step Badge or Top-Left Icon, plus Optional Top-Right Icon */}
        {(step !== undefined || Icon || CornerIcon) && (
          <div className="flex items-center justify-between">
            {step !== undefined ? (
              <div className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] bg-[#e8c265] font-[var(--font-heading)] text-[15px] sm:text-[16px] font-bold text-[#251a00] shadow-xs">
                {step}
              </div>
            ) : Icon ? (
              <div className="flex size-10 items-center justify-center rounded-[8px] bg-[#edf2fc] text-[#112587]">
                <Icon className="size-5 text-[#112587]" />
              </div>
            ) : (
              <div />
            )}

            {CornerIcon ? (
              <div className="flex size-7 items-center justify-center text-[#112587]">
                <CornerIcon className="size-4.5 sm:size-5 text-[#112587]" />
              </div>
            ) : null}
          </div>
        )}

        {/* Title */}
        {title && (
          <h3 className="mt-4 sm:mt-6 font-[var(--font-heading)] text-[18px] sm:text-[19px] lg:text-[20px] font-bold text-[#112587]">
            {title}
          </h3>
        )}

        {/* Description */}
        {description && (
          <div className="mt-2 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#555b6e] sm:mt-2.5 sm:text-[14px] sm:leading-[22px]">
            {description}
          </div>
        )}

        {/* Custom Children */}
        {children}
      </div>

      {/* Bottom Footer Tag */}
      {tagText && (
        <div className="mt-6 sm:mt-8 flex items-center gap-2 border-t border-[#f1f3f9] pt-2.5 font-[var(--font-body)] text-[12px] sm:text-[12.5px] font-bold text-[#112587]">
          {TagIcon ? <TagIcon className="size-3.5 sm:size-4 shrink-0 text-[#112587]" /> : null}
          <span className="truncate">{tagText}</span>
        </div>
      )}
    </FadeInView>
  );
}
