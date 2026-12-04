import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import collaborationImg from '../../assets/images/about/our-story-collaboration.jpg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { ADVANTAGES_LIST } from '../../constants/homeData';

export function WhyAspirelSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-aspirel"
      aria-labelledby="why-aspirel-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <FadeInView className="flex flex-col items-start lg:col-span-5">
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              The Aspirel Advantage
            </p>
            <h2
              id="why-aspirel-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
            >
              Why Leading Organisations Consolidate With Us
            </h2>
            <p className="mt-3.5 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
              Procuring complex industrial items in Uganda doesn&apos;t have to mean managing
              dozens of unreliable middle-agents.
            </p>

            <div className="group mt-6 aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[#e5e7eb] bg-[#f8f9fb] shadow-sm">
              <img
                src={collaborationImg}
                alt="Aspirel Uganda technical and procurement specialists collaborating"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>

            <Link
              to="/contact"
              className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border border-[#d1d5db] bg-white px-5 font-[var(--font-heading)] text-[14px] font-semibold text-[#161b2a] transition-all duration-200 hover:border-[#112587] hover:bg-[#112587] hover:text-white"
            >
              <span>Speak With Our Desk</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </FadeInView>

          <div className="flex flex-col gap-4 lg:col-span-7">
            {ADVANTAGES_LIST.map((advantage, index) => (
              <FadeInView key={advantage.id} delay={index * 0.08}>
                <motion.article
                  whileHover={prefersReducedMotion ? undefined : { x: 6, y: -2 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="group relative overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fb] p-6 transition-colors duration-300 hover:border-[#112587]/40 hover:bg-white hover:shadow-[0_18px_36px_-14px_rgba(17,37,135,0.16)] sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-gradient-to-b from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-y-100"
                  />
                  <div className="flex items-start gap-5">
                    <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-[8px] bg-white font-[var(--font-heading)] text-[14px] font-bold text-[#112587] shadow-xs ring-1 ring-[#e5e7eb] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#112587] group-hover:text-white group-hover:ring-[#112587]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-[var(--font-heading)] text-[19px] font-bold leading-[27px] text-[#161b2a] transition-colors duration-200 group-hover:text-[#112587]">
                        {advantage.title}
                      </h3>
                      <p className="mt-1.5 font-[var(--font-body)] text-[15px] leading-[25px] text-[#4b5563]">
                        {advantage.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              </FadeInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
