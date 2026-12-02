import { FadeInView } from '../../components/common/MotionPrimitives';
import { LOGISTICS_CAPABILITIES } from '../../constants/logisticsData';
import { LogisticsCapabilityCard } from './LogisticsCapabilityCard';

export function LogisticsCapabilitiesSection() {
  return (
    <section
      id="logistics-capabilities"
      aria-labelledby="logistics-capabilities-heading"
      className="scroll-mt-32 bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="flex max-w-[720px] flex-col gap-2">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
            LOGISTICS CAPABILITIES
          </p>
          <h2
            id="logistics-capabilities-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            End-to-end fulfillment &amp; dispatch
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Structured logistics coordination tailored to institutional tenders, civil projects, and
            multi-line corporate requisitions.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {LOGISTICS_CAPABILITIES.map((capability, index) => (
            <LogisticsCapabilityCard key={capability.id} capability={capability} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
