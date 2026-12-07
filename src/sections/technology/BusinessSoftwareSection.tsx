import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import bizCheckIcon from '../../assets/icons/technology/biz-check.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { BUSINESS_SOFTWARE_ITEMS } from '../../constants/technologyData';

export function BusinessSoftwareSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="business-software"
      aria-labelledby="business-software-heading"
      className="scroll-mt-36 border-b border-[#e5e7eb] bg-[#f8f9fb] py-8 lg:py-10"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-5 px-4 sm:px-8 lg:gap-6">
        <FadeInView className="flex flex-col items-center border-b border-[#e5e7eb] pb-5 text-center">
          <div className="mx-auto flex max-w-[680px] flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#112587]">
                PRODUCTIVITY &amp; CORE INFRASTRUCTURE
              </p>
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            </div>
            <h2
              id="business-software-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[#161b2a] sm:text-[34px] lg:text-[40px]"
            >
              Business Software
            </h2>
            <p className="font-[var(--font-body)] text-[14.5px] leading-[24px] text-[#4b5563] sm:text-[16px] sm:leading-[27px]">
              Authorized enterprise licenses, CSP cloud agreements, and volume licensing structures
              tailored for ministries, corporate groups, and NGOs in Uganda.
            </p>
          </div>
        </FadeInView>

        {/* 3-Column Clean Enterprise Pillar Cards */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BUSINESS_SOFTWARE_ITEMS.map((item, index) => (
            <FadeInView
              key={item.id}
              delay={index * 0.06}
              className={`flex ${index === BUSINESS_SOFTWARE_ITEMS.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group relative flex w-full flex-col justify-between overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white p-5 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]"
              >
                {/* Top Accent Reveal Rule */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <div>
                  {/* Side-by-Side Icon + Title Header */}
                  <div className="flex items-center gap-3.5 border-b border-[#e5e7eb] pb-3.5">
                    <div
                      className={`flex size-11 shrink-0 items-center justify-center rounded-[12px] border bg-white shadow-xs transition-transform duration-300 group-hover:scale-105 ${item.iconWrapperClasses}`}
                    >
                      <img
                        src={item.icon}
                        alt=""
                        width={28}
                        height={28}
                        aria-hidden="true"
                        className="size-full object-contain"
                      />
                    </div>
                    <h3 className="font-[var(--font-heading)] text-[19px] font-bold leading-[25px] text-[#161b2a] transition-colors group-hover:text-[#112587] sm:text-[21px] sm:leading-[27px]">
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mt-3 font-[var(--font-body)] text-[14.5px] leading-[22px] text-[#4b5563]">
                    {item.description}
                  </p>

                  {/* Divided Feature Checklist */}
                  <ul className="mt-3 divide-y divide-[#e5e7eb]/70 border-y border-[#e5e7eb]/70">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5 py-2">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-white shadow-2xs ring-1 ring-[#e5e7eb]">
                          <img
                            src={bizCheckIcon}
                            alt=""
                            width={10.87}
                            height={8.02}
                            aria-hidden="true"
                            className="shrink-0"
                          />
                        </span>
                        <span className="font-[var(--font-body)] text-[13.5px] font-medium leading-[20px] text-[#161b2a]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Action Link */}
                <a
                  href="#tech-quote"
                  className="mt-4 inline-flex items-center justify-between gap-3 pt-0.5 font-[var(--font-heading)] text-[13.5px] font-semibold leading-[20px] text-[#112587]"
                >
                  <span className="transition-colors group-hover:text-[#0d1d6b]">
                    {item.ctaLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-[#112587]/25 bg-white text-[#112587] transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[#112587] group-hover:bg-[#112587] group-hover:text-white"
                  >
                    <ArrowRight size={14} />
                  </span>
                </a>
              </motion.article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
