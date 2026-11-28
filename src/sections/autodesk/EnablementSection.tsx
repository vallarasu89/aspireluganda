import enablementCheckIcon from '../../assets/icons/autodesk/enablement-check.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { ENABLEMENT_CARDS } from '../../constants/autodeskData';

export function EnablementSection() {
  return (
    <section
      id="training-support"
      aria-labelledby="enablement-heading"
      className="bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="mx-auto flex max-w-[672px] flex-col items-center gap-1.5 text-center">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-primary)]">
            END-TO-END ENABLEMENT
          </p>
          <h2
            id="enablement-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Buy, Get Support &amp; Train Your Team
          </h2>
          <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-muted)]">
            Aspirel Uganda provides licensed software backed by local engineering support,
            direct invoicing, and practical CAD/BIM workshops.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ENABLEMENT_CARDS.map((card, index) => (
            <FadeInView key={card.id} delay={index * 0.06} className="flex">
              <article className="flex w-full flex-col justify-between gap-8 rounded-[8px] bg-[var(--color-surface)] p-8 shadow-[var(--shadow-xs)]">
                <div className="flex flex-col items-start gap-2">
                  <div className="flex size-[56px] items-center justify-center rounded-[8px] bg-[var(--color-surface-tint)]">
                    <img
                      src={card.icon}
                      alt=""
                      width={card.iconWidth}
                      height={card.iconHeight}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="pt-4 font-[var(--font-heading)] text-[22px] font-semibold leading-[30px] text-[var(--color-ink-dark)]">
                    {card.title}
                  </h3>

                  <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-muted)]">
                    {card.description}
                  </p>

                  {card.highlightBox ? (
                    <div className="mt-2 w-full rounded-[4px] bg-[var(--color-surface-tint)] px-4 pb-4 pt-6">
                      <p className="font-[var(--font-body)] text-[14px] font-bold leading-[20px] tracking-[0.28px] text-[var(--color-primary)]">
                        {card.highlightBox.title}
                      </p>
                      <p className="mt-1 font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-muted)]">
                        {card.highlightBox.subtitle}
                      </p>
                    </div>
                  ) : null}

                  <ul className="mt-2 flex flex-col gap-2">
                    {card.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2">
                        <img
                          src={enablementCheckIcon}
                          alt=""
                          width={15}
                          height={15}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                        <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-body)]">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={card.ctaHref}
                  className={`inline-flex h-[48px] w-full items-center justify-center rounded-[8px] font-[var(--font-body)] text-[16px] font-semibold leading-[24px] tracking-[0.16px] transition-colors ${
                    card.ctaVariant === 'primary'
                      ? 'bg-[var(--color-primary)] text-[var(--color-white)] hover:bg-[var(--color-primary-hover)]'
                      : 'bg-[var(--color-surface-tint)] text-[var(--color-primary)] hover:bg-[var(--color-border)]'
                  }`}
                >
                  {card.ctaLabel}
                </a>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
