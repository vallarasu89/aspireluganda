import { FadeInView } from '../../components/common/MotionPrimitives';
import { RELIABILITY_STATS } from '../../constants/homeData';

export function ReliabilitySection() {
  return (
    <section
      id="reliability"
      aria-labelledby="reliability-heading"
      className="bg-[var(--color-secondary)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="flex max-w-[768px] flex-col items-start gap-4">
          <p className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-accent-light)]">
            INSTITUTIONAL PROVENANCE
          </p>

          <h2
            id="reliability-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-white)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Supplying over 240,000 km² of Uganda&apos;s national territory
          </h2>

          <blockquote className="border-l-2 border-[var(--color-accent-light)] pl-[18px] font-[var(--font-body)] text-[16px] italic leading-[26px] text-[var(--color-on-dark)] sm:text-[17px] sm:leading-[28px]">
            “Our commitment is simple: eliminate procurement bottlenecks so Uganda&apos;s
            engineers, project leaders, and institutions can build the future without
            delay.”
          </blockquote>
        </FadeInView>

        <div className="grid grid-cols-1 gap-8 pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {RELIABILITY_STATS.map((stat, index) => (
            <FadeInView key={stat.id} delay={index * 0.06} className="flex flex-col gap-1">
              <p className="font-[var(--font-heading)] text-[40px] font-bold leading-[44px] tracking-[-0.96px] text-[var(--color-accent-light)] sm:text-[48px] sm:leading-[48px]">
                {stat.value}
              </p>
              <p className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-white)]">
                {stat.label}
              </p>
              <p className="font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-on-dark)]">
                {stat.sublabel}
              </p>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
