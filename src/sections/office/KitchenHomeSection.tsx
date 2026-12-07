import kitBtnIcon from '../../assets/icons/office/kit-btn-icon.svg';
import kitchenwareImg from '../../assets/images/office/kitchenware.jpg';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { KITCHEN_FEATURES } from '../../constants/officeEventData';

export function KitchenHomeSection() {
  return (
    <section
      id="kitchen"
      aria-labelledby="kitchen-heading"
      className="scroll-mt-24 border-b border-[#e2e8f0] bg-white/90 py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* 16:9 Image Column */}
        <FadeInView x={-24} y={20} duration={0.7} className="lg:col-span-6">
          <div className="group relative overflow-hidden rounded-[20px] bg-[#0f172a] shadow-[0_24px_48px_-18px_rgba(15,23,42,0.22)]">
            <img
              src={kitchenwareImg}
              alt="Kitchenware and home-use catering products"
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute right-4 top-4 rounded-full bg-[#112587] px-4 py-1.5 shadow-sm">
              <span className="font-[var(--font-heading)] text-[12px] font-semibold text-white">
                Institutional &amp; Hospitality Ready
              </span>
            </div>
          </div>
        </FadeInView>

        {/* Text Column */}
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <FadeInView y={28} duration={0.68} className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                Catering &amp; Hospitality Gear
              </span>
            </div>

            <h2
              id="kitchen-heading"
              className="font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
            >
              Kitchenware and home-use products
            </h2>

            <p className="font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
              Equip office kitchens, canteens, hotels and homes with quality kitchenware and
              home-use products. We provide commercial durable appliances, heavy cooking pans,
              dining service sets, and sanitary disposal dispensers.
            </p>
          </FadeInView>

          <ul className="flex w-full flex-col gap-3">
            {KITCHEN_FEATURES.map((feat, idx) => (
              <MotionCard
                key={feat.id}
                delay={idx * 0.07}
                hoverY={-3}
                className="group relative flex items-center gap-3.5 overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white px-4 py-3.5 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 transition-colors duration-300 group-hover:bg-[#112587]">
                  <img
                    src={feat.icon}
                    alt=""
                    width={feat.iconWidth}
                    height={feat.iconHeight}
                    aria-hidden="true"
                    className="shrink-0 transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                  />
                </div>
                <span className="font-[var(--font-heading)] text-[15px] font-semibold text-[#0f172a]">
                  {feat.label}
                </span>
              </MotionCard>
            ))}
          </ul>

          <FadeInView y={18} delay={0.18}>
            <Button href="#corporate-orders" variant="primary" shape="pill">
              <img
                src={kitBtnIcon}
                alt=""
                width={13}
                height={16}
                aria-hidden="true"
                className="shrink-0 brightness-0 invert"
              />
              <span>Request a quote</span>
            </Button>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
