import { FadeInView } from '../../components/common/MotionPrimitives';
import { PROCUREMENT_PIPELINE_STEPS } from '../../constants/procurementData';

export function ProcurementPipelineSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-36 bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-14 px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[672px] flex-col items-center gap-1.5 text-center">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
            STANDARD OPERATING PROCEDURE
          </p>
          <h2
            id="how-it-works-heading"
            className="font-[var(--font-heading)] text-[28px] font-semibold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            5-Step Procurement Pipeline
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            From complex line-item specifications to bonded warehouse delivery, we condense
            multi-supplier friction into a unified SLA.
          </p>
        </FadeInView>

        <div className="relative">
          {/* Connecting Line for Desktop */}
          <div
            aria-hidden="true"
            className="absolute left-12 right-12 top-6 hidden h-[2px] bg-[#c9cdea] lg:block"
          />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {PROCUREMENT_PIPELINE_STEPS.map((step, idx) => (
              <FadeInView
                key={step.stepNumber}
                delay={idx * 0.05}
                className="relative flex flex-col items-start gap-2"
              >
                <div className="relative z-10 flex size-12 items-center justify-center rounded-[12px] bg-[var(--color-accent)] font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-accent-text)] shadow-[var(--shadow-xs)]">
                  {step.stepNumber}
                </div>
                <h3 className="pt-1 font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                  {step.title}
                </h3>
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  {step.description}
                </p>
              </FadeInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
