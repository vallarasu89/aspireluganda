import waterArrowIcon from '../../assets/icons/construction/water-arrow.svg';
import waterPipesImg from '../../assets/images/construction/water-pipes.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { WATER_EQUIPMENT_ITEMS } from '../../constants/constructionData';

export function WaterEngineeringSection() {
  return (
    <section
      id="water-engineering"
      aria-labelledby="water-engineering-heading"
      className="scroll-mt-36 bg-[var(--color-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Image Column */}
        <FadeInView className="order-2 lg:order-1 lg:col-span-6">
          <div className="overflow-hidden rounded-[24px] shadow-[var(--shadow-md)]">
            <img
              src={waterPipesImg}
              alt="Industrial ductile iron and HDPE water supply pipes stacked for civil engineering projects"
              className="aspect-[560/460] w-full object-cover"
            />
          </div>
        </FadeInView>

        {/* Right Content Column */}
        <FadeInView delay={0.1} className="order-1 flex flex-col gap-6 lg:order-2 lg:col-span-6">
          <div className="flex flex-col gap-2">
            <p className="font-[var(--font-body)] text-[16px] font-semibold uppercase leading-[24px] tracking-[0.8px] text-[var(--color-primary)]">
              MUNICIPAL &amp; CIVIL FLUIDS
            </p>
            <h2
              id="water-engineering-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Water &amp; Engineering Equipment
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
              Heavy-duty water reticulation systems, bulk pipeline fittings, and site dewatering
              pumps built for municipal utilities, irrigation schemes, and civil contractors.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {WATER_EQUIPMENT_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-4 rounded-[12px] border border-[var(--color-surface-tint)] bg-[var(--color-surface-alt)] p-4"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-surface)] shadow-[var(--shadow-xs)]">
                  <img
                    src={item.icon}
                    alt=""
                    width={item.iconWidth}
                    height={item.iconHeight}
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-[var(--font-heading)] text-[17px] font-semibold leading-[24px] text-[var(--color-ink-dark)]">
                    {item.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div>
            <a
              href="#project-supply"
              className="inline-flex items-center gap-2 font-[var(--font-heading)] text-[16px] font-semibold leading-[24px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
            >
              <span>Inquire About Piping &amp; Valves Supply</span>
              <img
                src={waterArrowIcon}
                alt=""
                width={14}
                height={12}
                aria-hidden="true"
              />
            </a>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
