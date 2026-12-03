import { FadeInView } from '../../components/common/MotionPrimitives';
import { LOGISTICS_PROCESS_STEPS } from '../../constants/logisticsData';
import { PROCUREMENT_SOURCING_HUBS } from '../../constants/procurementData';

export function LogisticsProcessSection() {
  return (
    <section
      aria-labelledby="logistics-process-heading"
      className="bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-14 px-4 sm:px-8">
        <div>
          <FadeInView className="max-w-[672px]">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
              FULFILLMENT WORKFLOW
            </p>
            <h2
              id="logistics-process-heading"
              className="mt-1.5 font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              How your shipment moves
            </h2>
          </FadeInView>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LOGISTICS_PROCESS_STEPS.map((item, index) => (
              <FadeInView
                key={item.step}
                delay={index * 0.06}
                className="flex flex-col gap-3 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)]"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-[10px] bg-[var(--color-accent)] font-[var(--font-heading)] text-[15px] font-bold text-[var(--color-accent-text)]">
                  {item.step}
                </span>
                <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                  {item.title}
                </h3>
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  {item.description}
                </p>
              </FadeInView>
            ))}
          </div>
        </div>

        {/* Verified International Sourcing Corridors */}
        <div className="border-t border-[var(--color-border)] pt-12">
          <FadeInView className="mb-8 max-w-[672px]">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
              GLOBAL SOURCING HUBS
            </p>
            <h3 className="mt-1 font-[var(--font-heading)] text-[24px] font-bold leading-[32px] text-[var(--color-ink-dark)]">
              Established international supply corridors
            </h3>
          </FadeInView>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCUREMENT_SOURCING_HUBS.map((hub, index) => (
              <FadeInView
                key={hub.id}
                delay={index * 0.05}
                className="flex flex-col gap-2.5 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-xs)]"
              >
                <div className="flex items-center gap-2.5">
                  <img
                    src={hub.icon}
                    alt=""
                    width={hub.iconWidth}
                    height={hub.iconHeight}
                    aria-hidden="true"
                  />
                  <h4 className="font-[var(--font-heading)] text-[16px] font-bold text-[var(--color-ink-dark)]">
                    {hub.region}
                  </h4>
                </div>
                <p className="font-[var(--font-body)] text-[13.5px] leading-[21px] text-[var(--color-muted)]">
                  {hub.description}
                </p>
              </FadeInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
