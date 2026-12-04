import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { HOME_CASE_STUDIES } from '../../constants/homeData';

export function CaseStudiesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="border-b border-[#e5e7eb] bg-[#f4f6fb] py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        {/* Section Header */}
        <FadeInView className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                Proven Project Impact
              </span>
            </div>
            <h2
              id="case-studies-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
            >
              Case Studies &amp; Delivery Highlights
            </h2>
            <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
              Representative software deployments, industrial supply chains, and turnkey
              engineering deliveries across Uganda and East Africa.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-[6px] border border-[#d1d5db] bg-white px-5 py-2.5 font-[var(--font-heading)] text-[14px] font-semibold text-[#161b2a] transition-colors hover:border-[#112587] hover:bg-[#112587] hover:text-white"
          >
            <span>Discuss Your Project</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </FadeInView>

        {/* 3-Column Overlapping Image + Floating Card Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {HOME_CASE_STUDIES.map((study, index) => (
            <FadeInView key={study.id} delay={index * 0.08} className="flex">
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="flex w-full"
              >
                <Link
                  to={study.href}
                  className="group flex w-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#112587]"
                >
                  {/* Top Photo Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#0f172a] shadow-sm">
                    <img
                      src={study.image}
                      alt={study.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-[var(--font-body)] text-[11px] font-bold tracking-[0.4px] text-[#112587] shadow-xs backdrop-blur-xs">
                      {study.sector}
                    </span>
                  </div>

                  {/* Overlapping Floating White Card */}
                  <div className="relative z-10 mx-3 -mt-10 flex flex-1 flex-col justify-between rounded-[14px] border border-[#e5e7eb] bg-white p-6 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.14)] transition-all duration-300 group-hover:border-[#112587]/40 group-hover:shadow-[0_22px_44px_-16px_rgba(17,37,135,0.2)] sm:mx-4">
                    <div>
                      <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1px] text-[#112587]">
                        {study.clientType}
                      </p>
                      <h3 className="mt-1.5 font-[var(--font-heading)] text-[18.5px] font-bold leading-[26px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                        {study.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 font-[var(--font-body)] text-[14px] leading-[22px] text-[#4b5563]">
                        {study.summary}
                      </p>

                      {study.outcomes[0] && (
                        <div className="mt-4 flex items-center gap-2 rounded-[8px] bg-[#f4f6fb] px-3 py-2">
                          <CheckCircle2
                            size={14}
                            aria-hidden="true"
                            className="shrink-0 text-[#1e8e5a]"
                          />
                          <span className="truncate font-[var(--font-body)] text-[12.5px] font-semibold text-[#161b2a]">
                            {study.outcomes[0]}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#f1f5f9] pt-4">
                      <span className="font-[var(--font-heading)] text-[13px] font-semibold text-[#112587]">
                        {study.ctaLabel}
                      </span>
                      <span className="inline-flex size-9 items-center justify-center rounded-full border border-[#112587]/30 text-[#112587] transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-[#112587] group-hover:bg-[#112587] group-hover:text-white">
                        <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
