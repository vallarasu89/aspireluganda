import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, ShieldCheck } from 'lucide-react';
import whoWeAreBg from '../../assets/images/who-we-are.jpg';

export function AboutHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="about-hero-heading"
      className="relative flex h-[100svh] min-h-[480px] w-full flex-col justify-end overflow-hidden bg-[#0f172a] text-white"
    >
      {/* Full-Bleed Single Hero Image */}
      <motion.img
        src={whoWeAreBg}
        alt=""
        width={1280}
        height={720}
        aria-hidden="true"
        fetchPriority="high"
        initial={prefersReducedMotion ? false : { scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Readability Scrims (matching Home HeroSection) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0f172a]/85 via-[#0f172a]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0f172a]/75 to-transparent"
      />

      {/* Hero Text Content */}
      <div className="relative z-10 my-auto mx-auto w-full max-w-[var(--container-width)] px-4 pb-16 pt-24 sm:px-8 lg:pb-20 lg:pt-28">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex max-w-[660px] flex-col items-start"
        >
          <div className="inline-flex items-center gap-2.5 rounded-[4px] border border-white/20 bg-[#0f172a]/55 px-3 py-1 backdrop-blur-sm">
            <span aria-hidden="true" className="h-[2px] w-5 bg-[#e8c265]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              UGANDAN LICENSED ENTERPRISE • INC. NO. 96353
            </span>
          </div>

          <h1
            id="about-hero-heading"
            className="mt-3.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.14] tracking-[-0.025em] text-white drop-shadow-sm sm:text-[40px] lg:text-[46px]"
          >
            About Aspirel Uganda Limited
          </h1>

          <p className="mt-3 max-w-[560px] font-[var(--font-body)] text-[15.5px] leading-[24px] text-[#f1f5f9] drop-shadow-xs sm:text-[16.5px] sm:leading-[26px]">
            Software, industrial supplies and corporate procurement for organisations across Uganda
            and East Africa, delivered by a team that knows both the technology and the job site.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <a
              href="#talk-to-us"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-[#e8c265] px-6 font-[var(--font-heading)] text-[15px] font-semibold text-[#161b2a] shadow-md transition-colors hover:bg-[#dfb54d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c265]"
            >
              <span>Talk to our team</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>

            <a
              href="#company-details"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border border-white/40 bg-[#0f172a]/45 px-6 font-[var(--font-heading)] text-[15px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Download size={16} aria-hidden="true" />
              <span>Company Profile</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Verification Bar */}
      <div className="relative z-20 mx-auto w-full max-w-[var(--container-width)] px-4 pb-6 sm:px-8 lg:pb-8">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/20 pt-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-[13px] font-medium text-[#e2e8f0]">
            <ShieldCheck size={16} aria-hidden="true" className="shrink-0 text-[#e8c265]" />
            <span>PPDA Registered · URA Tax Compliant · Inc. No. 96353 · Kampala HQ</span>
          </div>
        </div>
      </div>
    </section>
  );
}
