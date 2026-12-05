import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CalendarCheck, ShieldCheck } from 'lucide-react';
import heroOfficeEventImg from '../../assets/images/office/hero-office-event.png';
import { Button } from '../../components/ui/Button';

export function OfficeHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="office-hero-heading"
      className="relative flex h-[100svh] min-h-[480px] w-full flex-col justify-end overflow-hidden bg-[#0f172a] text-white"
    >
      {/* Full-Bleed Single Hero Image */}
      <motion.img
        src={heroOfficeEventImg}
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0f172a]/90 via-[#0f172a]/58 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0f172a]/80 to-transparent"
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
              WORKPLACE, HOSPITALITY &amp; EVENT LOGISTICS
            </span>
          </div>

          <h1
            id="office-hero-heading"
            className="mt-4 font-[var(--font-heading)] text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-white drop-shadow-sm sm:text-[42px] lg:text-[48px]"
          >
            Office, Home &amp; Event Supplies
          </h1>

          <p className="mt-3.5 max-w-[590px] font-[var(--font-body)] text-[15.5px] leading-[24px] text-[#f1f5f9] drop-shadow-xs sm:text-[16.5px] sm:leading-[26px]">
            Aspirel equips offices, homes, institutions and events: office stationery, home and
            office furniture, kitchenware, gym and fitness equipment, and tents, tables and chairs
            for events and hire.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Button href="#corporate-orders" variant="accent" shape="pill">
              <span>Request a quote</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>

            <Button href="#event-hire" variant="glass" shape="pill">
              <CalendarCheck size={16} aria-hidden="true" />
              <span>Check hire availability</span>
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Verification Bar */}
      <div className="relative z-20 mx-auto w-full max-w-[var(--container-width)] px-4 pb-6 sm:px-8 lg:pb-8">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/20 pt-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-[13px] font-medium text-[#e2e8f0]">
            <ShieldCheck size={16} aria-hidden="true" className="shrink-0 text-[#e8c265]" />
            <span>Institutional Partner · Jinja Rd Depot · Kampala &amp; Nationwide Delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
}
