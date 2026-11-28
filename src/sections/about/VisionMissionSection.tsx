import { FadeInView } from '../../components/common/MotionPrimitives';
import { GUIDING_TENETS, STRATEGIC_OBJECTIVES } from '../../constants/aboutData';

export function VisionMissionSection() {
  return (
    <section
      id="vision-mission"
      aria-labelledby="vision-mission-heading"
      className="bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col items-center gap-8 px-4 sm:px-8">
        <FadeInView className="flex max-w-[768px] flex-col items-center text-center">
          <p className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
            GUIDING TENETS
          </p>
          <h2
            id="vision-mission-heading"
            className="pt-1 font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Vision, Mission &amp; Values
          </h2>
          <p className="pt-1 font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)]">
            Built on disciplined accountability, transparency, and a relentless commitment to our
            clients&rsquo; critical execution timelines.
          </p>
        </FadeInView>

        {/* 3 Tenet Cards */}
        <div className="grid w-full grid-cols-1 gap-6 pt-4 md:grid-cols-3">
          {GUIDING_TENETS.map((tenet, index) => (
            <FadeInView key={tenet.id} delay={index * 0.05} className="flex">
              <article className="flex w-full flex-col gap-4 rounded-[8px] bg-[var(--color-surface-tint-soft)] p-6 shadow-[var(--shadow-xs)]">
                <div className="flex size-[48px] items-center justify-center rounded-[8px] bg-[var(--color-accent-light)] shadow-[var(--shadow-xs)]">
                  <img
                    src={tenet.icon}
                    alt=""
                    width={tenet.iconWidth}
                    height={tenet.iconHeight}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-primary)]">
                    {tenet.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)]">
                    {tenet.quote}
                  </p>
                </div>
              </article>
            </FadeInView>
          ))}
        </div>

        {/* Corporate Strategic Objectives */}
        <FadeInView className="w-full rounded-[8px] bg-[var(--color-surface-tint)] p-6 sm:p-8">
          <h3 className="mb-4 font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-ink-dark)]">
            Corporate Strategic Objectives
          </h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STRATEGIC_OBJECTIVES.map((obj) => (
              <div key={obj.id} className="flex items-start gap-2.5">
                <div className="mt-0.5 flex size-[32px] shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-primary)]">
                  <img
                    src={obj.icon}
                    alt=""
                    width={obj.iconWidth}
                    height={obj.iconHeight}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h4 className="font-[var(--font-body)] text-[16px] font-bold leading-[24px] tracking-[0.16px] text-[var(--color-ink-dark)]">
                    {obj.title}
                  </h4>
                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    {obj.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
