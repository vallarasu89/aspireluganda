import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { TECH_INDUSTRY_ITEMS } from '../../constants/technologyData';

export function TechIndustriesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="tech-industries-heading"
      className="border-b border-[#e5e7eb] bg-white py-8 lg:py-10"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-5 px-4 sm:px-8 lg:gap-6">
        <FadeInView className="flex flex-col items-center border-b border-[#e5e7eb] pb-5 text-center">
          <div className="mx-auto flex max-w-[680px] flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#112587]">
                DOMAIN SPECIALIZATION
              </p>
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            </div>
            <h2
              id="tech-industries-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[#161b2a] sm:text-[34px] lg:text-[40px]"
            >
              Industries Served Across Uganda
            </h2>
            <p className="font-[var(--font-body)] text-[14.5px] leading-[24px] text-[#4b5563] sm:text-[16px] sm:leading-[27px]">
              Targeted technology infrastructure designed to meet sector-specific compliance,
              performance benchmarks, and procurement regulations.
            </p>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TECH_INDUSTRY_ITEMS.map((item, index) => (
            <FadeInView
              key={item.id}
              delay={index * 0.04}
              className={`flex ${index === TECH_INDUSTRY_ITEMS.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group relative flex w-full flex-col justify-between overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white p-5 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <div className="flex flex-col gap-1.5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 transition-colors duration-300 group-hover:bg-[#112587]">
                    <img
                      src={item.icon}
                      alt=""
                      width={item.iconWidth}
                      height={item.iconHeight}
                      aria-hidden="true"
                      className="shrink-0 transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                    />
                  </div>
                  <h3 className="pt-1.5 font-[var(--font-heading)] text-[17px] font-bold leading-[24px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                    {item.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#4b5563]">
                    {item.description}
                  </p>
                </div>

                <a
                  href="#tech-quote"
                  className="mt-4 inline-flex items-center gap-1.5 border-t border-[#e5e7eb] pt-3 font-[var(--font-heading)] text-[12.5px] font-semibold leading-[18px] text-[#112587] transition-colors group-hover:text-[#0d1d6b]"
                >
                  <span>Explore Solutions</span>
                  <ArrowRight
                    size={13}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </a>
              </motion.article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
