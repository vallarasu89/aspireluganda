import type { ReactNode } from 'react';
import { FadeInView } from './MotionPrimitives';

export interface GoldCtaBannerProps {
  /** Section HTML id */
  id?: string;
  /** Accessible aria-labelledby heading id */
  headingId: string;
  /** Small uppercase eyebrow above heading */
  eyebrow: string;
  /** Main banner heading */
  title: string;
  /** Supporting subtitle / paragraph */
  description: string;
  /** Right-hand CTA action buttons */
  actions: ReactNode;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Reusable full-width golden CTA banner matching the "Planning your next project?" design.
 * Renders a left editorial summary and right-aligned action buttons across a warm gold gradient.
 */
export function GoldCtaBanner({
  id,
  headingId,
  eyebrow,
  title,
  description,
  actions,
  className = '',
}: GoldCtaBannerProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`py-12 sm:py-16 lg:py-20 ${className}`}
      style={{
        background: 'linear-gradient(90deg, #e8c265 0%, #e8c265 65%, #f1ce79 100%)',
      }}
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center lg:gap-10">
          {/* Left Copy */}
          <div className="max-w-[580px]">
            <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.2px] text-[#251a00]/80 sm:text-[11.5px]">
              {eyebrow}
            </p>
            <h2
              id={headingId}
              className="mt-2 font-[var(--font-heading)] text-[26px] font-bold leading-tight tracking-[-0.4px] text-[#161b2a] xs:text-[28px] sm:text-[32px]"
            >
              {title}
            </h2>
            <p className="mt-2.5 font-[var(--font-body)] text-[13.5px] leading-[22px] text-[#251a00]/85 sm:text-[14.5px] sm:leading-[23px]">
              {description}
            </p>
          </div>

          {/* Right Action Buttons */}
          <div className="flex w-full flex-wrap items-center gap-3 sm:gap-3.5 lg:w-auto lg:justify-end">
            {actions}
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
