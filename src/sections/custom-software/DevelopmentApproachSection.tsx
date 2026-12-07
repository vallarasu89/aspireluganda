import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { CUSTOM_DEV_PHASES } from '../../constants/softwareLicensingData';

export function DevelopmentApproachSection() {
  return (
    <section
      aria-labelledby="development-approach-heading"
      className="border-b border-white/10 bg-[#0f172a] py-20 text-white lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="max-w-[672px]">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              DEVELOPMENT APPROACH
            </span>
          </div>
          <h2
            id="development-approach-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[40px]"
          >
            Structured 4-phase delivery workflow
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#cbd5e1]">
            Every custom system follows a clear sequence from on-site process mapping through user
            acceptance testing and local support.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CUSTOM_DEV_PHASES.map((phase, index) => (
            <MotionCard
              key={phase.id}
              delay={index * 0.07}
              hoverY={-5}
              className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-[14px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xs transition-colors duration-300 hover:border-[#e8c265]/50 hover:bg-white/[0.08]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#e8c265] to-[#112587] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <div className="flex flex-col gap-2.5">
                <div className="mb-1 flex items-center justify-between">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#e8c265]/15 font-[var(--font-heading)] text-[16px] font-bold text-[#e8c265] transition-colors duration-300 group-hover:bg-[#e8c265] group-hover:text-[#0f172a]">
                    {phase.step}
                  </span>
                  <span className="font-[var(--font-body)] text-[11.5px] font-semibold uppercase leading-[16px] tracking-[0.5px] text-[#94a3b8]">
                    {phase.phaseLabel}
                  </span>
                </div>

                <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-white">
                  {phase.title}
                </h3>

                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1]">
                  {phase.description}
                </p>
              </div>

              <div className="flex items-center gap-2 border-t border-white/10 pt-3.5 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.4px] text-[#e8c265]">
                <img
                  src={phase.icon}
                  alt=""
                  width={phase.iconWidth}
                  height={phase.iconHeight}
                  aria-hidden="true"
                  className="brightness-0 invert"
                />
                <span>{phase.footerLabel}</span>
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
