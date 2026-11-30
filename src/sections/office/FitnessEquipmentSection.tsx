import fitArrowIcon from '../../assets/icons/office/fit-arrow.svg';
import fitBadgeIcon from '../../assets/icons/office/fit-badge.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { FITNESS_CARDS } from '../../constants/officeEventData';

export function FitnessEquipmentSection() {
  return (
    <section
      id="fitness"
      aria-labelledby="fitness-heading"
      className="scroll-mt-36 bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-14 px-4 sm:px-8">
        <FadeInView className="flex max-w-[768px] flex-col items-start gap-2">
          <div className="inline-flex items-center gap-2 rounded-[12px] bg-[var(--color-surface-tint)] px-3 py-1">
            <img
              src={fitBadgeIcon}
              alt=""
              width={13.32}
              height={13.33}
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-primary)]">
              Wellness &amp; Health Facilities
            </span>
          </div>

          <h2
            id="fitness-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-primary)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Gym and fitness equipment
          </h2>

          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)] sm:text-[17px] sm:leading-[28px]">
            Set up staff gyms, school, hotel or home fitness rooms with weights, strength equipment
            and cardio machines. Full technical advisory and warranty backing included.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FITNESS_CARDS.map((card, idx) => (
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
                    EQUIPMENT RANGE:
                  </span>
                  <ul className="flex flex-col gap-1.5">
                    {card.equipmentRange.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <img
                          src={card.bulletIcon}
                          alt=""
                          width={card.bulletIconWidth}
                          height={card.bulletIconHeight}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                        <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-ink-dark)]">
                          {item}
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
                  src={fitArrowIcon}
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
