import { FadeInView } from '../../components/common/MotionPrimitives';
import { PROCESS_STEPS } from '../../constants/homeData';

export function HowWeWorkSection() {
  return (
    <section
      id="how-we-work"
      aria-labelledby="how-we-work-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="max-w-[672px]">
          <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
            Seamless Fulfilment
          </p>
          <h2
            id="how-we-work-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            How We Work
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            A proven four-stage execution methodology designed for corporate audit readiness.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-8 border-t border-[#e5e7eb] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, index) => (
            <FadeInView key={item.step} delay={index * 0.06}>
              <article className="relative flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#112587] font-[var(--font-heading)] text-[13px] font-bold text-white">
                    {item.step}
                  </span>
                  <span className="h-px flex-1 bg-[#e5e7eb]" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-[var(--font-heading)] text-[19px] font-bold leading-[27px] text-[#161b2a]">
                  {item.title}
                </h3>
                <p className="mt-2 font-[var(--font-body)] text-[14.5px] leading-[24px] text-[#4b5563]">
                  {item.description}
                </p>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
