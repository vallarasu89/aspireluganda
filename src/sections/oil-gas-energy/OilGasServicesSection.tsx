import { ArrowRight, CheckCircle2, FileDown, Globe2, ShieldCheck } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';

const COMPLIANCE_ITEMS = [
  {
    label: 'Petroleum Authority of Uganda (PAU) NSD',
    status: 'Compliant',
  },
  {
    label: 'OHSAS / ISO 45001 HSE Protocols',
    status: 'Certified',
  },
  {
    label: 'Uganda Local Content Value Addition',
    status: 'Tier-1 Ready',
  },
];

export function OilGasServicesSection() {
  return (
    <section
      id="upstream-services"
      aria-labelledby="oil-gas-services-heading"
      className="border-b border-[#e5e7eb] bg-[#f4f5fc] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[672px] text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              INSTITUTIONAL RELIABILITY
            </p>
          </div>
          <h2
            id="oil-gas-services-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
          >
            Dedicated Procurement &amp; Operational Support
          </h2>
        </FadeInView>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Structured Tender & RFQ Procurement */}
          <FadeInView delay={0}>
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#e5e7eb] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:shadow-md sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 group-hover:scale-x-100"
              />
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-[#112587] text-white">
                    <Globe2 size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-[var(--font-heading)] text-[20px] font-bold leading-[28px] text-[#161b2a] sm:text-[22px]">
                      Structured Tender &amp; RFQ Procurement
                    </h3>
                    <p className="font-[var(--font-body)] text-[12px] font-semibold text-[#555b6e]">
                      Turnkey Commercial Execution
                    </p>
                  </div>
                </div>

                <p className="mt-5 font-[var(--font-body)] text-[15px] leading-[26px] text-[#555b6e]">
                  We operate end-to-end international trade channels: direct OEM price schedules,
                  bonded warehousing, bulk freight forwarding through Mombasa port and Entebbe air
                  freight terminals, alongside real-time URA EFRIS fiscalized invoicing compliant
                  with Joint Venture audit protocols.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-[8px] bg-[#f4f5fc] p-4">
                    <p className="font-[var(--font-heading)] text-[20px] font-bold text-[#112587]">
                      100%
                    </p>
                    <p className="mt-1 font-[var(--font-body)] text-[12px] font-semibold text-[#555b6e]">
                      URA EFRIS Invoicing Compliance
                    </p>
                  </div>
                  <div className="rounded-[8px] bg-[#f4f5fc] p-4">
                    <p className="font-[var(--font-heading)] text-[20px] font-bold text-[#112587]">
                      Door-to-Site
                    </p>
                    <p className="mt-1 font-[var(--font-body)] text-[12px] font-semibold text-[#555b6e]">
                      Direct Tilenga &amp; Kingfisher Dispatch
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-2">
                <a
                  href="#sector-rfq"
                  className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[15px] font-semibold text-[#112587] transition-colors hover:text-[#1e3a8a]"
                >
                  <span>Initiate Tender Procurement Consultation</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          </FadeInView>

          {/* Card 2: Capability Statement & Compliance */}
          <FadeInView delay={0.08}>
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#e5e7eb] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:shadow-md sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 group-hover:scale-x-100"
              />
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-[#e8c265] text-[#251a00]">
                    <ShieldCheck size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-[var(--font-heading)] text-[20px] font-bold leading-[28px] text-[#161b2a] sm:text-[22px]">
                      Capability Statement &amp; Compliance
                    </h3>
                    <p className="font-[var(--font-body)] text-[12px] font-semibold text-[#555b6e]">
                      National Supplier Database Certified
                    </p>
                  </div>
                </div>

                <p className="mt-5 font-[var(--font-body)] text-[15px] leading-[26px] text-[#555b6e]">
                  Aspirel maintains formal documentation packages for tier-1 EPC pre-qualification:
                  corporate registration, audited accounts, certified Health, Safety &amp;
                  Environment (HSE) manual, anti-bribery policies, and comprehensive Uganda local
                  content compliance portfolios.
                </p>

                <div className="mt-6 space-y-2.5 rounded-[8px] bg-[#f4f5fc] p-4">
                  {COMPLIANCE_ITEMS.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-2 text-[13.5px]"
                    >
                      <span className="flex items-center gap-2 font-[var(--font-body)] text-[#161b2a]">
                        <CheckCircle2
                          size={15}
                          aria-hidden="true"
                          className="shrink-0 text-[#112587]"
                        />
                        <span>{item.label}</span>
                      </span>
                      <span className="shrink-0 font-[var(--font-body)] font-semibold text-[#112587]">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-2">
                <Button href="#sector-rfq" variant="accent" className="w-full justify-center">
                  <FileDown size={16} aria-hidden="true" />
                  <span>Download Sector Capability Statement (PDF)</span>
                </Button>
              </div>
            </article>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
