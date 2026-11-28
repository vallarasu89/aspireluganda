import { FadeInView } from '../../components/common/MotionPrimitives';
import { TECH_INDUSTRY_ITEMS } from '../../constants/technologyData';

export function TechIndustriesSection() {
  return (
    <section
      aria-labelledby="tech-industries-heading"
      className="bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start">
          <p className="pb-1 font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-electric)]">
            DOMAIN SPECIALIZATION
          </p>
          <h2
            id="tech-industries-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Industries Served Across Uganda
          </h2>
          <p className="mt-1 max-w-[672px] font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Targeted technology infrastructure designed to meet sector-specific compliance,
            performance benchmarks, and procurement regulations.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TECH_INDUSTRY_ITEMS.map((item, index) => (
            <FadeInView key={item.id} delay={index * 0.04} className="flex">
              <article className="flex w-full flex-col justify-between rounded-[8px] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-xs)] transition-shadow duration-200 hover:shadow-[var(--shadow-md)]">
                <div className="flex flex-col gap-1">
                  <div className="flex size-[40px] items-center justify-center rounded-[4px] bg-[var(--color-surface-tint)]">
                    <img
                      src={item.icon}
                      alt=""
                      width={item.iconWidth}
                      height={item.iconHeight}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                  </div>
                  <h3 className="pt-1 font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-ink-dark)]">
                    {item.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>

                <a
                  href="#tech-quote"
                  className="mt-4 pt-1 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-electric)] transition-opacity hover:opacity-80"
                >
                  Explore Solutions →
                </a>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
