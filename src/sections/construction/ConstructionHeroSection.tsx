import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, FileUp, ShieldCheck } from 'lucide-react';
import heroHighwayImg from '../../assets/images/construction/hero-highway.jpg';
import { Button } from '../../components/ui/Button';

export function ConstructionHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="construction-hero-heading"
      className="relative flex h-[100svh] min-h-[480px] w-full flex-col justify-end overflow-hidden bg-[#0f172a] text-white"
    >
      {/* Full-Bleed Single Hero Image (matching Home & About Hero) */}
      <motion.img
        src={heroHighwayImg}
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0f172a]/88 via-[#0f172a]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0f172a]/75 to-transparent"
      />

      {/* Hero Text Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[var(--container-width)] px-4 pb-16 pt-24 sm:px-8 lg:pb-20 lg:pt-28">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex max-w-[680px] flex-col items-start"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#0f172a]/55 px-4 py-1.5 backdrop-blur-md">
            <span aria-hidden="true" className="h-[2px] w-5 bg-[#e8c265]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              INSTITUTIONAL CIVIL PROCUREMENT · EAST AFRICA
            </span>
          </div>

          <h1
            id="construction-hero-heading"
            className="mt-4 font-[var(--font-heading)] text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-white drop-shadow-sm sm:text-[42px] lg:text-[48px]"
          >
            Construction &amp; Infrastructure Supplies
          </h1>

          <p className="mt-3.5 max-w-[590px] font-[var(--font-body)] text-[15.5px] leading-[24px] text-[#f1f5f9] drop-shadow-xs sm:text-[16.5px] sm:leading-[26px]">
            Road and infrastructure projects need dependable materials on time. Aspirel supplies
            road signage, bitumen, gabion boxes and mattresses, guardrails, water and engineering
            equipment, and construction surveying equipment to contractors and public authorities.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Button href="#project-supply" variant="accent" shape="pill">
              <span>Request a project quote</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>

            <Button href="#project-supply" variant="glass" shape="pill">
              <FileUp size={16} aria-hidden="true" />
              <span>Upload your BOQ</span>
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Verification Bar */}
      <div className="relative z-20 mx-auto w-full max-w-[var(--container-width)] px-4 pb-6 sm:px-8 lg:pb-8">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/20 pt-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-[13px] font-medium text-[#e2e8f0]">
            <ShieldCheck size={16} aria-hidden="true" className="shrink-0 text-[#e8c265]" />
            <span>UNRA &amp; EAC Compliant · Direct Upcountry Site Haulage · Kampala HQ</span>
          </div>
        </div>
      </div>
    </section>
  );
}
