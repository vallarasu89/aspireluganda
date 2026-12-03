import { FadeInView } from '../../components/common/MotionPrimitives';
import { CUSTOM_DEV_PHASES } from '../../constants/softwareLicensingData';

export function DevelopmentApproachSection() {
  return (
    <section
      aria-labelledby="development-approach-heading"
      className="bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="max-w-[672px]">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
            DEVELOPMENT APPROACH
          </p>
          <h2
            id="development-approach-heading"
            className="mt-1.5 font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Structured 4-phase delivery workflow
          </h2>
          <p className="mt-2 font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Every custom system follows a clear sequence from on-site process mapping through user
            acceptance testing and local support.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CUSTOM_DEV_PHASES.map((phase, index) => (
            <FadeInView
              key={phase.id}
              delay={index * 0.06}
              className="flex flex-col justify-between gap-6 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)]"
            >
              <div className="flex flex-col gap-2">
                <div className="mb-2 flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-[10px] bg-[var(--color-accent)] font-[var(--font-heading)] text-[16px] font-bold text-[var(--color-accent-text)] shadow-[var(--shadow-xs)]">
                    {phase.step}
                  </span>
                  <span className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                    {phase.phaseLabel}
                  </span>
                </div>

                <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                  {phase.title}
                </h3>

                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  {phase.description}
                </p>
              </div>

              <div className="flex items-center gap-1.5 border-t border-[var(--color-border)] pt-3 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-primary)]">
                <img
                  src={phase.icon}
                  alt=""
                  width={phase.iconWidth}
                  height={phase.iconHeight}
                  aria-hidden="true"
                />
                <span>{phase.footerLabel}</span>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
