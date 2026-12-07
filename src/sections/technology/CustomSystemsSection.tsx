import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import sysCtaChatIcon from '../../assets/icons/technology/sys-cta-chat.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CUSTOM_SYSTEM_FEATURES, DASHBOARD_MODULE_ROWS } from '../../constants/technologyData';

const SYSTEM_KPIS = [
  {
    label: 'Active Personnel',
    value: '148',
    detail: '+12 this quarter',
    detailClass: 'text-[#15803d]',
  },
  {
    label: 'Quotations Out',
    value: 'UGX 842M',
    detail: '94% on-schedule',
    detailClass: 'text-[#112587]',
  },
  {
    label: 'Database Health',
    value: '99.98%',
    detail: 'PostgreSQL 16 Cluster',
    detailClass: 'text-[#15803d]',
  },
] as const;

export function CustomSystemsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="custom-systems"
      aria-labelledby="custom-systems-heading"
      className="scroll-mt-36 border-b border-[#e5e7eb] bg-white py-8 lg:py-10"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-6 px-4 sm:px-8 lg:gap-7">
        {/* Centered Editorial Section Header */}
        <FadeInView className="flex flex-col items-center border-b border-[#e5e7eb] pb-5 text-center">
          <div className="mx-auto flex max-w-[720px] flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#112587]">
                TAILORED ENTERPRISE SOFTWARE
              </p>
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            </div>
            <h2
              id="custom-systems-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[#161b2a] sm:text-[34px] lg:text-[40px]"
            >
              Custom Systems built for your operational workflow
            </h2>
            <p className="font-[var(--font-body)] text-[14.5px] leading-[24px] text-[#4b5563] sm:text-[16px] sm:leading-[27px]">
              Off-the-shelf software often fails to adapt to specific Ugandan regulatory frameworks,
              local banking APIs, and organizational hierarchies. Aspirel develops and deploys
              tailor-built, secure business management platforms.
            </p>
          </div>
        </FadeInView>

        {/* 3-Column Dark-Capped Enterprise Architecture Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CUSTOM_SYSTEM_FEATURES.map((feature, index) => {
            const kpi = SYSTEM_KPIS[index];
            const moduleRow = DASHBOARD_MODULE_ROWS[index];

            return (
              <FadeInView
                key={feature.id}
                delay={index * 0.06}
                className={`flex ${index === CUSTOM_SYSTEM_FEATURES.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <motion.article
                  whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="group relative flex w-full flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                  {/* Dark Navy Card Header Cap */}
                  <div className="border-b-[2px] border-[#e8c265] bg-[#0f172a] p-5 text-white">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587] ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105">
                        <img
                          src={feature.icon}
                          alt=""
                          width={feature.iconWidth}
                          height={feature.iconHeight}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                      </div>
                      {moduleRow ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22c55e]/30 bg-[#22c55e]/15 px-2.5 py-0.5 font-[var(--font-body)] text-[10.5px] font-bold uppercase leading-[16px] text-[#4ade80]">
                          <span className="size-1.5 rounded-full bg-[#4ade80]" aria-hidden="true" />
                          {moduleRow.status}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-4 font-[var(--font-heading)] text-[19px] font-bold leading-[26px] text-white transition-colors group-hover:text-[#ffdf96] sm:text-[20px]">
                      {feature.title}
                    </h3>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div className="flex flex-col gap-4">
                      <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#4b5563] sm:text-[14.5px] sm:leading-[23px]">
                        {feature.description}
                      </p>

                      {kpi ? (
                        <div className="flex items-center justify-between gap-3 rounded-[10px] border border-[#e5e7eb] border-l-[3px] border-l-[#112587] bg-white px-3.5 py-2.5 shadow-2xs">
                          <div>
                            <p className="font-[var(--font-body)] text-[11px] font-semibold uppercase tracking-[0.5px] text-[#6b7280]">
                              {kpi.label}
                            </p>
                            <p className="font-[var(--font-heading)] text-[20px] font-bold leading-[26px] text-[#112587]">
                              {kpi.value}
                            </p>
                          </div>
                          <span
                            className={`rounded-full bg-[#f8f9fb] px-2.5 py-1 font-[var(--font-body)] text-[11.5px] font-semibold leading-[16px] ${kpi.detailClass}`}
                          >
                            {kpi.detail}
                          </span>
                        </div>
                      ) : null}
                    </div>

                    {moduleRow ? (
                      <div className="flex items-center justify-between gap-3 border-t border-[#e5e7eb] pt-3.5">
                        <div className="min-w-0">
                          <p className="truncate font-[var(--font-body)] text-[13px] font-semibold leading-[18px] text-[#161b2a]">
                            {moduleRow.module}
                          </p>
                          <p className="font-[var(--font-body)] text-[11.5px] leading-[16px] text-[#6b7280]">
                            {moduleRow.lastSync}
                          </p>
                        </div>

                        <a
                          href="#tech-quote"
                          className="inline-flex shrink-0 items-center gap-1.5 font-[var(--font-heading)] text-[13px] font-semibold leading-[18px] text-[#112587]"
                        >
                          <span>{moduleRow.action}</span>
                          <span
                            aria-hidden="true"
                            className="inline-flex size-7 items-center justify-center rounded-full border border-[#112587]/25 bg-white text-[#112587] transition-all duration-200 group-hover:border-[#112587] group-hover:bg-[#112587] group-hover:text-white"
                          >
                            <ArrowRight size={13} />
                          </span>
                        </a>
                      </div>
                    ) : null}
                  </div>
                </motion.article>
              </FadeInView>
            );
          })}
        </div>

        {/* Bottom Operations Suite Banner */}
        <FadeInView className="flex flex-col items-start justify-between gap-4 rounded-[14px] border border-[#1e293b] border-t-[3px] border-t-[#e8c265] bg-[#0f172a] p-4 text-white shadow-[0_14px_34px_-14px_rgba(15,23,42,0.28)] sm:p-5 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <div className="flex h-12 w-28 shrink-0 items-center rounded-[10px] border border-white/15 bg-white/5 px-2.5 py-1.5 sm:w-32">
              <svg
                viewBox="0 -12 428 150"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="h-full w-full overflow-visible"
              >
                <path
                  d="M0 115.093C28.4444 86.6489 56.8889 83.0933 85.3333 104.427C113.778 125.76 142.222 113.316 170.667 67.0933C199.111 20.8711 227.556 27.9822 256 88.4267C284.444 148.871 312.889 138.204 341.333 56.4267C369.778 -25.3511 398.222 -18.24 426.667 77.76"
                  fill="none"
                  stroke="#e8c265"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <circle cx="341.333" cy="56.4267" r="9" fill="#4ade80" />
              </svg>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[12px] font-bold tracking-[0.4px] text-[#e8c265]">
                  Aspirel Operations Suite v4.2
                </span>
                <span className="text-white/30" aria-hidden="true">
                  ·
                </span>
                <span className="font-[var(--font-body)] text-[12px] font-semibold text-[#cbd5e1]">
                  Kampala HQ Instance
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#22c55e]/15 px-2 py-0.5 font-[var(--font-body)] text-[10.5px] font-semibold text-[#4ade80]">
                  <span className="size-1.5 rounded-full bg-[#4ade80]" aria-hidden="true" />
                  Live Monitoring
                </span>
              </div>
              <p className="mt-1 font-[var(--font-heading)] text-[15.5px] font-bold leading-[22px] text-white sm:text-[17px]">
                System Throughput &amp; Automated Audit Logs
              </p>
            </div>
          </div>

          <a
            href="#tech-quote"
            className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[#e8c265] px-5 font-[var(--font-heading)] text-[14px] font-semibold text-[#161b2a] shadow-sm transition-colors hover:bg-[#dfb54d] sm:w-auto sm:px-6"
          >
            <img
              src={sysCtaChatIcon}
              alt=""
              width={16.67}
              height={16.67}
              aria-hidden="true"
              className="shrink-0"
            />
            <span>Discuss a custom system</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </FadeInView>
      </div>
    </section>
  );
}
