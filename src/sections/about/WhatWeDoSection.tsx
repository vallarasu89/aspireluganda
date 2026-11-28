import { Link } from 'react-router-dom';
import pillarArrowIcon from '../../assets/icons/about/pillar-arrow.svg';
import pillarCheckIcon from '../../assets/icons/about/pillar-check.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SUPPLY_PILLARS } from '../../constants/aboutData';

export function WhatWeDoSection() {
  return (
    <section
      id="what-we-do"
      aria-labelledby="what-we-do-heading"
      className="bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col items-center gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="flex max-w-[768px] flex-col items-center text-center">
          <p className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
            OUR CAPABILITIES
          </p>
          <h2
            id="what-we-do-heading"
            className="pt-1 font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Three Integrated Supply Pillars
          </h2>
          <p className="pt-1 font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)]">
            Direct manufacturer relationships paired with rigorous import clearance guarantee
            authenticity, rapid delivery cycles, and localized enterprise support.
          </p>
        </FadeInView>

        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SUPPLY_PILLARS.map((pillar, index) => (
            <FadeInView key={pillar.id} delay={index * 0.05} className="flex">
              <article className="flex w-full flex-col justify-between gap-8 rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)] transition-shadow duration-200 hover:shadow-[var(--shadow-md)]">
                <div className="flex flex-col gap-4">
                  <div className="flex size-[56px] items-center justify-center rounded-[8px] bg-[var(--color-surface-tint)]">
                    <img
                      src={pillar.icon}
                      alt=""
                      width={pillar.iconWidth}
                      height={pillar.iconHeight}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                  </div>

                  <h3 className="font-[var(--font-heading)] text-[22px] font-semibold leading-[30px] text-[var(--color-ink-dark)]">
                    {pillar.title}
                  </h3>

                  <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)]">
                    {pillar.description}
                  </p>

                  <ul className="flex flex-col gap-1">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <img
                          src={pillarCheckIcon}
                          alt=""
                          width={15}
                          height={15}
                          aria-hidden="true"
                          className="mt-1 shrink-0"
                        />
                        <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={pillar.ctaHref}
                  className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
                >
                  <span>{pillar.ctaLabel}</span>
                  <img
                    src={pillarArrowIcon}
                    alt=""
                    width={10.67}
                    height={10.67}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                </Link>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
