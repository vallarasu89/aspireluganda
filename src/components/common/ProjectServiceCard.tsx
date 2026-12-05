import type { ElementType } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { FadeInView } from './MotionPrimitives';

export type ServiceAccentColor = 'navy' | 'amber' | 'blue' | 'emerald';

export interface ProjectServiceCardProps {
  /** Accent color variant for the vertical side bar */
  accentColor?: ServiceAccentColor;
  /** Primary icon for the top badge container */
  icon: ElementType;
  /** Custom background class for the icon box (defaults to soft blue) */
  iconBgColor?: string;
  /** Custom text color class for the icon */
  iconColor?: string;
  /** Heading title */
  title: string;
  /** Body description */
  description: string;
  /** List of bullet points with green checkmarks */
  checklist?: string[];
  /** Bottom call to action label (e.g. "Speak with a CAD Specialist") */
  ctaLabel: string;
  /** Destination route or hash link */
  ctaHref?: string;
  /** Click handler */
  onClick?: () => void;
  /** Stagger animation delay in seconds */
  delay?: number;
  /** Additional CSS class names */
  className?: string;
}

const ACCENT_BAR_STYLES: Record<ServiceAccentColor, string> = {
  navy: 'bg-[#112587]',
  amber: 'bg-[#e8c265]',
  blue: 'bg-[#2b4cc4]',
  emerald: 'bg-[#1e8e5a]',
};

/**
 * Reusable Service Feature Card container with a signature colored vertical accent bar,
 * top icon container, structured body description, green verified checklist, and animated CTA link.
 */
export function ProjectServiceCard({
  accentColor = 'navy',
  icon: Icon,
  iconBgColor = 'bg-[#edf2fc]',
  iconColor = 'text-[#112587]',
  title,
  description,
  checklist,
  ctaLabel,
  ctaHref = '/contact#quotation-form-section',
  onClick,
  delay = 0,
  className = '',
}: ProjectServiceCardProps) {
  const isInternal = ctaHref.startsWith('/') && !ctaHref.startsWith('/#');

  return (
    <FadeInView
      delay={delay}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[14px] border border-[#e2e8f5] bg-white p-5 pl-6 shadow-[0_4px_24px_rgba(17,37,135,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(17,37,135,0.1)] sm:p-7 sm:pl-8 lg:p-9 lg:pl-10 ${className}`}
    >
      {/* 5px Colored Vertical Accent Bar along the Left Edge */}
      <div
        className={`absolute left-0 top-0 bottom-0 w-[5px] ${ACCENT_BAR_STYLES[accentColor]}`}
        aria-hidden="true"
      />

      <div>
        {/* Top Icon Container */}
        <div
          className={`flex size-12 items-center justify-center rounded-[10px] ${iconBgColor} transition-transform duration-300 group-hover:scale-105`}
        >
          <Icon className={`size-6 ${iconColor}`} strokeWidth={2} />
        </div>

        {/* Title */}
        <h3 className="mt-6 font-[var(--font-heading)] text-[19px] font-bold leading-[27px] text-[#0f2482] transition-colors group-hover:text-[#112587] sm:text-[21px]">
          {title}
        </h3>

        {/* Body Description */}
        <p className="mt-3 font-[var(--font-body)] text-[13.5px] leading-[23px] text-[#555b6e] sm:text-[14px]">
          {description}
        </p>

        {/* Checklist with Green Checkmarks */}
        {checklist && checklist.length > 0 && (
          <ul className="mt-5 space-y-2.5">
            {checklist.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 font-[var(--font-body)] text-[13px] font-medium leading-[20px] text-[#1e293b] sm:text-[13.5px]"
              >
                <Check
                  className="mt-0.5 size-4 shrink-0 text-[#1e8e5a]"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Card Footer: CTA Link with Arrow */}
      <div className="mt-8 pt-2">
        {isInternal ? (
          <Link
            to={ctaHref}
            onClick={onClick}
            className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[13.5px] font-semibold text-[#112587] transition-all hover:text-[#2b4cc4] group-hover:translate-x-0.5 sm:text-[14px]"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="size-4" />
          </Link>
        ) : (
          <a
            href={ctaHref}
            target={ctaHref.startsWith('http') ? '_blank' : undefined}
            rel={ctaHref.startsWith('http') ? 'noopener noreferrer' : undefined}
            onClick={onClick}
            className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[13.5px] font-semibold text-[#112587] transition-all hover:text-[#2b4cc4] group-hover:translate-x-0.5 sm:text-[14px]"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="size-4" />
          </a>
        )}
      </div>
    </FadeInView>
  );
}
