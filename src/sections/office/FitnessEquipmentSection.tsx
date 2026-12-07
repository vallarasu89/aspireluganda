import fitArrowIcon from '../../assets/icons/office/fit-arrow.svg';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { FITNESS_CARDS } from '../../constants/officeEventData';

export function FitnessEquipmentSection() {
  return (
    <section
      id="fitness"
      aria-labelledby="fitness-heading"
      className="scroll-mt-24 border-b border-[#e2e8f0] bg-[#f8fafc] py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView y={28} duration={0.68} className="flex max-w-[740px] flex-col items-start gap-3">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              Wellness &amp; Health Facilities
            </span>
          </div>

          <h2
            id="fitness-heading"
            className="font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Gym and fitness equipment
          </h2>

          <p className="font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Set up staff gyms, school, hotel or home fitness rooms with weights, strength
            equipment and cardio machines. Full technical advisory and warranty backing included.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FITNESS_CARDS.map((card, idx) => (
            <MotionCard
              key={card.id}
              delay={idx * 0.1}
              hoverY={-6}
              className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white p-6 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)] sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <div className="flex flex-col gap-5">
                <div className="overflow-hidden rounded-[14px] bg-[#0f172a]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="aspect-[548/360] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 transition-colors duration-300 group-hover:bg-[#112587]">
                    <img
                      src={card.icon}
                      alt=""
                      width={card.iconWidth}
                      height={card.iconHeight}
                      aria-hidden="true"
                      className="shrink-0 transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                    />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-[21px] font-bold text-[#0f172a]">
                    {card.title}
                  </h3>
                </div>

                <p className="font-[var(--font-body)] text-[15px] leading-[24px] text-[#475569]">
                  {card.description}
                </p>

                <div className="flex flex-col gap-2.5 rounded-[14px] border border-[#e2e8f0] bg-[#f8fafc] p-4">
                  <span className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1px] text-[#112587]">
                    EQUIPMENT RANGE
                  </span>
                  <ul className="flex flex-col gap-2">
                    {card.equipmentRange.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <img
                          src={card.bulletIcon}
                          alt=""
                          width={card.bulletIconWidth}
                          height={card.bulletIconHeight}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                        <span className="font-[var(--font-body)] text-[14px] leading-[21px] text-[#0f172a]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <a
                href="#corporate-orders"
                className="inline-flex items-center gap-2 font-[var(--font-heading)] text-[14.5px] font-semibold text-[#112587] transition-opacity hover:opacity-80"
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
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
