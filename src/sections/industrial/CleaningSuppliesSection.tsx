import cardChevronIcon from '../../assets/icons/industrial/card-chevron.svg';
import cleanCheckIcon from '../../assets/icons/industrial/clean-check.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CLEANING_CARDS } from '../../constants/industrialData';

export function CleaningSuppliesSection() {
  return (
    <section
      id="cleaning"
      aria-labelledby="cleaning-heading"
      className="scroll-mt-36 bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8">
        <FadeInView className="flex max-w-[768px] flex-col gap-1">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
            CATEGORY 04
          </p>
          <h2
            id="cleaning-heading"
            className="font-[var(--font-heading)] text-[28px] font-semibold leading-[36px] tracking-[-0.36px] text-[var(--color-primary)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Cleaning Equipment &amp; Industrial Chemicals
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            High-performance facility sanitization machines, workshop degreasers, and environmental
            detergents meeting institutional safety standards with certified Safety Data Sheets
            (SDS).
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {CLEANING_CARDS.map((card, idx) => (
            <FadeInView
              key={card.id}
              delay={idx * 0.06}
              className="flex flex-col justify-between gap-6 rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)]"
            >
              <div className="flex flex-col gap-3">
                <div className="overflow-hidden rounded-[4px] bg-[var(--color-surface-alt)]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="aspect-[548/308] w-full object-cover"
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

                <h3 className="font-[var(--font-heading)] text-[22px] font-semibold leading-[30px] text-[var(--color-ink-dark)]">
                  {card.title}
                </h3>

                <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
                  {card.description}
                </p>

                <ul className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-2">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2">
                      <img
                        src={cleanCheckIcon}
                        alt=""
                        width={12.23}
                        height={9.02}
                        aria-hidden="true"
                        className="shrink-0"
                      />
                      <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-ink-dark)]">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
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
          ))}
        </div>
      </div>
    </section>
  );
}
