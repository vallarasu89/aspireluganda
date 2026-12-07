import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, FileDown, ShieldCheck } from 'lucide-react';
import heroOilGasImg from '../../assets/images/oil-gas-energy/hero-oil-gas.png';
import { Button } from '../../components/ui/Button';

export function OilGasHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="oil-gas-hero-heading"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#0f172a] text-white"
    >
      {/* Full-Bleed Hero Image */}
      <motion.img
        src={heroOilGasImg}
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
      <div className="relative z-10 mx-auto my-auto w-full max-w-[var(--container-width)] px-4 pb-12 pt-32 sm:px-8 sm:pt-36 lg:pb-16 lg:pt-40">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex max-w-[780px] flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2.5 rounded-[4px] border border-white/20 bg-[#0f172a]/55 px-3 py-1 backdrop-blur-sm">
            <span aria-hidden="true" className="h-[2px] w-5 bg-[#e8c265]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              SECTOR CAPABILITY · UPSTREAM, MIDSTREAM &amp; PIPELINE SUPPLY
            </span>
          </div>

          <h1
            id="oil-gas-hero-heading"
            className="mt-4 font-[var(--font-heading)] text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-white drop-shadow-sm sm:text-[42px] lg:text-[48px]"
          >
            Oil &amp; Gas Supplies &amp; Field Services
          </h1>

          <p className="mt-3.5 max-w-[660px] font-[var(--font-body)] text-[15.5px] leading-[24px] text-[#f1f5f9] drop-shadow-xs sm:text-[16.5px] sm:leading-[26px]">
            Aspirel supplies certified goods, PPE, and specialized engineering equipment for
            Uganda&apos;s Albertine Graben upstream developments, EACOP pipeline operations, and
            regional processing facilities. Sourced directly from compliant international OEMs with
            full mill test certificates and trace documentation.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Button href="#sector-rfq" variant="accent" shape="pill">
              <span>Request Sector Quotation</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>

            <Button href="#upstream-services" variant="glass" shape="pill">
              <FileDown size={16} aria-hidden="true" />
              <span>Download Capability Statement (PDF)</span>
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Verification Bar */}
      <div className="relative z-20 mx-auto w-full max-w-[var(--container-width)] px-4 pb-6 sm:px-8 lg:pb-8">
        <div className="flex flex-col items-center justify-center gap-4 border-t border-white/20 pt-4 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2 text-center text-[13px] font-medium text-[#e2e8f0]">
            <ShieldCheck size={16} aria-hidden="true" className="shrink-0 text-[#e8c265]" />
            <span>
              TIN: 1002634611 · Uganda National Supplier Database (NSD) Registered · Rig &amp;
              Pipeline Staging Depots: Hoima &amp; Buliisa
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
