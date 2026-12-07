import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface ProductTileItem {
  id: string;
  name: string;
  description: string;
  tag?: string;
  icon: string;
  iconWidth?: number;
  iconHeight?: number;
}

export interface ProductTileCardProps {
  item: ProductTileItem;
  iconBoxSize?: 'sm' | 'md';
  showArrow?: boolean;
  paddingClass?: string;
  variant?: 'light' | 'dark';
  to?: string;
  href?: string;
  className?: string;
}

/**
 * Reusable product/feature tile card with top accent bar, spring hover lift,
 * light/dark surface variants, and synchronized footer arrow hover state.
 */
export function ProductTileCard({
  item,
  iconBoxSize = 'sm',
  showArrow = false,
  paddingClass = 'p-6',
  variant = 'light',
  to,
  href,
  className = '',
}: ProductTileCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const iconBoxClasses = iconBoxSize === 'md' ? 'size-12' : 'size-11';
  const isDark = variant === 'dark';

  const cardContent = (
    <>
      {/* Top Animated Accent Bar */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
          isDark
            ? 'bg-gradient-to-r from-[#e8c265] to-[#112587]'
            : 'bg-gradient-to-r from-[#112587] to-[#e8c265]'
        }`}
      />

      <div className="flex flex-col items-start gap-1.5">
        <div
          className={`flex shrink-0 items-center justify-center rounded-[12px] transition-colors duration-300 ${iconBoxClasses} ${
            isDark
              ? 'bg-[#e8c265]/15 group-hover:bg-[#e8c265]'
              : 'bg-[#112587]/8 group-hover:bg-[#112587]'
          }`}
        >
          <img
            src={item.icon}
            alt=""
            width={item.iconWidth}
            height={item.iconHeight}
            aria-hidden="true"
            className={`transition-all duration-300 ${
              isDark
                ? 'brightness-0 invert group-hover:invert-0'
                : 'group-hover:brightness-0 group-hover:invert'
            }`}
          />
        </div>

        <h3
          className={`pt-2 font-[var(--font-heading)] text-[18px] font-bold leading-[26px] transition-colors duration-200 ${
            isDark
              ? 'text-white group-hover:text-[#ffdf96]'
              : 'text-[#161b2a] group-hover:text-[#112587]'
          }`}
        >
          {item.name}
        </h3>

        <p
          className={`font-[var(--font-body)] text-[14px] font-normal leading-[22px] ${
            isDark ? 'text-[#cbd5e1]' : 'text-[#4b5563]'
          }`}
        >
          {item.description}
        </p>
      </div>

      {item.tag || showArrow ? (
        <div className="mt-4 flex items-center justify-between gap-3 pt-2">
          {item.tag ? (
            <span
              className={`font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] transition-colors duration-200 ${
                isDark
                  ? 'text-[#e8c265] group-hover:text-[#ffdf96]'
                  : 'text-[#112587] group-hover:text-[#0d1d6b]'
              }`}
            >
              {item.tag}
            </span>
          ) : (
            <span />
          )}

          {showArrow ? (
            <span
              aria-hidden="true"
              className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:translate-x-1 ${
                isDark
                  ? 'border-white/20 bg-white/10 text-[#e8c265] group-hover:border-[#e8c265] group-hover:bg-[#e8c265] group-hover:text-[#0f172a]'
                  : 'border-[#e5e7eb] bg-white text-[#112587] group-hover:border-[#112587] group-hover:bg-[#112587] group-hover:text-white group-hover:shadow-[0_6px_14px_-4px_rgba(17,37,135,0.4)]'
              }`}
            >
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </span>
          ) : null}
        </div>
      ) : null}
    </>
  );

  const articleClassName = `group relative flex h-full flex-col justify-between overflow-hidden rounded-[14px] border transition-colors duration-300 ${paddingClass} ${
    isDark
      ? 'border-white/15 bg-white/[0.06] backdrop-blur-md hover:border-[#e8c265]/50 hover:bg-white/[0.11]'
      : 'border-[#e5e7eb] bg-white shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]'
  } ${className}`.trim();

  if (to) {
    return (
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { y: -6 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        className="h-full"
      >
        <Link to={to} className={articleClassName}>
          {cardContent}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { y: -6 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        className="h-full"
      >
        <a href={href} className={articleClassName}>
          {cardContent}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.article
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className={articleClassName}
    >
      {cardContent}
    </motion.article>
  );
}
