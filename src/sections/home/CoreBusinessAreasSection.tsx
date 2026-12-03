import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroIndustrialImg from '../../assets/images/industrial/hero-industrial.png';
import corporateOrdersImg from '../../assets/images/office/corporate-orders.png';
import sourceTechnologyImg from '../../assets/images/procurement/source-technology.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { BUSINESS_AREAS } from '../../constants/homeData';

const AREA_IMAGES = [sourceTechnologyImg, heroIndustrialImg, corporateOrdersImg];

export function CoreBusinessAreasSection() {
  return (
    <section
      id="what-we-do"
      aria-labelledby="core-business-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[672px]">
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              Operational Core
            </p>
            <h2
              id="core-business-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
            >
              Comprehensive B2B Supply Ecosystem
            </h2>
            <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
              Three integrated divisions configured to serve corporate tenders, civil
              infrastructure, and specialized technical operations.
            </p>
          </div>

          <Link
            to="/corporate-procurement"
            className="inline-flex shrink-0 items-center gap-2 font-[var(--font-heading)] text-[14px] font-semibold text-[#112587] hover:underline"
          >
            <span>Procurement Overview</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {BUSINESS_AREAS.map((area, index) => {
            const areaImage = AREA_IMAGES[index % AREA_IMAGES.length];
            const cardContent = (
              <article className="group relative h-[380px] w-full overflow-hidden rounded-[10px] bg-[#0f172a] sm:h-[420px]">
                <img
                  src={areaImage}
                  alt={area.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />

                {/* Neutral Dark Bottom Scrim for Crisp Readability */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/35 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 sm:p-7">
                  <h3 className="font-[var(--font-heading)] text-[22px] font-bold leading-[28px] tracking-[-0.015em] text-white">
                    {area.title}
                  </h3>
                  <p className="line-clamp-3 font-[var(--font-body)] text-[14px] leading-[21px] text-[#e2e8f0]">
                    {area.description}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[13px] font-semibold text-[#e8c265] opacity-90 transition-all group-hover:translate-x-0.5 group-hover:opacity-100">
                    <span>Explore division</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </article>
            );

            return (
              <FadeInView key={area.id} delay={index * 0.06} className="flex">
                {area.href.startsWith('/') ? (
                  <Link
                    to={area.href}
                    className="block w-full rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
                  >
                    {cardContent}
                  </Link>
                ) : (
                  <a
                    href={area.href}
                    className="block w-full rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
                  >
                    {cardContent}
                  </a>
                )}
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
