import { Layers, LifeBuoy, Zap } from 'lucide-react';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { TRAINING_BENEFITS } from '../../constants/trainingData';

const BENEFIT_ICONS = [Layers, Zap, LifeBuoy];

export function WhyTrainingSection() {
  return (
    <section
      aria-labelledby="why-training-heading"
      className="border-b border-white/10 bg-[#0f172a] py-20 text-white lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="max-w-[672px]">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              WHY ASPIREL TRAINING
            </span>
          </div>
          <h2
            id="why-training-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[40px]"
          >
            Built for real-world project delivery
          </h2>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TRAINING_BENEFITS.map((benefit, index) => {
            const Icon = BENEFIT_ICONS[index % BENEFIT_ICONS.length];
            return (
              <MotionCard
                key={benefit.id}
                delay={index * 0.08}
                hoverY={-6}
                className="group relative flex flex-col gap-3.5 overflow-hidden rounded-[14px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xs transition-colors duration-300 hover:border-[#e8c265]/50 hover:bg-white/[0.08]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#e8c265] to-[#112587] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#e8c265]/15 text-[#e8c265] transition-colors duration-300 group-hover:bg-[#e8c265] group-hover:text-[#0f172a]">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="font-[var(--font-heading)] text-[19px] font-bold leading-[26px] text-white">
                  {benefit.title}
                </h3>
                <p className="font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#cbd5e1]">
                  {benefit.description}
                </p>
              </MotionCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
