import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroIndustrialImg from '../../assets/images/all images/hero-industrial.webp';
import corporateOrdersImg from '../../assets/images/all images/corporate-orders.webp';
import softwareItCardImg from '../../assets/images/software-it-card.jpg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { BUSINESS_AREAS } from '../../constants/homeData';

const AREA_IMAGES = [softwareItCardImg, heroIndustrialImg, corporateOrdersImg];

export function CoreBusinessAreasSection() {
  const prefersReducedMotion = useReducedMotion();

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
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group relative flex h-full w-full flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb]/80 bg-[#f4f5f7] shadow-[0_10px_30px_-12px_rgba(15,23,42,0.12)] transition-colors duration-300 hover:border-[#112587]/35 hover:bg-white hover:shadow-[0_24px_48px_-14px_rgba(17,37,135,0.2)]"
              >
                {/* Animated Top Accent Bar */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] via-[#e8c265] to-[#112587] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                {/* Top Rounded Image */}
                <div className="relative h-[195px] w-full overflow-hidden rounded-b-[12px] bg-[#e5e7eb] sm:h-[210px]">
                  <img
                    src={areaImage}
                    alt={area.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#112587]/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-[var(--font-heading)] text-[21px] font-bold leading-[28px] tracking-[-0.015em] text-[#161b2a] transition-colors duration-200 group-hover:text-[#112587]">
                      {area.title}
                    </h3>
                    <p className="mt-2.5 font-[var(--font-body)] text-[14.5px] leading-[22px] text-[#4b5563]">
                      {area.description}
                    </p>
                  </div>

                  {/* Bottom-Right Circular Arrow Button */}
                  <div className="mt-6 flex items-center justify-between">
                    <span className="font-[var(--font-heading)] text-[12px] font-semibold uppercase tracking-[0.8px] text-[#112587] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                      Explore Division
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex size-11 items-center justify-center rounded-full border border-[#112587]/35 text-[#112587] transition-all duration-300 group-hover:rotate-[-45deg] group-hover:border-[#112587] group-hover:bg-[#112587] group-hover:text-white group-hover:shadow-md"
                    >
                      <ArrowRight size={17} />
                    </span>
                  </div>
                </div>
              </motion.article>
            );

            return (
              <FadeInView key={area.id} delay={index * 0.06} className="flex">
                {area.href.startsWith('/') ? (
                  <Link
                    to={area.href}
                    className="flex w-full rounded-[14px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
                  >
                    {cardContent}
                  </Link>
                ) : (
                  <a
                    href={area.href}
                    className="flex w-full rounded-[14px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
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
