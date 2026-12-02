import { Layers, LifeBuoy, Zap } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { TRAINING_BENEFITS } from '../../constants/trainingData';

const BENEFIT_ICONS = [Layers, Zap, LifeBuoy];

export function WhyTrainingSection() {
  return (
    <section
      aria-labelledby="why-training-heading"
      className="bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="max-w-[672px]">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
            WHY ASPIREL TRAINING
          </p>
          <h2
            id="why-training-heading"
            className="mt-1.5 font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Built for real-world project delivery
          </h2>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TRAINING_BENEFITS.map((benefit, index) => {
            const Icon = BENEFIT_ICONS[index % BENEFIT_ICONS.length];
            return (
              <FadeInView
                key={benefit.id}
                delay={index * 0.06}
                className="flex flex-col gap-3 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)]"
              >
                <div className="flex size-11 items-center justify-center rounded-[8px] bg-[var(--color-surface-tint)] text-[var(--color-primary)]">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-ink-dark)]">
                  {benefit.title}
                </h3>
                <p className="font-[var(--font-body)] text-[14.5px] leading-[22px] text-[var(--color-muted)]">
                  {benefit.description}
                </p>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
