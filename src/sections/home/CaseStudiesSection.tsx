import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { HOME_CASE_STUDIES } from '../../constants/homeData';

export function CaseStudiesSection() {
  const leadStudy = HOME_CASE_STUDIES[0];
  const secondaryStudies = HOME_CASE_STUDIES.slice(1);

  if (!leadStudy) return null;

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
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
            className="inline-flex shrink-0 items-center gap-2 rounded-[6px] border border-[#d1d5db] bg-white px-5 py-2.5 font-[var(--font-heading)] text-[14px] font-semibold text-[#161b2a] transition-colors hover:border-[#112587] hover:text-[#112587]"
          >
            <span>Discuss Your Project</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </FadeInView>

        {/* Lead Featured Case Study (Asymmetric 12-Col Split) */}
        <FadeInView>
          <article className="group grid grid-cols-1 overflow-hidden rounded-[10px] border border-[#e5e7eb] bg-[#f8f9fb] shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-[#112587]/35 hover:shadow-[0_14px_28px_-10px_rgba(15,23,42,0.1)] lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-white lg:col-span-6 lg:aspect-auto lg:min-h-[340px]">
              <img
                src={leadStudy.image}
                alt={leadStudy.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-[var(--font-body)] text-[11px] font-bold tracking-[0.4px] text-[#112587] shadow-xs backdrop-blur-xs">
                {leadStudy.sector}
              </span>
            </div>

            <div className="flex flex-col justify-between bg-white p-7 sm:p-9 lg:col-span-6">
              <div>
                <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1px] text-[#112587]">
                  {leadStudy.clientType}
                </p>
                <h3 className="mt-2 font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[#161b2a] transition-colors group-hover:text-[#112587] sm:text-[25px]">
                  {leadStudy.title}
                </h3>
                <p className="mt-3 font-[var(--font-body)] text-[15px] leading-[25px] text-[#4b5563]">
                  {leadStudy.summary}
                </p>

                <ul className="mt-5 flex flex-col gap-2 border-t border-[#f1f5f9] pt-4">
                  {leadStudy.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-center gap-2 font-[var(--font-body)] text-[13.5px] font-semibold text-[#161b2a]"
                    >
                      <CheckCircle2
                        size={15}
                        aria-hidden="true"
                        className="shrink-0 text-[#1e8e5a]"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  to={leadStudy.href}
                  className="inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[14px] font-semibold text-[#112587] hover:underline"
                >
                  <span>{leadStudy.ctaLabel}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </FadeInView>

        {/* Secondary 2-Up Case Studies */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {secondaryStudies.map((study, index) => (
            <FadeInView key={study.id} delay={index * 0.08} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-[10px] border border-[#e5e7eb] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:shadow-[0_14px_28px_-10px_rgba(15,23,42,0.1)]">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f8f9fb]">
                  <img
                    src={study.image}
                    alt={study.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-[var(--font-body)] text-[11px] font-bold tracking-[0.4px] text-[#112587] shadow-xs backdrop-blur-xs">
                    {study.sector}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1px] text-[#112587]">
                      {study.clientType}
                    </p>
                    <h3 className="mt-1.5 font-[var(--font-heading)] text-[19px] font-bold leading-[27px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                      {study.title}
                    </h3>
                    <p className="mt-2 font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                      {study.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#f1f5f9] pt-4">
                    <ul className="mb-4 flex flex-col gap-1.5">
                      {study.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-center gap-2 font-[var(--font-body)] text-[13px] font-semibold text-[#161b2a]"
                        >
                          <CheckCircle2
                            size={14}
                            aria-hidden="true"
                            className="shrink-0 text-[#1e8e5a]"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={study.href}
                      className="inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[13.5px] font-semibold text-[#112587] hover:underline"
                    >
                      <span>{study.ctaLabel}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
