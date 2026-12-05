import { Download } from 'lucide-react';
import brochureBadgeIcon from '../../assets/icons/autodesk/brochure-badge.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { OverlappingFeatureCard } from '../../components/common/OverlappingFeatureCard';
import { BROCHURES_LIST } from '../../constants/autodeskData';

export function BrochuresSection() {
  return (
    <section
      id="brochures"
      aria-labelledby="brochures-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-12 lg:py-16"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8 lg:gap-10">
        <FadeInView className="flex flex-col items-center border-b border-[#e5e7eb] pb-6 text-center">
          <div className="mx-auto flex max-w-[672px] flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#112587]">
                DOCUMENTATION &amp; SPECS
              </p>
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            </div>
            <h2
              id="brochures-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[#161b2a] sm:text-[34px] lg:text-[40px]"
            >
              Technical Brochures &amp; Product Guides
            </h2>
            <p className="font-[var(--font-body)] text-[14.5px] font-normal leading-[24px] text-[#4b5563] sm:text-[16px] sm:leading-[27px]">
              Download comprehensive software sheets, system requirement matrices, and
              collection summaries.
            </p>

            <div className="mt-2 inline-flex shrink-0 items-center gap-2 rounded-[6px] border border-[#e5e7eb] bg-white px-3.5 py-2 shadow-xs">
              <img
                src={brochureBadgeIcon}
                alt=""
                width={15}
                height={15}
                aria-hidden="true"
              />
              <span className="font-[var(--font-body)] text-[13.5px] font-medium leading-[20px] text-[#4b5563]">
                Official 2024 Release PDFs
              </span>
            </div>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BROCHURES_LIST.map((brochure, index) => (
            <FadeInView key={brochure.id} delay={index * 0.06} className="flex">
              <OverlappingFeatureCard
                image={brochure.image}
                imageAlt={brochure.imageAlt}
                badge={brochure.badgeText}
                badgeClassName={`text-white ${brochure.badgeBgClass}`}
                title={brochure.title}
                description={brochure.description}
                ctaLabel="Download (PDF)"
                ctaIcon={<Download size={14} aria-hidden="true" />}
                href="#autodesk-quote-form"
              />
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
