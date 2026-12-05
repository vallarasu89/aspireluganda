import type { ElementType } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { FadeInView } from './MotionPrimitives';

export type PortfolioBadgeVariant = 'navy' | 'blue' | 'amber' | 'emerald';

export interface PortfolioCardProps {
  /** Layout mode: 'standard' (single card, 1 col) or 'wide' (showcase card, 2 col) */
  variant?: 'standard' | 'wide';
  /** Image source path or imported asset */
  image: string;
  /** Image alt description */
  imageAlt?: string;
  /** Badge text displayed over top-left corner of the image (e.g. "CORE BIM SUITE") */
  badgeText?: string;
  /** Visual style variant for the badge */
  badgeVariant?: PortfolioBadgeVariant;
  /** Primary title of the product card */
  title: string;
  /** Body description */
  description: string;
  /** Bottom tag text (e.g. "Genuine Autodesk Partner" or "Bulk Supply Chains Ready") */
  tagText?: string;
  /** Optional icon next to the tag text */
  tagIcon?: ElementType;
  /** Spec bullet points for wide showcase variant */
  specs?: string[];
  /** Custom call-to-action label for wide variant (e.g. "View material specs") */
  ctaLabel?: string;
  /** Destination link (internal route or hash) */
  href?: string;
  /** Click handler */
  onClick?: () => void;
  /** Stagger animation delay in seconds */
  delay?: number;
  /** Additional CSS class names */
  className?: string;
}

const BADGE_STYLES: Record<PortfolioBadgeVariant, string> = {
  navy: 'bg-[#0c1e68] text-white border border-[#21358b]',
  blue: 'bg-[#2b4cc4] text-white border border-[#4062dc]',
  amber: 'bg-[#fde68a] text-[#713f12] border border-[#fcd34d]',
  emerald: 'bg-[#15803d] text-white border border-[#16a34a]',
};

/**
 * Reusable Product / Portfolio Card container component matching the Engineering & Construction portfolio design.
 * Features:
 * - standard variant: image with floating badge, structured text, bottom verification tag, circular arrow CTA.
 * - wide variant: side-by-side showcase card with specs checklist and text CTA link.
 */
export function ProductPortfolioCard({
  variant = 'standard',
  image,
  imageAlt,
  badgeText,
  badgeVariant = 'navy',
  title,
  description,
  tagText,
  tagIcon: TagIcon,
  specs,
  ctaLabel,
  href = '/contact#quotation-form-section',
  onClick,
  delay = 0,
  className = '',
}: PortfolioCardProps) {
  const isInternal = href.startsWith('/') && !href.startsWith('/#');

  // Wide 2-column showcase card layout
  if (variant === 'wide') {
    return (
      <FadeInView
        delay={delay}
        className={`group flex h-full flex-col overflow-hidden rounded-[14px] border border-[#e2e8f5] bg-white shadow-[0_4px_20px_rgba(17,37,135,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(17,37,135,0.1)] md:flex-row ${className}`}
      >
        {/* Left Image Showcase with Floating Badge */}
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#edf2fc] md:aspect-auto md:min-h-[280px] md:w-1/2">
          <img
            src={image}
            alt={imageAlt || title}
            width={600}
            height={400}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />

          {badgeText && (
            <div className="absolute left-3 top-3 z-10 sm:left-3.5 sm:top-3.5">
              <span
                className={`inline-block rounded-[4px] px-2.5 py-1 font-[var(--font-heading)] text-[10.5px] font-bold tracking-[0.5px] uppercase shadow-xs ${BADGE_STYLES[badgeVariant]}`}
              >
                {badgeText}
              </span>
            </div>
          )}
        </div>

        {/* Right Content Area */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 lg:p-7">
          <div>
            <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[25px] text-[#0f2482] transition-colors group-hover:text-[#112587] sm:text-[20px]">
              {title}
            </h3>

            <p className="mt-2.5 font-[var(--font-body)] text-[13.5px] leading-[22px] text-[#555b6e]">
              {description}
            </p>

            {/* 2x2 Specs Grid */}
            {specs && specs.length > 0 && (
              <div className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
                {specs.map((spec) => (
                  <div key={spec} className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 shrink-0 text-[#2b4cc4]" />
                    <span className="font-[var(--font-body)] text-[12.5px] font-medium text-[#1e293b]">
                      {spec}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Row / Card Footer */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#f1f3f9] pt-4">
            <span className="font-[var(--font-body)] text-[12.5px] font-bold text-[#0c1e68]">
              {tagText}
            </span>

            {isInternal ? (
              <Link
                to={href}
                onClick={onClick}
                className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[12.5px] font-semibold text-[#0c1e68] transition-colors hover:text-[#2b4cc4] group-hover:translate-x-0.5"
              >
                <span>{ctaLabel || 'View material specs'}</span>
                <ArrowRight className="size-3.5" />
              </Link>
            ) : (
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                onClick={onClick}
                className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[12.5px] font-semibold text-[#0c1e68] transition-colors hover:text-[#2b4cc4] group-hover:translate-x-0.5"
              >
                <span>{ctaLabel || 'View material specs'}</span>
                <ArrowRight className="size-3.5" />
              </a>
            )}
          </div>
        </div>
      </FadeInView>
    );
  }

  // Standard 1-column product card
  return (
    <FadeInView
      delay={delay}
      className={`group flex h-full flex-col justify-between overflow-hidden rounded-[14px] border border-[#e2e8f5] bg-white shadow-[0_4px_20px_rgba(17,37,135,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(17,37,135,0.1)] ${className}`}
    >
      <div>
        {/* Top Image Container with Floating Badge */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#edf2fc]">
          <img
            src={image}
            alt={imageAlt || title}
            width={400}
            height={250}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
          />

          {badgeText && (
            <div className="absolute left-3 top-3 z-10 sm:left-3.5 sm:top-3.5">
              <span
                className={`inline-block rounded-[4px] px-2.5 py-1 font-[var(--font-heading)] text-[10.5px] font-bold tracking-[0.5px] uppercase shadow-xs ${
                  BADGE_STYLES[badgeVariant]
                }`}
              >
                {badgeText}
              </span>
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-6">
          <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[25px] text-[#0f2482] transition-colors group-hover:text-[#112587] sm:text-[19px]">
            {title}
          </h3>

          <p className="mt-2.5 font-[var(--font-body)] text-[13.5px] leading-[22px] text-[#555b6e]">
            {description}
          </p>
        </div>
      </div>

      {/* Card Footer: Left Tag & Right Arrow Button */}
      <div className="flex items-center justify-between gap-2 border-t border-[#f1f3f9] px-4 py-3.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-1.5 font-[var(--font-body)] text-[12px] font-semibold text-[#112587]">
          {TagIcon ? <TagIcon className="size-3.5 shrink-0 text-[#112587]" /> : null}
          <span className="truncate">{tagText}</span>
        </div>

        {isInternal ? (
          <Link
            to={href}
            onClick={onClick}
            aria-label={`Learn more about ${title}`}
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#edf2fc] text-[#112587] transition-all duration-200 group-hover:bg-[#112587] group-hover:text-white group-hover:translate-x-0.5 cursor-pointer"
          >
            <ArrowRight className="size-4" />
          </Link>
        ) : (
          <a
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            onClick={onClick}
            aria-label={`Learn more about ${title}`}
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#edf2fc] text-[#112587] transition-all duration-200 group-hover:bg-[#112587] group-hover:text-white group-hover:translate-x-0.5 cursor-pointer"
          >
            <ArrowRight className="size-4" />
          </a>
        )}
      </div>
    </FadeInView>
  );
}
