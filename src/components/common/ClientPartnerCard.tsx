import { FadeInView } from './MotionPrimitives';

export interface ClientPartnerCardProps {
  /** Logo image source path */
  logo: string;
  /** Primary partner company name */
  name: string;
  /** Subtitle / descriptor text */
  subtitle: string;
  /** Motion delay in seconds */
  delay?: number;
  /** Additional CSS class names */
  className?: string;
}

/**
 * Reusable Client Partner Card container matching the Engineering & Construction design.
 * Features a clean white rounded card with centered logo, bold title, and descriptor subtitle.
 */
export function ClientPartnerCard({
  logo,
  name,
  subtitle,
  delay = 0,
  className = '',
}: ClientPartnerCardProps) {
  return (
    <FadeInView
      delay={delay}
      className={`group flex flex-col items-center justify-center rounded-[12px] border border-[#e2e8f5] bg-white px-3 py-5 sm:px-4 sm:py-6 shadow-[0_4px_16px_rgba(17,37,135,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#ccd7ed] hover:shadow-[0_10px_24px_rgba(17,37,135,0.08)] ${className}`}
    >
      {/* Client Logo */}
      <div className="flex h-11 w-full items-center justify-center sm:h-12">
        <img
          src={logo}
          alt={`${name} logo`}
          width={180}
          height={48}
          loading="lazy"
          className="max-h-9 w-auto max-w-[160px] object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-10"
        />
      </div>

      {/* Client Name */}
      <h3 className="mt-3.5 text-center font-[var(--font-heading)] text-[14px] font-bold tracking-[0.3px] text-[#0f2482] sm:text-[15px]">
        {name}
      </h3>

      {/* Subtitle / Department */}
      <p className="mt-0.5 text-center font-[var(--font-body)] text-[11px] text-[#555b6e] sm:text-[11.5px]">
        {subtitle}
      </p>
    </FadeInView>
  );
}
