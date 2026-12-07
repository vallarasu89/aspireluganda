import furnArrowIcon from '../../assets/icons/office/furn-arrow.svg';
import furnCheckIcon from '../../assets/icons/office/furn-check.svg';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { FURNITURE_CARDS } from '../../constants/officeEventData';

export function OfficeFurnitureSection() {
  return (
    <section
      id="furniture"
      aria-labelledby="furniture-heading"
      className="scroll-mt-24 border-b border-white/10 bg-[#0f172a] py-20 text-white lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView y={28} duration={0.68} className="flex max-w-[740px] flex-col items-start gap-3">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              Interior Infrastructure
            </span>
          </div>

          <h2
            id="furniture-heading"
            className="font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[40px]"
          >
            Office and home furniture
          </h2>

          <p className="font-[var(--font-body)] text-[16px] leading-[27px] text-[#cbd5e1]">
            Create comfortable, productive spaces. We supply office desks, ergonomic chairs,
            meeting tables, storage and reception furniture, as well as home furniture, for single
            rooms or complete fit-outs.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FURNITURE_CARDS.map((card, idx) => (
            <MotionCard
              key={card.id}
              delay={idx * 0.1}
              hoverY={-6}
              className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-[14px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xs transition-colors duration-300 hover:border-[#e8c265]/50 hover:bg-white/[0.08] sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#e8c265] to-[#112587] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <div className="flex flex-col gap-5">
                <div className="overflow-hidden rounded-[14px] bg-[#0b1644]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="aspect-[548/360] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#e8c265]/15 transition-colors duration-300 group-hover:bg-[#e8c265]">
                    <img
                      src={card.icon}
                      alt=""
                      width={card.iconWidth}
                      height={card.iconHeight}
                      aria-hidden="true"
                      className="shrink-0 brightness-0 invert transition-all duration-300 group-hover:invert-0"
                    />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-[21px] font-bold text-white">
                    {card.title}
                  </h3>
                </div>

                <p className="font-[var(--font-body)] text-[15px] leading-[24px] text-[#cbd5e1]">
                  {card.description}
                </p>

                <div className="flex flex-col gap-2.5 rounded-[14px] border border-white/10 bg-white/[0.04] p-4">
                  <span className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1px] text-[#e8c265]">
                    PRIMARY COMPONENTS
                  </span>
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {card.components.map((comp) => (
                      <li key={comp} className="flex items-center gap-2">
                        <img
                          src={furnCheckIcon}
                          alt=""
                          width={13}
                          height={13}
                          aria-hidden="true"
                          className="shrink-0 brightness-0 invert"
                        />
                        <span className="font-[var(--font-body)] text-[13.5px] leading-[20px] text-[#e2e8f0]">
                          {comp}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <a
                href="#corporate-orders"
                className="inline-flex items-center gap-2 font-[var(--font-heading)] text-[14.5px] font-semibold text-[#e8c265] transition-opacity hover:opacity-80"
              >
                <span>{card.linkLabel}</span>
                <img
                  src={furnArrowIcon}
                  alt=""
                  width={12}
                  height={12}
                  aria-hidden="true"
                  className="brightness-0 invert"
                />
              </a>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
