import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface OverlappingFeatureCardProps {
  image: string;
  imageAlt: string;
  badge?: string;
  badgeClassName?: string;
  eyebrow?: string;
  title: string;
  description: string;
  highlight?: string;
  highlightIcon?: ReactNode;
  ctaLabel?: string;
  ctaIcon?: ReactNode;
  to?: string;
  href?: string;
  className?: string;
  aspectClassName?: string;
}

/**
 * Responsive reusable showcase card with a top photographic frame and
 * overlapping elevated white card, synchronized hover lift, and arrow CTA.
 */
export function OverlappingFeatureCard({
  image,
  imageAlt,
  badge,
  badgeClassName = 'bg-white/95 text-[#112587] backdrop-blur-xs',
  eyebrow,
  title,
  description,
  highlight,
  highlightIcon,
  ctaLabel,
  ctaIcon,
  to,
  href,
  className = '',
  aspectClassName = 'aspect-[16/10]',
}: OverlappingFeatureCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const innerContent = (
    <>
      {/* Responsive Top Photo Frame */}
      <div
        className={`relative w-full overflow-hidden rounded-[12px] bg-[#0f172a] shadow-sm sm:rounded-[14px] ${aspectClassName}`}
      >
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
        {badge ? (
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 font-[var(--font-body)] text-[10.5px] font-bold tracking-[0.4px] shadow-xs sm:left-4 sm:top-4 sm:px-3 sm:text-[11px] ${badgeClassName}`}
          >
            {badge}
          </span>
        ) : null}
      </div>

      {/* Responsive Overlapping Floating Content Card */}
      <div className="relative z-10 mx-2.5 -mt-6 flex flex-1 flex-col justify-between rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.14)] transition-all duration-300 group-hover:border-[#112587]/40 group-hover:shadow-[0_22px_44px_-16px_rgba(17,37,135,0.2)] sm:mx-4 sm:-mt-10 sm:rounded-[14px] sm:p-6">
        <div>
          {eyebrow ? (
            <p className="font-[var(--font-body)] text-[10.5px] font-bold uppercase tracking-[1px] text-[#112587] sm:text-[11px]">
              {eyebrow}
            </p>
          ) : null}

          <h3 className="mt-1.5 font-[var(--font-heading)] text-[17px] font-bold leading-[24px] text-[#161b2a] transition-colors group-hover:text-[#112587] sm:text-[18.5px] sm:leading-[26px]">
            {title}
          </h3>

          <p className="mt-2 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#4b5563] sm:line-clamp-3 sm:text-[14px] sm:leading-[22px]">
            {description}
          </p>

          {highlight ? (
            <div className="mt-3.5 flex items-start gap-2 rounded-[8px] bg-[#f4f6fb] px-3 py-2 sm:mt-4 sm:items-center">
              <span className="mt-0.5 shrink-0 sm:mt-0">
                {highlightIcon ?? (
                  <CheckCircle2
                    size={14}
                    aria-hidden="true"
                    className="shrink-0 text-[#1e8e5a]"
                  />
                )}
              </span>
              <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[18px] text-[#161b2a] sm:text-[12.5px]">
                {highlight}
              </span>
            </div>
          ) : null}
        </div>

        {ctaLabel ? (
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#f1f5f9] pt-3.5 sm:mt-5 sm:pt-4">
            <span className="font-[var(--font-heading)] text-[12.5px] font-semibold text-[#112587] sm:text-[13px]">
              {ctaLabel}
            </span>
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-[#112587]/30 text-[#112587] transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-[#112587] group-hover:bg-[#112587] group-hover:text-white sm:size-9">
              {ctaIcon ?? <ArrowRight size={14} aria-hidden="true" />}
            </span>
          </div>
        ) : null}
      </div>
    </>
  );

  const wrapperClassName =
    `group flex w-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#112587] ${className}`.trim();

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="flex w-full"
    >
      {to ? (
        <Link to={to} className={wrapperClassName}>
          {innerContent}
        </Link>
      ) : href ? (
        <a href={href} className={wrapperClassName}>
          {innerContent}
        </a>
      ) : (
        <article className={wrapperClassName}>{innerContent}</article>
      )}
    </motion.div>
  );
}
