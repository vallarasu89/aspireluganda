import { CheckCircle2 } from 'lucide-react';
import heroLogisticsImg from '../../assets/images/procurement/hero-logistics.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { LOGISTICS_OVERVIEW_POINTS } from '../../constants/logisticsData';

export function LogisticsOverviewSection() {
  return (
    <section
      id="logistics-overview"
      aria-labelledby="logistics-overview-heading"
      className="bg-[var(--color-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
        <FadeInView className="flex flex-col items-start gap-4 lg:col-span-6">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
            SUPPLY CHAIN COORDINATION
          </p>
          <h2
            id="logistics-overview-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            From global suppliers to your Ugandan project site
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Infrastructure contractors, ministries, factories, and NGOs need reliable materials on
            schedule without managing fragmented freight agents. Aspirel coordinates sourcing,
            consolidation, regulatory documentation, and final-mile site dispatch under one roof.
          </p>

          <ul className="mt-2 flex flex-col gap-3">
            {LOGISTICS_OVERVIEW_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[var(--color-primary)]"
                />
                <span className="font-[var(--font-body)] text-[15px] leading-[23px] text-[var(--color-body)]">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </FadeInView>

        <FadeInView delay={0.08} className="lg:col-span-6">
          <div className="overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-md)]">
            <img
              src={heroLogisticsImg}
              alt="Aspirel Uganda logistics and commercial supply chain operations"
              width={608}
              height={340}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
