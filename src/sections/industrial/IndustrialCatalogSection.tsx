import cardChevronIcon from '../../assets/icons/industrial/card-chevron.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import type { IndustrialCatalogCategory } from '../../types/industrial';

interface IndustrialCatalogSectionProps {
  category: IndustrialCatalogCategory;
}

export function IndustrialCatalogSection({ category }: IndustrialCatalogSectionProps) {
  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-heading`}
      className={`scroll-mt-36 ${category.bgClass} py-16 lg:py-24`}
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex max-w-[768px] flex-col gap-1">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
              {category.eyebrow}
            </p>
            <h2
              id={`${category.id}-heading`}
              className="font-[var(--font-heading)] text-[28px] font-semibold leading-[36px] tracking-[-0.36px] text-[var(--color-primary)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              {category.title}
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
              {category.description}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <img
              src={category.complianceIcon}
              alt=""
              width={category.complianceIconWidth}
              height={category.complianceIconHeight}
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
              {category.complianceLabel}
            </span>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {category.cards.map((card, idx) =>
            card.wide ? (
              <FadeInView
                key={card.id}
                delay={idx * 0.04}
                className="flex flex-col justify-between gap-6 rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)] md:col-span-2"
              >
                <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
                  <div className="overflow-hidden rounded-[4px] bg-[var(--color-surface-alt)]">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      className="aspect-[376/274] w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-[2px] bg-[var(--color-surface-alt)] px-2 py-0.5 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-body)]">
                        {card.badge}
                      </span>
                      <img
                        src={card.icon}
                        alt=""
                        width={card.iconWidth}
                        height={card.iconHeight}
                        aria-hidden="true"
                        className="shrink-0"
                      />
                    </div>

                    <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                      {card.title}
                    </h3>

                    <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                      {card.description}
                    </p>

                    {card.tags && card.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {card.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-[2px] bg-[var(--color-surface-tint)] px-2 py-1 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-ink-dark)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-surface-alt)] pt-4">
                  <span className="font-[var(--font-body)] text-[14px] font-semibold leading-[22px] text-[var(--color-muted)]">
                    {card.footerNote}
                  </span>
                  <a
                    href="#get-a-quote"
                    className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
                  >
                    <span>{card.linkLabel}</span>
                    <img
                      src={cardChevronIcon}
                      alt=""
                      width={4.93}
                      height={8}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </FadeInView>
            ) : (
              <FadeInView
                key={card.id}
                delay={idx * 0.04}
                className="flex flex-col justify-between gap-4 rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)]"
              >
                <div className="flex flex-col gap-2">
                  <div className="overflow-hidden rounded-[4px] bg-[var(--color-surface-alt)]">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      className="aspect-[340/256] w-full object-cover"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2">
                    <span className="rounded-[2px] bg-[var(--color-surface-alt)] px-2 py-0.5 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-body)]">
                      {card.badge}
                    </span>
                    <img
                      src={card.icon}
                      alt=""
                      width={card.iconWidth}
                      height={card.iconHeight}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                  </div>

                  <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                    {card.title}
                  </h3>

                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    {card.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-surface-alt)] pt-4">
                  <span className="font-[var(--font-body)] text-[14px] font-semibold leading-[22px] text-[var(--color-muted)]">
                    {card.footerNote}
                  </span>
                  <a
                    href="#get-a-quote"
                    className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
                  >
                    <span>{card.linkLabel}</span>
                    <img
                      src={cardChevronIcon}
                      alt=""
                      width={4.93}
                      height={8}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </FadeInView>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
