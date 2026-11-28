import { FadeInView } from '../../components/common/MotionPrimitives';
import { SectionHeader } from '../../components/common/SectionHeader';
import { ADVANTAGES_LIST } from '../../constants/homeData';

export function WhyAspirelSection() {
  return (
    <section
      id="why-aspirel"
      aria-labelledby="why-aspirel-heading"
      className="bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView>
          <SectionHeader
            eyebrow="THE ASPIREL ADVANTAGE"
            title="Why Leading Organisations Consolidate With Us"
            description="Procuring complex industrial items in Uganda doesn't have to mean managing dozens of unreliable middle-agents."
          />
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ADVANTAGES_LIST.map((advantage, index) => (
            <FadeInView key={advantage.id} delay={index * 0.08} className="flex">
              <article className="flex w-full flex-col items-start gap-4 rounded-[8px] bg-[var(--color-surface-tint-soft)] p-8 shadow-[var(--shadow-xs)]">
                <div className="flex size-[48px] items-center justify-center rounded-[4px] bg-[var(--color-primary)]">
                  <img
                    src={advantage.icon}
                    alt=""
                    width={advantage.iconWidth}
                    height={advantage.iconHeight}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-heading)]">
                  {advantage.title}
                </h3>
                <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-body)]">
                  {advantage.description}
                </p>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
