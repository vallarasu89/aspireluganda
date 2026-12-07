import { CheckCircle2 } from 'lucide-react';
import heroLogisticsImg from '../../assets/images/procurement/hero-logistics.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { LOGISTICS_OVERVIEW_POINTS } from '../../constants/logisticsData';

export function LogisticsOverviewSection() {
  return (
    <section
      id="logistics-overview"
      aria-labelledby="logistics-overview-heading"
      className="border-b border-[#e5e7eb] bg-white/90 py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        <FadeInView className="flex flex-col items-start gap-4 lg:col-span-6">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              SUPPLY CHAIN COORDINATION
            </span>
          </div>

          <h2
            id="logistics-overview-heading"
            className="font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            From global suppliers to your Ugandan project site
          </h2>

          <p className="font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Infrastructure contractors, ministries, factories, and NGOs need reliable materials on
            schedule without managing fragmented freight agents. Aspirel coordinates sourcing,
            consolidation, regulatory documentation, and final-mile site dispatch under one roof.
          </p>

          <ul className="mt-2 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
            {LOGISTICS_OVERVIEW_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fb] p-3.5"
              >
                <CheckCircle2
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#112587]"
                />
                <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#334155]">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </FadeInView>

        <FadeInView delay={0.08} className="lg:col-span-6">
          <div className="group overflow-hidden rounded-[20px] border border-[#e5e7eb] bg-[#0f172a] shadow-[0_24px_48px_-18px_rgba(15,23,42,0.2)]">
            <img
              src={heroLogisticsImg}
              alt="Aspirel Uganda logistics and commercial supply chain operations"
              width={608}
              height={340}
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
