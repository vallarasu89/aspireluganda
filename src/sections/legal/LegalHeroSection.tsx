import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, FileDown, FileText, Mail, ShieldCheck } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export function LegalHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="legal-hero-heading"
      className="relative flex min-h-[540px] w-full flex-col justify-end overflow-hidden bg-gradient-to-br from-[#0b1644] via-[#112587] to-[#1e3a8a] pt-28 text-white lg:pt-32"
    >
      {/* Subtle Technical Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[var(--container-width)] px-4 pb-12 sm:px-8 lg:pb-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Narrative */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <div className="inline-flex items-center gap-2.5 rounded-[4px] border border-white/20 bg-[#0f172a]/55 px-3 py-1 backdrop-blur-sm">
              <span aria-hidden="true" className="h-[2px] w-5 bg-[#e8c265]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.2px] text-[#e8c265]">
                Statutory Compliance &amp; Legal Governance · Data Protection and Privacy Act, 2019
              </span>
            </div>

            <h1
              id="legal-hero-heading"
              className="mt-4 font-[var(--font-heading)] text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[42px] lg:text-[48px]"
            >
              Privacy Policy, Cookies &amp; Terms of Use
            </h1>

            <p className="mt-3.5 max-w-[740px] font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#e2e8f0] sm:text-[16.5px] sm:leading-[27px]">
              How Aspirel Uganda Limited collects, processes, and safeguards corporate and personal
              data submitted through our digital channels, our transparent cookie governance, and
              the commercial terms governing our supply and quotation ecosystem across East Africa.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Button href="#overview" variant="accent" shape="pill">
                <span>Read Legal Framework</span>
                <ArrowDown size={16} aria-hidden="true" />
              </Button>
              <Button href="#rights-desk" variant="glass" shape="pill">
                <Mail size={16} aria-hidden="true" />
                <span>Submit Data Inquiry</span>
              </Button>
            </div>
          </motion.div>

          {/* Right Quick Documentation Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[16px] border border-white/15 bg-white p-6 text-[#161b2a] shadow-xl lg:col-span-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#eaedff] text-[#112587]">
                <FileText size={20} aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-[var(--font-heading)] text-[17px] font-bold leading-[24px] text-[#161b2a]">
                  Legal Documentation
                </h2>
                <p className="font-[var(--font-body)] text-[12px] font-semibold text-[#555b6e]">
                  Version 4.2 · Printable / PDF Ready
                </p>
              </div>
            </div>

            <p className="mt-3.5 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#555b6e]">
              Save or print the official compliance framework for procurement compliance, vendor
              audits, and tender records.
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#e8c265] px-4 font-[var(--font-body)] text-[14px] font-semibold text-[#251a00] shadow-xs transition-colors hover:bg-[#dfb54c]"
              >
                <FileDown size={16} aria-hidden="true" />
                <span>Download / Print Legal PDF</span>
              </button>
              <a
                href="#rights-desk"
                className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#eaedff] px-4 font-[var(--font-body)] text-[14px] font-semibold text-[#112587] transition-colors hover:bg-[#dbe0ff]"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Submit Data Inquiry</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Statutory Metadata Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/20 pt-4 text-[12.5px] font-medium text-[#e2e8f0] sm:justify-start">
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={15} aria-hidden="true" className="text-[#e8c265]" />
            <span>
              Effective Date: <strong className="text-white">8 November 2026</strong>
            </span>
          </span>
          <span>
            Jurisdiction: <strong className="text-white">Republic of Uganda</strong>
          </span>
          <span>
            Reg. No: <strong className="text-white">96353</strong>
          </span>
          <span>
            TIN: <strong className="text-white">1002634611</strong>
          </span>
        </div>
      </div>
    </section>
  );
}
