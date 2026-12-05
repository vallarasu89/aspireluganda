import { FadeInView } from './MotionPrimitives';

export interface ClientPartnerCardProps {
  /** Optional logo image source path */
  logo?: string;
  /** Primary partner or brand name */
  name: string;
  /** Subtitle / sector / descriptor text */
  subtitle?: string;
  /** Highlights the card with an elevated shadow & lift */
  featured?: boolean;
  /** Padding & typography density ('md' for 4-col grids, 'sm' for 6-col / slider grids) */
  size?: 'sm' | 'md';
  /** Disables FadeInView scroll animation wrapper (useful inside scroll sliders or pre-animated grids) */
  disableAnimation?: boolean;
  /** Motion delay in seconds */
  delay?: number;
  /** Additional CSS class names */
  className?: string;
}

const SIZE_CLASSES = {
  md: 'px-3 py-5 sm:px-4 sm:py-6',
  sm: 'min-h-[96px] px-3 py-3.5',
};

/**
 * Reusable Client / Brand Partner Card container matching the Engineering & Construction design.
 * Supports optional partner logo, title, descriptor subtitle, compact sizing, and elevated hover states.
 */
export function ClientPartnerCard({
  logo,
  name,
  subtitle,
  featured = false,
  size = 'md',
  disableAnimation = false,
  delay = 0,
  className = '',
}: ClientPartnerCardProps) {
  const cardClasses = `group flex flex-col items-center justify-center rounded-[12px] border bg-white text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#ccd7ed] hover:shadow-[0_10px_24px_rgba(17,37,135,0.08)] ${
    featured
      ? '-translate-y-1 border-[#ccd7ed] shadow-[0_10px_24px_rgba(17,37,135,0.08)]'
      : 'border-[#e2e8f5] shadow-[0_4px_16px_rgba(17,37,135,0.03)]'
  } ${SIZE_CLASSES[size]} ${className}`;

  const content = (
    <>
      {logo ? (
        <div className="mb-3.5 flex h-11 w-full items-center justify-center sm:h-12">
          <img
            src={logo}
            alt={`${name} logo`}
            width={180}
            height={48}
            loading="lazy"
            className="max-h-9 w-auto max-w-[160px] object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-10"
          />
        </div>
      ) : null}

      <h3
        className={`font-[var(--font-heading)] font-bold tracking-[0.3px] text-[#0f2482] ${
          size === 'sm' ? 'text-[15px] sm:text-[16px] leading-[22px]' : 'text-[14px] sm:text-[15px]'
        }`}
      >
        {name}
      </h3>

      {subtitle ? (
        <p
          className={`font-[var(--font-body)] text-[#555b6e] ${
            size === 'sm' ? 'mt-1 text-[11.5px] font-medium' : 'mt-0.5 text-[11px] sm:text-[11.5px]'
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </>
  );

  if (disableAnimation) {
    return <div className={cardClasses}>{content}</div>;
  }

  return (
    <FadeInView delay={delay} className={cardClasses}>
      {content}
    </FadeInView>
  );
}
