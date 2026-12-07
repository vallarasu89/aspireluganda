import type { ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb';

export interface HeroCarouselCta {
  label: string;
  to?: string;
  href?: string;
  icon?: string;
  showArrow?: boolean;
}

export interface HeroCarouselSlide {
  id: string;
  image: string;
  imageAlt?: string;
  badge?: string;
  headline: ReactNode;
  description: ReactNode;
  primaryCta?: HeroCarouselCta;
  secondaryCta?: HeroCarouselCta;
}

export interface HeroCarouselProps {
  id?: string;
  ariaLabel?: string;
  /** Optional breadcrumb trail rendered above the eyebrow badge */
  breadcrumbs?: BreadcrumbItem[];
  /** Pass full slide objects; when length > 1, carousel mode activates automatically. */
  slides?: readonly HeroCarouselSlide[];
  /** Pass a single image string or array of images; multiple images enable carousel mode automatically. */
  images?: string | readonly string[];
  badge?: string;
  headline?: ReactNode;
  description?: ReactNode;
  primaryCta?: HeroCarouselCta;
  secondaryCta?: HeroCarouselCta;
  trustText?: string;
  autoPlayMs?: number;
  /** Use full 100svh viewport height for overlay home header (true) or standard section height for inner hero (false). */
  fullHeight?: boolean;
  /** Add extra top clearance and top scrim for pages using Header with `overlayHero`. Defaults to true when fullHeight is true. */
  overlayHeader?: boolean;
  /** Horizontal alignment of the hero text content. */
  align?: 'left' | 'center';
  className?: string;
}

const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;

function HeroCtaLink({
  cta,
  variant,
}: {
  cta: HeroCarouselCta;
  variant: 'primary' | 'secondary';
}) {
  const baseClass =
    variant === 'primary'
      ? 'inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#e8c265] px-6 font-[var(--font-heading)] text-[15px] font-semibold text-[#161b2a] shadow-md transition-colors hover:bg-[#dfb54d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c265]'
      : 'inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/40 bg-[#0f172a]/45 px-6 font-[var(--font-heading)] text-[15px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

  const content = (
    <>
      {cta.icon && (
        <img
          src={cta.icon}
          alt=""
          width={14}
          height={14}
          aria-hidden="true"
          className="shrink-0"
        />
      )}
      <span>{cta.label}</span>
      {cta.showArrow && <ArrowRight size={16} aria-hidden="true" />}
    </>
  );

  if (cta.to) {
    return (
      <Link to={cta.to} className={baseClass}>
        {content}
      </Link>
    );
  }

  return (
    <a href={cta.href ?? '#'} className={baseClass}>
      {content}
    </a>
  );
}

/**
 * Reusable full-bleed hero banner that displays a static image when given 1 image/slide
 * and automatically switches to an auto-advancing sliding carousel when given multiple.
 */
export function HeroCarousel({
  id = 'top',
  ariaLabel = 'Hero',
  breadcrumbs,
  slides,
  images,
  badge,
  headline,
  description,
  primaryCta,
  secondaryCta,
  trustText = 'PPDA Registered · URA Tax Compliant · Kampala HQ',
  autoPlayMs = 6500,
  fullHeight = true,
  overlayHeader,
  align = 'center',
  className = '',
}: HeroCarouselProps) {
  const hasOverlayHeader = overlayHeader ?? fullHeight;
  const [activeSlide, setActiveSlide] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const resolvedSlides: readonly HeroCarouselSlide[] = (() => {
    if (slides && slides.length > 0) return slides;
    const imageList = typeof images === 'string' ? [images] : (images ?? []);
    return imageList.map((img, idx) => ({
      id: `hero-slide-${idx + 1}`,
      image: img,
      badge,
      headline: headline ?? '',
      description: description ?? '',
      primaryCta,
      secondaryCta,
    }));
  })();

  const isCarousel = resolvedSlides.length > 1;
  const safeIndex = resolvedSlides.length > 0 ? activeSlide % resolvedSlides.length : 0;
  const currentSlide = resolvedSlides[safeIndex];

  useEffect(() => {
    if (!isCarousel) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % resolvedSlides.length);
    }, autoPlayMs);
    return () => window.clearInterval(timer);
  }, [isCarousel, resolvedSlides.length, autoPlayMs]);

  if (!currentSlide) return null;

  const activePrimaryCta = currentSlide.primaryCta ?? primaryCta;
  const activeSecondaryCta = currentSlide.secondaryCta ?? secondaryCta;

  const slideBackground = (slide: HeroCarouselSlide) => (
    <>
      {/* Fixed Viewport-Height Slide Image */}
      <img
        src={slide.image}
        alt={slide.imageAlt ?? ''}
        width={1280}
        height={720}
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Readability Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0f172a]/85 via-[#0f172a]/45 to-transparent"
      />
      {hasOverlayHeader && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0f172a]/65 to-transparent"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0f172a]/75 to-transparent"
      />
    </>
  );

  const slideCopy = (slide: HeroCarouselSlide) => (
    <div
      className={`relative z-10 mx-auto w-full max-w-[var(--container-width)] px-4 sm:px-8 ${
        fullHeight
          ? 'pb-12 pt-32 sm:pb-16 sm:pt-24 lg:pb-20 lg:pt-28'
          : hasOverlayHeader
            ? 'pb-10 pt-36 sm:pb-12 sm:pt-32 lg:pb-16 lg:pt-36'
            : 'pb-10 pt-14 lg:pb-12 lg:pt-16'
      }`}
    >
      <div
        className={`flex max-w-[660px] flex-col ${
          align === 'center' ? 'mx-auto items-center text-center' : 'items-start'
        }`}
      >
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumb
            items={breadcrumbs}
            className="mb-3.5 sm:mb-4"
            separator={<span aria-hidden="true" className="text-white/55">›</span>}
            listClassName="flex flex-wrap items-center gap-1.5 font-[var(--font-body)] text-[12px] leading-[18px] sm:text-[13px] sm:leading-[20px]"
            linkClassName="text-white/75 transition-colors hover:text-white"
            currentClassName="font-medium text-[#e8c265]"
          />
        )}

        {slide.badge && (
          <div className="inline-flex max-w-full items-center gap-2 rounded-[4px] border border-white/20 bg-[#0f172a]/55 px-2.5 py-1 backdrop-blur-sm sm:gap-2.5 sm:px-3">
            <span aria-hidden="true" className="h-[2px] w-4 shrink-0 bg-[#e8c265] sm:w-5" />
            <span className="font-[var(--font-body)] text-[10.5px] font-bold uppercase leading-[15px] tracking-[1px] text-[#e8c265] sm:text-[11.5px] sm:tracking-[1.4px]">
              {slide.badge}
            </span>
          </div>
        )}

        <h1 className="mt-3 font-[var(--font-heading)] text-[26px] font-bold leading-[1.15] tracking-[-0.025em] text-white drop-shadow-sm sm:mt-3.5 sm:text-[40px] lg:text-[46px]">
          {slide.headline}
        </h1>

        <p className="mt-2.5 max-w-[560px] font-[var(--font-body)] text-[14.5px] leading-[22px] text-[#f1f5f9] drop-shadow-xs sm:mt-3 sm:text-[16.5px] sm:leading-[26px]">
          {slide.description}
        </p>

        {(activePrimaryCta || activeSecondaryCta) && (
          <div
            className={`mt-5 flex w-full flex-wrap items-center gap-3 sm:mt-6 sm:w-auto sm:gap-3.5 ${
              align === 'center' ? 'justify-center' : ''
            }`}
          >
            {activePrimaryCta && <HeroCtaLink cta={activePrimaryCta} variant="primary" />}
            {activeSecondaryCta && <HeroCtaLink cta={activeSecondaryCta} variant="secondary" />}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`relative flex w-full flex-col justify-end overflow-hidden bg-[#0f172a] text-white ${
        fullHeight
          ? 'min-h-[540px] sm:h-[100svh] sm:min-h-[480px]'
          : hasOverlayHeader
            ? 'min-h-[500px] sm:min-h-[560px] lg:min-h-[640px]'
            : 'min-h-[460px] sm:min-h-[480px] lg:min-h-[540px]'
      } ${className}`}
    >
      {isCarousel ? (
        <AnimatePresence initial={false}>
          <motion.div
            key={currentSlide.id}
            initial={prefersReducedMotion ? false : { x: '100%' }}
            animate={{ x: '0%' }}
            exit={prefersReducedMotion ? undefined : { x: '-100%' }}
            transition={{ duration: 0.95, ease: SLIDE_EASE }}
            className="absolute inset-0 flex flex-col justify-center will-change-transform"
          >
            {slideBackground(currentSlide)}
            {slideCopy(currentSlide)}
          </motion.div>
        </AnimatePresence>
      ) : (
        <>
          {slideBackground(currentSlide)}
          <div className="relative z-10 my-auto flex w-full flex-col justify-center">
            {slideCopy(currentSlide)}
          </div>
        </>
      )}

      {/* Bottom Verification Bar & Conditional Slide Indicators */}
      {(trustText || isCarousel) && (
        <div className="relative z-20 mx-auto w-full max-w-[var(--container-width)] px-4 pb-6 sm:px-8 lg:pb-8">
          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/20 pt-4 sm:flex-row sm:items-center">
            {trustText ? (
              <div className="flex items-center gap-2 text-[13px] font-medium text-[#e2e8f0]">
                <ShieldCheck size={16} aria-hidden="true" className="shrink-0 text-[#e8c265]" />
                <span>{trustText}</span>
              </div>
            ) : (
              <div />
            )}

            {isCarousel && (
              <div className="flex items-center gap-2" aria-label="Hero slide indicators">
                {resolvedSlides.map((slide, index) => {
                  const isActive = index === safeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlide(index)}
                      aria-label={`Show highlight ${index + 1}${slide.badge ? `: ${slide.badge}` : ''}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`h-2 cursor-pointer rounded-full transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                        isActive ? 'w-7 bg-[#e8c265]' : 'w-2 bg-white/45 hover:bg-white/75'
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
