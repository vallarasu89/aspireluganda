import sysCtaChatIcon from '../../assets/icons/technology/sys-cta-chat.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { CUSTOM_SYSTEM_FEATURES, DASHBOARD_MODULE_ROWS } from '../../constants/technologyData';

export function CustomSystemsSection() {
  return (
    <section
      id="custom-systems"
      aria-labelledby="custom-systems-heading"
      className="scroll-mt-36 bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Column */}
          <FadeInView className="flex flex-col items-start lg:col-span-6">
            <p className="pb-1 font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-electric)]">
              TAILORED ENTERPRISE SOFTWARE
            </p>
            <h2
              id="custom-systems-heading"
              className="pb-4 font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Custom Systems built for your operational workflow
            </h2>
            <p className="pb-8 font-[var(--font-body)] text-[16px] leading-[28px] text-[var(--color-muted)] sm:text-[17px]">
              Off-the-shelf software often fails to adapt to specific Ugandan regulatory frameworks,
              local banking APIs, and organizational hierarchies. Aspirel develops and deploys
              tailor-built, secure business management platforms.
            </p>

            <div className="flex w-full flex-col gap-4 pb-8">
              {CUSTOM_SYSTEM_FEATURES.map((feature) => (
                <div
                  key={feature.id}
                  className="flex items-start gap-4 rounded-[8px] bg-[var(--color-surface-tint-soft)] p-4 shadow-[var(--shadow-xs)]"
                >
                  <div className="flex size-[40px] shrink-0 items-center justify-center rounded-[4px] bg-[var(--color-primary)]">
                    <img
                      src={feature.icon}
                      alt=""
                      width={feature.iconWidth}
                      height={feature.iconHeight}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-ink-dark)]">
                      {feature.title}
                    </h3>
                    <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Button href="#tech-quote" variant="accent" className="h-[48px] !px-6 shadow-[var(--shadow-xs)]">
              <img
                src={sysCtaChatIcon}
                alt=""
                width={16.67}
                height={16.67}
                aria-hidden="true"
                className="shrink-0"
              />
              <span>Discuss a custom system</span>
            </Button>
          </FadeInView>

          {/* Right Column: UI Mock-up Graphic */}
          <FadeInView delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-[16px] bg-[var(--color-on-dark)] p-4 shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)]">
              {/* Window Bar */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(198,197,212,0.3)] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="size-3 rounded-[12px] bg-[#c62828]" aria-hidden="true" />
                  <span className="size-3 rounded-[12px] bg-[var(--color-accent)]" aria-hidden="true" />
                  <span className="size-3 rounded-[12px] bg-[var(--color-status-green)]" aria-hidden="true" />
                  <span className="pl-2 font-mono text-[12px] font-bold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                    Aspirel Operations Suite v4.2
                  </span>
                </div>
                <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                  Kampala HQ Instance
                </span>
              </div>

              {/* Mock Dashboard Surface */}
              <div className="flex flex-col gap-4 rounded-[8px] bg-[var(--color-surface)] p-4">
                {/* Top Metric Stats */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <div className="rounded-[4px] bg-[var(--color-surface-alt)] p-2">
                    <p className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                      Active Personnel
                    </p>
                    <p className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-primary)]">
                      148
                    </p>
                    <p className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-status-green)]">
                      +12 this quarter
                    </p>
                  </div>

                  <div className="rounded-[4px] bg-[var(--color-surface-alt)] p-2">
                    <p className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                      Quotations Out
                    </p>
                    <p className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-primary)]">
                      UGX 842M
                    </p>
                    <p className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-electric)]">
                      94% on-schedule
                    </p>
                  </div>

                  <div className="rounded-[4px] bg-[var(--color-surface-alt)] p-2">
                    <p className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                      Database Health
                    </p>
                    <p className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-status-green)]">
                      99.98%
                    </p>
                    <p className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                      PostgreSQL 16 Cluster
                    </p>
                  </div>
                </div>

                {/* Sparkline & Process Diagram */}
                <div className="flex flex-col gap-2 rounded-[4px] bg-[var(--color-surface-tint-soft)] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-[var(--font-body)] text-[14px] font-bold leading-[20px] tracking-[0.28px] text-[var(--color-ink-dark)]">
                      System Throughput &amp; Automated Audit Logs
                    </p>
                    <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                      Live Monitoring
                    </span>
                  </div>
                  <div className="relative h-[96px] w-full">
                    <svg
                      viewBox="0 -12 428 150"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="h-full w-full overflow-visible"
                    >
                      <path
                        d="M0 115.093C28.4444 86.6489 56.8889 83.0933 85.3333 104.427C113.778 125.76 142.222 113.316 170.667 67.0933C199.111 20.8711 227.556 27.9822 256 88.4267C284.444 148.871 312.889 138.204 341.333 56.4267C369.778 -25.3511 398.222 -18.24 426.667 77.76V136.427H0V115.093Z"
                        fill="#112587"
                        fillOpacity="0.08"
                      />
                      <path
                        d="M0 115.093C28.4444 86.6489 56.8889 83.0933 85.3333 104.427C113.778 125.76 142.222 113.316 170.667 67.0933C199.111 20.8711 227.556 27.9822 256 88.4267C284.444 148.871 312.889 138.204 341.333 56.4267C369.778 -25.3511 398.222 -18.24 426.667 77.76"
                        fill="none"
                        stroke="#112587"
                        strokeWidth="2.66667"
                        strokeLinecap="round"
                      />
                      <circle cx="341.333" cy="56.4267" r="4.5" fill="#C49A3A" />
                    </svg>
                  </div>
                </div>

                {/* Mock Data Table */}
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[460px] text-left">
                    <thead>
                      <tr className="bg-[var(--color-surface-tint)] font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.48px] text-[var(--color-ink-dark)]">
                        <th className="rounded-l-[2px] px-3 py-2">MODULE</th>
                        <th className="px-3 py-2">STATUS</th>
                        <th className="px-3 py-2">LAST SYNC</th>
                        <th className="rounded-r-[2px] px-3 py-2">ACTION</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DASHBOARD_MODULE_ROWS.map((row) => (
                        <tr key={row.module} className="border-t border-[var(--color-surface-alt)]">
                          <td className="px-3 py-2 font-[var(--font-body)] text-[14px] font-medium leading-[22px] text-[var(--color-ink-dark)]">
                            {row.module}
                          </td>
                          <td className="px-3 py-2">
                            <span className="inline-flex h-[18px] items-center rounded-[12px] bg-[var(--color-on-dark)] px-2 font-[var(--font-body)] text-[11px] font-bold leading-[22px] text-[var(--color-status-green)]">
                              {row.status}
                            </span>
                          </td>
                          <td className="px-3 py-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                            {row.lastSync}
                          </td>
                          <td className="px-3 py-2 font-[var(--font-body)] text-[14px] font-medium leading-[22px] text-[var(--color-primary)]">
                            <a href="#tech-quote" className="hover:underline">
                              {row.action}
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
