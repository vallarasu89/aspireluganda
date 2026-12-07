import statBtnIcon from '../../assets/icons/office/stat-btn-icon.svg';
import stationeryImg from '../../assets/images/office/stationery.jpg';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { STATIONERY_HIGHLIGHTS } from '../../constants/officeEventData';

export function OfficeStationerySection() {
  return (
    <section
      id="stationery"
      aria-labelledby="stationery-heading"
      className="scroll-mt-24 border-b border-[#e2e8f0] bg-white/90 py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Text Column */}
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <FadeInView y={28} duration={0.68} className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                Procurement Tier 01
              </span>
            </div>

            <h2
              id="stationery-heading"
              className="font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
            >
              Office stationery
            </h2>

            <p className="font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
              Keep every desk stocked. We supply office stationery and consumables, from paper,
              files and pens to toner and printing supplies, for single orders or regular
              replenishment.
            </p>
          </FadeInView>

          <div className="grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2">
            {STATIONERY_HIGHLIGHTS.map((item, idx) => (
              <MotionCard
                key={item.id}
                delay={idx * 0.07}
                hoverY={-4}
                className="group relative flex items-center gap-3.5 overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white p-4 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 transition-colors duration-300 group-hover:bg-[#112587]">
                  <img
                    src={item.icon}
                    alt=""
                    width={item.iconWidth}
                    height={item.iconHeight}
                    aria-hidden="true"
                    className="shrink-0 transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-[var(--font-heading)] text-[14.5px] font-bold text-[#0f172a]">
                    {item.title}
                  </span>
                  <span className="font-[var(--font-body)] text-[13px] leading-[19px] text-[#64748b]">
                    {item.subtitle}
                  </span>
                </div>
              </MotionCard>
            ))}
          </div>

          <FadeInView y={18} delay={0.18}>
            <Button href="#corporate-orders" variant="primary" shape="pill">
              <img
                src={statBtnIcon}
                alt=""
                width={15}
                height={15}
                aria-hidden="true"
                className="shrink-0 brightness-0 invert"
              />
              <span>Request stationery quote</span>
            </Button>
          </FadeInView>
        </div>

        {/* 16:9 Image Column */}
        <FadeInView x={24} y={20} duration={0.7} className="lg:col-span-6">
          <div className="group relative overflow-hidden rounded-[20px] bg-[#0f172a] shadow-[0_24px_48px_-18px_rgba(15,23,42,0.22)]">
            <img
              src={stationeryImg}
              alt="Office stationery and consumables stocked for corporate supply"
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-[#0f172a]/85 px-4 py-2 backdrop-blur-md">
              <span className="size-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span className="font-[var(--font-heading)] text-[12px] font-semibold text-white">
                Bulk Consumables In Stock · Jinja Rd Depot
              </span>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
