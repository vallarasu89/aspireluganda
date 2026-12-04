import { motion, useReducedMotion } from 'framer-motion';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { PROCESS_STEPS } from '../../constants/homeData';

export function HowWeWorkSection() {
  const prefersReducedMotion = useReducedMotion();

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

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, index) => (
            <FadeInView key={item.step} delay={index * 0.08} className="flex">
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group relative flex w-full flex-col overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fb] p-6 transition-colors duration-300 hover:border-[#112587]/40 hover:bg-white hover:shadow-[0_18px_36px_-14px_rgba(17,37,135,0.16)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-[#112587] font-[var(--font-heading)] text-[14px] font-bold text-white ring-4 ring-[#eaedff] transition-transform duration-300 group-hover:scale-110 group-hover:ring-[#e8c265]/40">
                    {item.step}
                  </span>
                  <span
                    className="h-[2px] flex-1 bg-gradient-to-r from-[#112587]/35 to-transparent transition-all duration-300 group-hover:from-[#112587]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-5 font-[var(--font-heading)] text-[19px] font-bold leading-[27px] text-[#161b2a] transition-colors duration-200 group-hover:text-[#112587]">
                  {item.title}
                </h3>
                <p className="mt-2 font-[var(--font-body)] text-[14.5px] leading-[24px] text-[#4b5563]">
                  {item.description}
                </p>
              </motion.article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
