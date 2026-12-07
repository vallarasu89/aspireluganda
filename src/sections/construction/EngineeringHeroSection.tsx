import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ShieldCheck } from 'lucide-react';
import engineeringHeroBg from '../../assets/images/engneering/engineering-hero-bg.jpg';
import { Button } from '../../components/ui/Button';

export function EngineeringHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="engineering-hero-heading"
      className="relative flex h-[100svh] min-h-[480px] w-full flex-col justify-end overflow-hidden bg-[#0f172a] text-white"
    >
      {/* Full-Bleed Hero Image */}
      <motion.img
        src={engineeringHeroBg}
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

      {/* Balanced Readability Scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0f172a]/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/25 to-[#0f172a]/55"
      />

      {/* Centered Hero Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[var(--container-width)] px-4 pb-16 pt-24 sm:px-8 lg:pb-20 lg:pt-28">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex max-w-[760px] flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2.5 rounded-[4px] border border-white/20 bg-[#0f172a]/55 px-3 py-1 backdrop-blur-sm">
            <span aria-hidden="true" className="h-[2px] w-5 bg-[#e8c265]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              UGANDA &amp; EAST AFRICA INFRASTRUCTURE PROCUREMENT
            </span>
          </div>

          <h1
            id="engineering-hero-heading"
            className="mt-4 font-[var(--font-heading)] text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-white drop-shadow-sm sm:text-[42px] lg:text-[48px]"
          >
            Engineering &amp; Construction
          </h1>

          <p className="mt-3.5 max-w-[650px] font-[var(--font-body)] text-[15.5px] leading-[24px] text-[#f1f5f9] drop-shadow-xs sm:text-[16.5px] sm:leading-[26px]">
            Civil and structural engineers, architects, contractors, consultancies and infrastructure
            project teams rely on Aspirel for Autodesk and CADGlobal software, Topcon surveying
            equipment, PPE and construction supplies such as road signage, bitumen, gabions and
            guardrails, with support from one partner.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Button href="#boq-fast-track" variant="accent" shape="pill">
              <span>Request a project quote</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>

            <Button href="#clients" variant="glass" shape="pill">
              <span>See our clients</span>
              <ArrowDown size={16} aria-hidden="true" />
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Verification Bar */}
      <div className="relative z-20 mx-auto w-full max-w-[var(--container-width)] px-4 pb-6 sm:px-8 lg:pb-8">
        <div className="flex flex-col items-center justify-center gap-4 border-t border-white/20 pt-4 sm:flex-row">
          <div className="flex items-center gap-2 text-[13px] font-medium text-[#e2e8f0]">
            <ShieldCheck size={16} aria-hidden="true" className="shrink-0 text-[#e8c265]" />
            <span>Authorized Autodesk Partner · Topcon Geomatics · UNRA-Compliant Civil Supply</span>
          </div>
        </div>
      </div>
    </section>
  );
}
