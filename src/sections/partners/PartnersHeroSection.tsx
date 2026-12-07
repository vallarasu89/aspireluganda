import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, FileText, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import partnersHeroBg from '../../assets/images/hero-autodesk-architect.jpg';

export function PartnersHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="partners-hero-heading"
      className="relative flex h-[100svh] min-h-[480px] w-full flex-col justify-end overflow-hidden bg-[#0f172a] text-white"
    >
      {/* Full-Bleed Single Hero Image */}
      <motion.img
        src={partnersHeroBg}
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

      {/* Readability Scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0f172a]/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/25 to-[#0f172a]/55"
      />

      {/* Hero Text Content */}
      <div className="relative z-10 my-auto mx-auto w-full max-w-[var(--container-width)] px-4 pb-16 pt-24 sm:px-8 lg:pb-20 lg:pt-28">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex max-w-[740px] flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2.5 rounded-[4px] border border-white/20 bg-[#0f172a]/55 px-3 py-1 backdrop-blur-sm">
            <span aria-hidden="true" className="h-[2px] w-5 bg-[#e8c265]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              AUTHORIZED ALLIANCES • GLOBAL OEM NETWORK
            </span>
          </div>

          <h1
            id="partners-hero-heading"
            className="mt-3.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.14] tracking-[-0.025em] text-white drop-shadow-sm sm:text-[40px] lg:text-[46px]"
          >
            Our Business Partners
          </h1>

          <p className="mt-3 max-w-[620px] font-[var(--font-body)] text-[15.5px] leading-[24px] text-[#f1f5f9] drop-shadow-xs sm:text-[16.5px] sm:leading-[26px]">
            Connecting Uganda and East Africa with leading global technology, industrial,
            electrical, water treatment, and engineering brands — backed by genuine manufacturer
            warranties and direct technical support.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#partner-directory"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#e8c265] px-6 font-[var(--font-heading)] text-[15px] font-semibold text-[#161b2a] shadow-md transition-colors hover:bg-[#dfb54d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c265]"
            >
              <span>Explore Partner Brands</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>

            <Link
              to="/request-quote"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/40 bg-[#0f172a]/45 px-6 font-[var(--font-heading)] text-[15px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <FileText size={16} aria-hidden="true" />
              <span>Request a Partner Quote</span>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom Verification Bar */}
      <div className="relative z-20 mx-auto w-full max-w-[var(--container-width)] px-4 pb-6 sm:px-8 lg:pb-8">
        <div className="flex flex-col items-center justify-center gap-4 border-t border-white/20 pt-4 sm:flex-row">
          <div className="flex items-center gap-2 text-[13px] font-medium text-[#e2e8f0]">
            <ShieldCheck size={16} aria-hidden="true" className="shrink-0 text-[#e8c265]" />
            <span>Authorized OEM Channels · Manufacturer Warranties · Direct Supply · Kampala HQ</span>
          </div>
        </div>
      </div>
    </section>
  );
}
