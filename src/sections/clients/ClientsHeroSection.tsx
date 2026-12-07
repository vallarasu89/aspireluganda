import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, FileCheck2, ShieldCheck } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export function ClientsHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="clients-hero-heading"
      className="relative flex h-[100svh] min-h-[480px] w-full flex-col justify-end overflow-hidden bg-gradient-to-br from-[#0b1644] via-[#112587] to-[#1e3a8a] text-white"
    >
      {/* Subtle Technical Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#e8c265]/15 blur-3xl"
      />

      {/* Centered Hero Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[var(--container-width)] px-4 pb-16 pt-24 sm:px-8 lg:pb-20 lg:pt-28">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex max-w-[780px] flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2.5 rounded-[4px] border border-white/20 bg-[#0f172a]/55 px-3 py-1 backdrop-blur-sm">
            <span aria-hidden="true" className="h-[2px] w-5 bg-[#e8c265]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              TRACK RECORD &amp; CREDENTIALS
            </span>
          </div>

          <h1
            id="clients-hero-heading"
            className="mt-4 font-[var(--font-heading)] text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-white drop-shadow-sm sm:text-[42px] lg:text-[48px]"
          >
            Our Clients &amp; Verified Track Record
          </h1>

          <p className="mt-3.5 max-w-[660px] font-[var(--font-body)] text-[15.5px] leading-[24px] text-[#f1f5f9] sm:text-[16.5px] sm:leading-[26px]">
            Aspirel is trusted by national energy utilities, civil infrastructure contractors,
            engineering consultancies, manufacturing plants, and public institutions across Uganda
            and East Africa. Explore our clients and institutional supply portfolio.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Button href="#references-desk" variant="accent" shape="pill">
              <FileCheck2 size={16} aria-hidden="true" />
              <span>Request Client References</span>
            </Button>

            <Button to="/request-quote" variant="glass" shape="pill">
              <span>Request a Quote</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Verification Bar */}
      <div className="relative z-20 mx-auto w-full max-w-[var(--container-width)] px-4 pb-6 sm:px-8 lg:pb-8">
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/20 pt-4 text-[13px] font-medium text-[#e2e8f0] sm:flex-row">
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} aria-hidden="true" className="shrink-0 text-[#e8c265]" />
            <span>
              Official supplier to public utilities, licensed contractors, and regional enterprises.
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-[12px] font-semibold text-[#cbd5e1]">
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#1e8e5a]" />
              PPDA Registered
            </span>
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#e8c265]" />
              EFRIS Tax Compliant
            </span>
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#93c5fd]" />
              ISO 9001 Partner Chain
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
