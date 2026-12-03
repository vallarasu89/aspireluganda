<<<<<<< HEAD
=======
import { ArrowRight } from 'lucide-react';
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0
import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { INDUSTRIES_LIST } from '../../constants/homeData';

const INDUSTRY_ROUTE_MAP: Record<string, string> = {
  'engineering-construction': '/construction-infrastructure',
  'government-public-sector': '/corporate-procurement',
  'manufacturing-assembly': '/industrial-supplies',
  'corporate-ngo': '/office-home-event',
  'oil-gas-energy': '/security-communications',
  'importers-traders': '/corporate-procurement',
};

export function IndustriesSection() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-4 border-b border-[#e5e7eb] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-[672px]">
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              Sectors We Serve
            </p>
            <h2
              id="industries-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
            >
              Built for High-Stakes Institutional Demands
            </h2>
            <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
              Supplying mission-critical goods and engineering software across East Africa&apos;s
              economic backbone.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 font-[var(--font-heading)] text-[14px] font-semibold text-[#112587] hover:underline"
          >
            <span>Discuss Sector Requirements</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </FadeInView>

<<<<<<< HEAD
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES_LIST.map((industry, index) => {
            const isEng = industry.id === 'engineering-construction';
            const cardContent = (
              <article className="group relative h-[288px] w-full overflow-hidden rounded-[8px] shadow-[var(--shadow-md)]">
                <img
                  src={industry.image}
                  alt={industry.imageAlt}
                  width={389}
                  height={288}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(0deg, rgba(17, 37, 135, 0.95) 0%, rgba(17, 37, 135, 0.6) 50%, rgba(17, 37, 135, 0) 100%)',
                  }}
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-white)]">
                    {industry.title}
                  </h3>
                  <p className="mt-1 font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-on-dark)]">
                    {industry.description}
                  </p>
                </div>
              </article>
            );

            return (
              <FadeInView key={industry.id} delay={index * 0.05}>
                {isEng ? (
                  <Link to="/engineering-construction" className="block focus:outline-none">
                    {cardContent}
                  </Link>
                ) : (
                  cardContent
                )}
=======
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-2">
          {INDUSTRIES_LIST.map((industry, index) => {
            const href = INDUSTRY_ROUTE_MAP[industry.id] ?? '/corporate-procurement';
            return (
              <FadeInView key={industry.id} delay={index * 0.04}>
                <Link
                  to={href}
                  className="group flex flex-col gap-4 border-b border-[#e5e7eb] pb-8 transition-colors hover:border-[#112587] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587] sm:flex-row sm:items-center sm:gap-6"
                >
                  <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[6px] border border-[#e5e7eb] bg-[#f8f9fb] sm:w-40">
                    <img
                      src={industry.image}
                      alt={industry.imageAlt}
                      width={160}
                      height={120}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                        {industry.title}
                      </h3>
                      <p className="mt-1.5 font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                        {industry.description}
                      </p>
                    </div>

                    <span className="mt-3 inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[13px] font-semibold text-[#112587]">
                      <span>Explore sector solutions</span>
                      <ArrowRight
                        size={13}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
