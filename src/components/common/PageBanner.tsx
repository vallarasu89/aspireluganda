import type { ReactNode } from 'react';
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb';
import { FadeInView } from './MotionPrimitives';

export type BannerBreadcrumbItem = BreadcrumbItem;

export interface PageBannerBadge {
  label: string;
  icon?: string;
  iconWidth?: number;
  iconHeight?: number;
  className?: string;
  labelClassName?: string;
}

export interface PageBannerProps {
  id?: string;
  ariaLabel?: string;
  headingId?: string;
  breadcrumbs: BannerBreadcrumbItem[];
  breadcrumbSeparator?: ReactNode;
  breadcrumbClassName?: string;
  breadcrumbListClassName?: string;
  breadcrumbCurrentClassName?: string;
  badge?: PageBannerBadge;
  title: ReactNode;
  titleClassName?: string;
  description: ReactNode;
  descriptionClassName?: string;
  actions?: ReactNode;
  footerContent?: ReactNode;
  rightContent?: ReactNode;
  backgroundImage?: string;
  backgroundImageClassName?: string;
  backgroundImageWrapperClassName?: string;
  backgroundOverlayStyle?: React.CSSProperties;
  backgroundOverlayClassName?: string;
  sectionClassName?: string;
  containerClassName?: string;
  contentClassName?: string;
  animateContent?: boolean;
}

export function PageBanner({
  id = 'hero',
  ariaLabel,
  headingId,
  breadcrumbs,
  breadcrumbSeparator = <span aria-hidden="true" className="text-[#a2aefd]">›</span>,
  breadcrumbClassName = 'mb-6',
  breadcrumbListClassName = 'flex flex-wrap items-center gap-1.5 font-[var(--font-body)] text-[14px] leading-[22px]',
  breadcrumbCurrentClassName = 'font-medium text-[var(--color-accent-light)]',
  badge,
  title,
  titleClassName = 'font-[var(--font-heading)] text-[34px] font-bold leading-[42px] tracking-[-1.2px] text-[var(--color-white)] sm:text-[42px] sm:leading-[50px] lg:text-[48px] lg:leading-[56px]',
  description,
  descriptionClassName = 'font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-on-dark)] sm:text-[17px] sm:leading-[27.63px]',
  actions,
  footerContent,
  rightContent,
  backgroundImage,
  backgroundImageClassName = 'h-full w-full object-cover opacity-30 mix-blend-overlay',
  backgroundImageWrapperClassName = 'pointer-events-none absolute inset-0',
  backgroundOverlayStyle,
  backgroundOverlayClassName = 'absolute inset-0',
  sectionClassName = 'relative flex min-h-[480px] items-center overflow-hidden bg-[var(--color-primary)] text-[var(--color-white)]',
  containerClassName = 'relative z-10 mx-auto w-full max-w-[var(--container-width)] px-4 py-14 sm:px-8',
  contentClassName = 'flex max-w-[768px] flex-col items-start gap-4',
  animateContent = true,
}: PageBannerProps) {
  const innerContent = (
    <>
      {badge && (
        <div
          className={
            badge.className ??
            'inline-flex items-center gap-1.5 rounded-[12px] bg-white/10 px-4 py-1 backdrop-blur-[4px]'
          }
        >
          {badge.icon && (
            <img
              src={badge.icon}
              alt=""
              width={badge.iconWidth ?? 14}
              height={badge.iconHeight ?? 14}
              aria-hidden="true"
              className="shrink-0"
            />
          )}
          <span
            className={
              badge.labelClassName ??
              'font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-accent-light)]'
            }
          >
            {badge.label}
          </span>
        </div>
      )}

      <h1 id={headingId} className={titleClassName}>
        {title}
      </h1>

      <p className={descriptionClassName}>{description}</p>

      {actions && <div className="flex flex-wrap items-center gap-4 pt-2">{actions}</div>}

      {footerContent}
    </>
  );

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={headingId}
      className={sectionClassName}
    >
      {(backgroundImage || backgroundOverlayStyle || backgroundOverlayClassName) && (
        <div aria-hidden="true" className={backgroundImageWrapperClassName}>
          {backgroundImage && (
            <img
              src={backgroundImage}
              alt=""
              width={1280}
              height={480}
              fetchPriority="high"
              className={backgroundImageClassName}
            />
          )}
          {(backgroundOverlayStyle || backgroundOverlayClassName) && (
            <div className={backgroundOverlayClassName} style={backgroundOverlayStyle} />
          )}
        </div>
      )}

      <div className={containerClassName}>
        <Breadcrumb
          items={breadcrumbs}
          separator={breadcrumbSeparator}
          className={breadcrumbClassName}
          listClassName={breadcrumbListClassName}
          currentClassName={breadcrumbCurrentClassName}
        />

        {rightContent ? (
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
            {animateContent ? (
              <FadeInView className={contentClassName}>{innerContent}</FadeInView>
            ) : (
              <div className={contentClassName}>{innerContent}</div>
            )}
            {rightContent}
          </div>
        ) : animateContent ? (
          <FadeInView className={contentClassName}>{innerContent}</FadeInView>
        ) : (
          <div className={contentClassName}>{innerContent}</div>
        )}
      </div>
    </section>
  );
}
