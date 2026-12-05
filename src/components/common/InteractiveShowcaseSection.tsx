import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { FadeInView } from './MotionPrimitives';

export interface InteractiveShowcaseItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  highlights?: readonly string[];
  highlightsLabel?: string;
  href?: string;
  to?: string;
  image: string;
  imageAlt?: string;
  ctaLabel?: string;
  previewCtaLabel?: string;
}

export interface InteractiveShowcaseCta {
  label: string;
  to?: string;
  href?: string;
}

export interface InteractiveShowcaseSectionProps {
  id?: string;
  headingId: string;
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  headerCta?: InteractiveShowcaseCta;
  items: readonly InteractiveShowcaseItem[];
  sectionClassName?: string;
  minPreviewHeightClassName?: string;
  headerAlign?: 'left' | 'center';
}

function ShowcaseActionLink({
  to,
  href,
  className,
  ariaLabel,
  onClick,
  children,
}: {
  to?: string;
  href?: string;
  className: string;
  ariaLabel?: string;
  onClick?: (e: React.MouseEvent) => void;
  children: ReactNode;
}) {
  if (to) {
    return (
      <Link to={to} className={className} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href ?? '#'} className={className} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </a>
  );
}

/**
 * Reusable interactive numbered showcase section featuring hover/click expandable rows
 * on the left paired with a synchronized live visual preview frame on the right.
 */
export function InteractiveShowcaseSection({
  id,
  headingId,
  eyebrow,
  title,
  description,
  headerCta,
  items,
  sectionClassName = 'border-b border-[#e5e7eb] bg-white py-20 lg:py-28',
  minPreviewHeightClassName = 'min-h-[360px] lg:min-h-[520px]',
  headerAlign = 'left',
}: InteractiveShowcaseSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const isCentered = headerAlign === 'center';

  const safeIndex = items.length > 0 ? activeIndex % items.length : 0;
  const activeItem = items[safeIndex];
  if (!activeItem) return null;

  return (
    <section id={id} aria-labelledby={headingId} className={sectionClassName}>
      <div
        className={`mx-auto flex max-w-[var(--container-width)] flex-col px-4 sm:px-8 ${
          isCentered ? 'gap-6 lg:gap-7' : 'gap-10 lg:gap-12'
        }`}
      >
        {/* Section Header */}
        <FadeInView
          className={
            isCentered
              ? 'flex flex-col items-center gap-3 border-b border-[#e5e7eb] pb-5 text-center'
              : 'flex flex-col items-start justify-between gap-6 border-b border-[#e5e7eb] pb-8 lg:flex-row lg:items-end'
          }
        >
          <div className={isCentered ? 'mx-auto max-w-[680px]' : 'max-w-[660px]'}>
            <div
              className={`flex items-center gap-2.5 ${isCentered ? 'justify-center' : ''}`}
            >
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                {eyebrow}
              </span>
              {isCentered ? (
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              ) : null}
            </div>
            <h2
              id={headingId}
              className="mt-2 font-[var(--font-heading)] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[#161b2a] sm:text-[34px] lg:text-[40px]"
            >
              {title}
            </h2>
            <p className="mt-2.5 font-[var(--font-body)] text-[14.5px] leading-[24px] text-[#4b5563] sm:text-[16px] sm:leading-[27px]">
              {description}
            </p>
          </div>

          {headerCta ? (
            <ShowcaseActionLink
              to={headerCta.to}
              href={headerCta.href}
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-[6px] bg-[#112587] px-5 py-2.5 font-[var(--font-heading)] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0d1d6b] sm:w-auto"
            >
              <span>{headerCta.label}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </ShowcaseActionLink>
          ) : null}
        </FadeInView>

        {/* Interactive Index + Full-Height Live Visual Preview */}
        <div
          className={`grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 ${
            isCentered ? 'items-center' : 'items-stretch'
          }`}
        >
          {/* Left Interactive Rows */}
          <div
            className={`flex flex-col divide-y divide-[#e5e7eb] border-b border-[#e5e7eb] lg:col-span-7 ${
              isCentered ? 'justify-center border-t' : 'justify-between'
            }`}
          >
            {items.map((item, index) => {
              const isActive = index === safeIndex;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={`group cursor-pointer py-4 transition-colors duration-200 sm:py-5 ${
                    isActive ? 'bg-[#f8f9fb]/70 px-3 sm:px-4' : 'px-1 hover:px-2 sm:hover:px-3'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 sm:gap-4">
                    <div className="flex items-center gap-3 sm:gap-6">
                      <span
                        className={`font-[var(--font-heading)] text-[14px] font-bold transition-colors duration-200 sm:text-[15px] ${
                          isActive ? 'text-[#112587]' : 'text-[#9ca3af] group-hover:text-[#112587]'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <div>
                        <span className="font-[var(--font-body)] text-[10.5px] font-bold uppercase tracking-[1px] text-[#112587]/75">
                          {item.tag}
                        </span>
                        <h3
                          className={`font-[var(--font-heading)] text-[17px] font-bold leading-[24px] transition-colors duration-200 sm:text-[22px] sm:leading-[26px] ${
                            isActive
                              ? 'text-[#112587]'
                              : 'text-[#161b2a] group-hover:text-[#112587]'
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <ShowcaseActionLink
                      to={item.to}
                      href={item.href}
                      onClick={(e) => e.stopPropagation()}
                      ariaLabel={`Explore ${item.title}`}
                      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:size-10 ${
                        isActive
                          ? 'rotate-45 border-[#112587] bg-[#112587] text-white'
                          : 'border-[#d1d5db] text-[#4b5563] group-hover:border-[#112587] group-hover:text-[#112587]'
                      }`}
                    >
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </ShowcaseActionLink>
                  </div>

                  {/* Expandable Description & Optional Tool Chips */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 pl-7 sm:pl-11">
                          <p className="font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                            {item.description}
                          </p>

                          {item.highlights && item.highlights.length > 0 ? (
                            <div className="mt-3">
                              {item.highlightsLabel ? (
                                <p className="mb-1.5 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.9px] text-[#112587]">
                                  {item.highlightsLabel}
                                </p>
                              ) : null}
                              <div className="flex flex-wrap gap-1.5">
                                {item.highlights.map((chip) => (
                                  <span
                                    key={chip}
                                    className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#e5e7eb] bg-white px-2.5 py-1 font-[var(--font-body)] text-[12px] font-medium text-[#161b2a]"
                                  >
                                    <CheckCircle2
                                      size={12}
                                      aria-hidden="true"
                                      className="shrink-0 text-[#1e8e5a]"
                                    />
                                    <span>{chip}</span>
                                  </span>
                                ))}
                              </div>
                            </div>
                          ) : null}

                          <ShowcaseActionLink
                            to={item.to}
                            href={item.href}
                            className="mt-3 inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[13px] font-semibold text-[#112587] hover:underline"
                          >
                            <span>{item.ctaLabel ?? `Explore ${item.title}`}</span>
                            <ArrowRight size={13} aria-hidden="true" />
                          </ShowcaseActionLink>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Live Visual Preview Frame */}
          <FadeInView className="flex lg:col-span-5">
            <div
              className={`relative w-full flex-1 overflow-hidden rounded-[16px] bg-[#091235] shadow-[0_24px_54px_-18px_rgba(15,23,42,0.28)] ${minPreviewHeightClassName}`}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeItem.id}
                  src={activeItem.image}
                  alt={activeItem.imageAlt ?? activeItem.title}
                  initial={prefersReducedMotion ? false : { opacity: 0.35, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0.35 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#091235]/90 via-[#091235]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                <span className="inline-flex rounded-full bg-[#e8c265] px-3 py-1 font-[var(--font-heading)] text-[10.5px] font-bold uppercase tracking-[0.8px] text-[#161b2a]">
                  0{safeIndex + 1} · {activeItem.tag}
                </span>
                <p className="mt-2.5 font-[var(--font-heading)] text-[18px] font-bold leading-[25px] sm:text-[20px] sm:leading-[27px]">
                  {activeItem.title}
                </p>
                <ShowcaseActionLink
                  to={activeItem.to}
                  href={activeItem.href}
                  className="mt-3 inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[13px] font-semibold text-[#e8c265] hover:underline"
                >
                  <span>{activeItem.previewCtaLabel ?? 'View details'}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </ShowcaseActionLink>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
