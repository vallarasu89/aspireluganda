<<<<<<< HEAD
<<<<<<< HEAD
=======
import { ArrowRight } from 'lucide-react';
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0
=======
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
>>>>>>> 8d9032dd1d18f68e12edd8dc27aea7d324545f3a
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
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-10 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-[672px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                Sectors We Serve
              </p>
            </div>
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
            className="inline-flex shrink-0 items-center gap-2 rounded-[6px] border border-[#d1d5db] bg-white px-5 py-2.5 font-[var(--font-heading)] text-[13.5px] font-semibold text-[#161b2a] transition-colors hover:border-[#112587] hover:text-[#112587]"
          >
            <span>Discuss Sector Requirements</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </FadeInView>

<<<<<<< HEAD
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
=======
        {/* Desktop Expanding Horizontal Accordion Showcase */}
        <FadeInView className="hidden h-[460px] w-full gap-3 lg:flex">
          {INDUSTRIES_LIST.map((industry, index) => {
            const isActive = index === activeIndex;
            const href = INDUSTRY_ROUTE_MAP[industry.id] ?? '/corporate-procurement';

            return (
              <div
                key={industry.id}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                aria-expanded={isActive}
                className={`group relative cursor-pointer overflow-hidden rounded-[14px] bg-[#0f172a] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587] ${isActive ? 'flex-[3.4] shadow-2xl' : 'flex-[0.75] hover:flex-[0.95]'
                  }`}
              >
                <img
                  src={industry.image}
                  alt={industry.imageAlt}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-all duration-700 ease-out ${isActive
                    ? 'scale-100 opacity-100'
                    : 'scale-110 opacity-45 grayscale-[30%] group-hover:opacity-65'
                    }`}
                />

                {/* Gradient Overlay */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${isActive
                    ? 'bg-gradient-to-t from-[#091235]/95 via-[#091235]/45 to-transparent'
                    : 'bg-[#091235]/65'
                    }`}
                />

                {/* Top Index Badge */}
                <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
                  <span
                    className={`inline-flex size-8 items-center justify-center rounded-full font-[var(--font-heading)] text-[12px] font-bold transition-colors duration-300 ${isActive
                      ? 'bg-[#e8c265] text-[#161b2a]'
                      : 'bg-white/15 text-white backdrop-blur-xs'
                      }`}
                  >
                    0{index + 1}
                  </span>
                </div>

                {/* Collapsed Vertical Title */}
                {!isActive && (
                  <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center px-2">
                    <span
                      style={{ writingMode: 'vertical-rl' }}
                      className="rotate-180 whitespace-nowrap font-[var(--font-heading)] text-[15px] font-semibold tracking-[0.4px] text-white/90"
                    >
                      {industry.title}
                    </span>
                  </div>
                )}

                {/* Expanded Content Panel */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                      transition={{ duration: 0.35, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-start p-7 xl:p-8"
                    >
                      <h3 className="font-[var(--font-heading)] text-[24px] font-bold leading-[30px] text-white xl:text-[26px]">
                        {industry.title}
                      </h3>
                      <p className="mt-2 max-w-[460px] font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#e2e8f0]">
                        {industry.description}
                      </p>
                      <Link
                        to={href}
                        onClick={(e) => e.stopPropagation()}
                        className="mt-5 inline-flex items-center gap-2 rounded-[6px] bg-[#e8c265] px-5 py-2.5 font-[var(--font-heading)] text-[13.5px] font-semibold text-[#161b2a] shadow-md transition-colors hover:bg-[#dfb54d]"
                      >
                        <span>Explore Sector Solutions</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </FadeInView>

        {/* Mobile / Tablet Stacked Interactive Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
>>>>>>> 8d9032dd1d18f68e12edd8dc27aea7d324545f3a
          {INDUSTRIES_LIST.map((industry, index) => {
            const href = INDUSTRY_ROUTE_MAP[industry.id] ?? '/corporate-procurement';
            return (
              <FadeInView key={industry.id} delay={index * 0.05}>
                <Link
                  to={href}
                  className="group relative flex h-[280px] flex-col justify-end overflow-hidden rounded-[12px] bg-[#0f172a] p-6 text-white shadow-md"
                >
                  <img
                    src={industry.image}
                    alt={industry.imageAlt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#091235]/95 via-[#091235]/50 to-transparent"
                  />
                  <div className="relative z-10">
                    <span className="inline-flex rounded-[4px] bg-[#e8c265] px-2 py-0.5 font-[var(--font-heading)] text-[10.5px] font-bold text-[#161b2a]">
                      0{index + 1}
                    </span>
                    <h3 className="mt-2 font-[var(--font-heading)] text-[19px] font-bold leading-[25px]">
                      {industry.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 font-[var(--font-body)] text-[13.5px] leading-[20px] text-[#e2e8f0]">
                      {industry.description}
                    </p>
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
