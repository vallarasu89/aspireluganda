import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { OverlappingFeatureCard } from '../../components/common/OverlappingFeatureCard';
import { HOME_CASE_STUDIES } from '../../constants/homeData';

export function CaseStudiesSection() {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="border-b border-[#e5e7eb] bg-[#f4f6fb] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-10 px-4 sm:px-8 lg:gap-12">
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
              className="mt-2.5 font-[var(--font-heading)] text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
            >
              Case Studies &amp; Delivery Highlights
            </h2>
            <p className="mt-3 font-[var(--font-body)] text-[15.5px] leading-[26px] text-[#4b5563] sm:text-[16px] sm:leading-[27px]">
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

        {/* Responsive 1 -> 2 -> 3 Column Reusable Overlapping Card Grid */}
        <div className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {HOME_CASE_STUDIES.map((study, index) => (
            <FadeInView
              key={study.id}
              delay={index * 0.08}
              className={`flex ${index === HOME_CASE_STUDIES.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <OverlappingFeatureCard
                image={study.image}
                imageAlt={study.imageAlt}
                badge={study.sector}
                eyebrow={study.clientType}
                title={study.title}
                description={study.summary}
                highlight={study.outcomes[0]}
                ctaLabel={study.ctaLabel}
                to={study.href}
              />
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
