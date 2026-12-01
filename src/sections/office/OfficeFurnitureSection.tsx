import furnArrowIcon from '../../assets/icons/office/furn-arrow.svg';
import furnBadgeIcon from '../../assets/icons/office/furn-badge.svg';
import furnCheckIcon from '../../assets/icons/office/furn-check.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { FURNITURE_CARDS } from '../../constants/officeEventData';

export function OfficeFurnitureSection() {
  return (
    <section
      id="furniture"
      aria-labelledby="furniture-heading"
      className="scroll-mt-36 bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-14 px-4 sm:px-8">
        <FadeInView className="flex max-w-[768px] flex-col items-start gap-2">
          <div className="inline-flex items-center gap-2 rounded-[12px] bg-[var(--color-surface-tint)] px-3 py-1">
            <img
              src={furnBadgeIcon}
              alt=""
              width={13.33}
              height={10.67}
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-primary)]">
              Interior Infrastructure
            </span>
          </div>

          <h2
            id="furniture-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-primary)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Office and home furniture
          </h2>

          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)] sm:text-[17px] sm:leading-[28px]">
            Create comfortable, productive spaces. We supply office desks, ergonomic chairs,
            meeting tables, storage and reception furniture, as well as home furniture, for single
            rooms or complete fit-outs.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FURNITURE_CARDS.map((card, idx) => (
            <FadeInView
              key={card.id}
              delay={idx * 0.06}
              className="flex flex-col justify-between gap-6 rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)]"
            >
              <div className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-[4px] bg-[var(--color-surface-tint)]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="aspect-[548/411] w-full object-cover"
                  />
                </div>

                <div className="flex items-center gap-2.5 pt-1">
                  <img
                    src={card.icon}
                    alt=""
                    width={card.iconWidth}
                    height={card.iconHeight}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <h3 className="font-[var(--font-heading)] text-[22px] font-semibold leading-[30px] text-[var(--color-primary)]">
                    {card.title}
                  </h3>
                </div>

                <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)]">
                  {card.description}
                </p>

                <div className="flex flex-col gap-2 rounded-[4px] bg-[var(--color-surface-tint-soft)] p-4">
                  <span className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-primary)]">
                    PRIMARY COMPONENTS:
                  </span>
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {card.components.map((comp) => (
                      <li key={comp} className="flex items-center gap-1.5">
                        <img
                          src={furnCheckIcon}
                          alt=""
                          width={13.33}
                          height={13.33}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                        <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-ink-dark)]">
                          {comp}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <a
                href="#corporate-orders"
                className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
              >
                <span>{card.linkLabel}</span>
                <img
                  src={furnArrowIcon}
                  alt=""
                  width={12}
                  height={12}
                  aria-hidden="true"
                />
              </a>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
