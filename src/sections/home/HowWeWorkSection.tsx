import { FadeInView } from '../../components/common/MotionPrimitives';
import { SectionHeader } from '../../components/common/SectionHeader';
import { PROCESS_STEPS } from '../../constants/homeData';

export function HowWeWorkSection() {
  return (
    <section
      id="how-we-work"
      aria-labelledby="how-we-work-heading"
      className="bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView>
          <SectionHeader
            eyebrow="SEAMLESS FULFILMENT"
            title="How We Work"
            description="A proven four-stage execution methodology designed for corporate audit readiness."
          />
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, index) => (
            <FadeInView key={item.step} delay={index * 0.06} className="flex">
              <article className="flex w-full flex-col items-start gap-4 rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-md)]">
                <div className="flex size-[48px] items-center justify-center rounded-[12px] bg-[var(--color-accent)] font-[var(--font-heading)] text-[16px] font-bold leading-[24px] text-[var(--color-accent-text)]">
                  {item.step}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-heading)]">
                    {item.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-body)]">
                    {item.description}
                  </p>
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
