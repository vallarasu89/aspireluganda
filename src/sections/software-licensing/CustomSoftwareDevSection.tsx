import devAccessIcon from '../../assets/icons/software-licensing/dev-access.svg';
import devCloudIcon from '../../assets/icons/software-licensing/dev-cloud.svg';
import customErpVisualImg from '../../assets/images/software-licensing/custom-erp-visual.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { CUSTOM_DEV_PHASES } from '../../constants/softwareLicensingData';

export function CustomSoftwareDevSection() {
  return (
    <section
      id="custom-systems"
      aria-labelledby="custom-systems-heading"
      className="scroll-mt-36 bg-[var(--color-surface-alt)] py-10 lg:py-12"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-[672px] flex-col gap-1.5">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
              ENTERPRISE SOFTWARE SOLUTIONS
            </p>
            <h2
              id="custom-systems-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Custom software development
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
              We design and build customised database, human resource management and sales
              management systems around the way your organisation works.
            </p>
          </div>

          <Button href="#closing-cta" variant="primary" className="shrink-0 !px-6">
            Discuss a project
          </Button>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CUSTOM_DEV_PHASES.map((phase, index) => (
            <FadeInView
              key={phase.id}
              delay={index * 0.06}
              className="flex flex-col justify-between gap-6 rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)]"
            >
              <div className="flex flex-col gap-2">
                <div className="mb-2 flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-[12px] bg-[var(--color-accent)] font-[var(--font-heading)] text-[16px] font-bold text-[var(--color-accent-text)] shadow-[var(--shadow-xs)]">
                    {phase.step}
                  </span>
                  <span className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                    {phase.phaseLabel}
                  </span>
                </div>

                <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                  {phase.title}
                </h3>

                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  {phase.description}
                </p>
              </div>

              <div className="flex items-center gap-1.5 pt-2 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-primary)]">
                <img
                  src={phase.icon}
                  alt=""
                  width={phase.iconWidth}
                  height={phase.iconHeight}
                  aria-hidden="true"
                />
                <span>{phase.footerLabel}</span>
              </div>
            </FadeInView>
          ))}
        </div>

        {/* Feature Visual Panel */}
        <FadeInView className="grid grid-cols-1 overflow-hidden rounded-[8px] bg-[var(--color-surface)] shadow-[var(--shadow-sm)] lg:grid-cols-12">
          <div className="flex flex-col justify-center gap-3 p-6 sm:p-8 lg:col-span-6">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.48px] text-[var(--color-primary)]">
              CUSTOM DATABASE &amp; ERP SOLUTIONS
            </p>
            <h3 className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-ink-dark)]">
              Tailored exactly to East African operational realities
            </h3>
            <p className="font-[var(--font-body)] text-[14px] leading-[22.75px] text-[var(--color-muted)]">
              Off-the-shelf software often burdens Ugandan enterprises with unnecessary recurring
              costs and mismatched workflows. Aspirel delivers lean, web-based systems engineered
              around your exact field procurement rules, warehouse tracking, and multi-tier
              authorisations.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex items-center gap-1.5">
                <img src={devCloudIcon} alt="" width={18} height={13} aria-hidden="true" />
                <span className="font-[var(--font-body)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-[var(--color-ink-dark)]">
                  Local Hosting / Cloud
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <img src={devAccessIcon} alt="" width={13} height={17.5} aria-hidden="true" />
                <span className="font-[var(--font-body)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-[var(--color-ink-dark)]">
                  Granular Access Controls
                </span>
              </div>
            </div>
          </div>

          <div className="min-h-[260px] lg:col-span-6">
            <img
              src={customErpVisualImg}
              alt="Custom enterprise software analytics and collaboration"
              width={608}
              height={331}
              className="h-full w-full object-cover"
            />
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
