import waterArrowIcon from '../../assets/icons/construction/water-arrow.svg';
import waterPipesImg from '../../assets/images/construction/water-pipes.jpg';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { WATER_EQUIPMENT_ITEMS } from '../../constants/constructionData';

export function WaterEngineeringSection() {
  return (
    <section
      id="water-engineering"
      aria-labelledby="water-engineering-heading"
      className="scroll-mt-24 border-b border-[#e5e7eb] bg-white/90 py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-start gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Image Column (sticky on desktop) */}
        <div className="order-2 lg:sticky lg:top-28 lg:order-1 lg:col-span-6">
          <FadeInView x={-24} y={20} duration={0.7}>
            <div className="group overflow-hidden rounded-[20px] bg-[#0f172a] shadow-[0_24px_48px_-18px_rgba(15,23,42,0.22)]">
              <img
                src={waterPipesImg}
                alt="Industrial ductile iron and HDPE water supply pipes stacked for civil engineering projects"
                className="aspect-[560/460] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
          </FadeInView>
        </div>

        {/* Right Content Column */}
        <div className="order-1 flex flex-col gap-7 lg:order-2 lg:col-span-6">
          <FadeInView y={28} duration={0.68} className="flex flex-col gap-3">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase tracking-[1.6px] text-[#112587]">
              MUNICIPAL &amp; CIVIL FLUIDS
            </p>
            <h2
              id="water-engineering-heading"
              className="font-[var(--font-heading)] text-[30px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0f172a] sm:text-[36px] lg:text-[40px]"
            >
              Water &amp; Engineering Equipment
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[#475569]">
              Heavy-duty water reticulation systems, bulk pipeline fittings, and site dewatering
              pumps built for municipal utilities, irrigation schemes, and civil contractors.
            </p>
          </FadeInView>

          <div className="flex flex-col gap-4">
            {WATER_EQUIPMENT_ITEMS.map((item, idx) => (
              <MotionCard
                key={item.id}
                delay={idx * 0.08}
                hoverY={-4}
                className="group flex items-start gap-4 rounded-[16px] border border-[#e2e8f0] bg-[#f8fafc] p-5 transition-all duration-300 hover:border-[#112587] hover:bg-white hover:shadow-[0_16px_32px_-16px_rgba(17,37,135,0.16)]"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-white shadow-2xs ring-1 ring-[#e2e8f0] transition-colors duration-300 group-hover:bg-[#112587] group-hover:ring-[#112587]">
                  <img
                    src={item.icon}
                    alt=""
                    width={item.iconWidth}
                    height={item.iconHeight}
                    aria-hidden="true"
                    className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-[var(--font-heading)] text-[17px] font-bold text-[#0f172a]">
                    {item.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </MotionCard>
            ))}
          </div>

          <FadeInView y={18} delay={0.18}>
            <a
              href="#project-supply"
              className="group inline-flex items-center gap-2 font-[var(--font-heading)] text-[15px] font-semibold text-[#112587] transition-opacity hover:opacity-80"
            >
              <span>Inquire About Piping &amp; Valves Supply</span>
              <img
                src={waterArrowIcon}
                alt=""
                width={14}
                height={12}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
