import { FadeInView } from '../../components/common/MotionPrimitives';
import { TRAINING_PROCESS_STEPS } from '../../constants/trainingData';

export function TrainingProcessSection() {
  return (
    <section
      aria-labelledby="training-process-heading"
      className="bg-[var(--color-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="max-w-[672px]">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
            HOW IT WORKS
          </p>
          <h2
            id="training-process-heading"
            className="mt-1.5 font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Simple 4-step training process
          </h2>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINING_PROCESS_STEPS.map((item, index) => (
            <FadeInView
              key={item.step}
              delay={index * 0.06}
              className="flex flex-col gap-3 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-6"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-[10px] bg-[var(--color-accent)] font-[var(--font-heading)] text-[15px] font-bold text-[var(--color-accent-text)]">
                {item.step}
              </span>
              <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                {item.title}
              </h3>
              <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                {item.description}
              </p>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
