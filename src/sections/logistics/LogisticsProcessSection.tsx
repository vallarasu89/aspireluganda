import { ArrowRight, CheckCircle2, Globe2, MapPin } from 'lucide-react';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { LOGISTICS_PROCESS_STEPS } from '../../constants/logisticsData';
import { PROCUREMENT_SOURCING_HUBS } from '../../constants/procurementData';

const HUB_GATEWAYS: Record<string, string> = {
  'eu-uk': 'Rotterdam · Felixstowe',
  usa: 'US Air & Sea Gateways',
  china: 'Shenzhen · Ningbo',
  india: 'Mumbai · Nhava Sheva',
};

export function LogisticsProcessSection() {
  return (
    <>
      <section
        aria-labelledby="logistics-process-heading"
        className="border-b border-white/10 bg-[#0f172a] py-20 text-white lg:py-24"
      >
        <div className="mx-auto flex max-w-[var(--container-width)] flex-col px-4 sm:px-8">
          <FadeInView className="max-w-[672px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
                FULFILLMENT WORKFLOW
              </span>
            </div>
            <h2
              id="logistics-process-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[40px]"
            >
              How your shipment moves
            </h2>
          </FadeInView>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LOGISTICS_PROCESS_STEPS.map((item, index) => (
              <MotionCard
                key={item.step}
                delay={index * 0.07}
                hoverY={-5}
                className="group relative flex flex-col gap-3.5 overflow-hidden rounded-[14px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xs transition-colors duration-300 hover:border-[#e8c265]/50 hover:bg-white/[0.08]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#e8c265] to-[#112587] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#e8c265]/15 font-[var(--font-heading)] text-[15px] font-bold text-[#e8c265] transition-colors duration-300 group-hover:bg-[#e8c265] group-hover:text-[#0f172a]">
                  {item.step}
                </span>
                <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-white">
                  {item.title}
                </h3>
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1]">
                  {item.description}
                </p>
              </MotionCard>
            ))}
          </div>
        </div>
      </section>

      {/* Verified International Sourcing Corridors (Light Section) */}
      <section
        aria-labelledby="global-sourcing-hubs-heading"
        className="border-b border-[#e5e7eb] bg-[#f8f9fb]/90 py-20 lg:py-24"
      >
        <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-10 px-4 sm:px-8">
          <FadeInView className="max-w-[672px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                GLOBAL SOURCING HUBS
              </span>
            </div>
            <h3
              id="global-sourcing-hubs-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[34px]"
            >
              Established international supply corridors
            </h3>
          </FadeInView>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left 8 Cols: 2x2 Global Origin Hubs */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
              {PROCUREMENT_SOURCING_HUBS.map((hub, index) => {
                const gateway = HUB_GATEWAYS[hub.id] ?? 'International Gateway';
                const corridorNumber = String(index + 1).padStart(2, '0');

                return (
                  <MotionCard
                    key={hub.id}
                    delay={index * 0.06}
                    hoverY={-4}
                    className="group relative flex flex-col justify-between gap-4 overflow-hidden rounded-[16px] border border-[#e5e7eb] bg-white p-6 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.18)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />

                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 transition-colors duration-300 group-hover:bg-[#112587]">
                          <img
                            src={hub.icon}
                            alt=""
                            width={hub.iconWidth}
                            height={hub.iconHeight}
                            aria-hidden="true"
                            className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                          />
                        </div>
                        <span className="rounded-full border border-[#112587]/15 bg-[#112587]/6 px-2.5 py-0.5 font-[var(--font-heading)] text-[11px] font-bold tracking-[0.08em] text-[#112587]">
                          HUB {corridorNumber}
                        </span>
                      </div>

                      <h4 className="mt-4 font-[var(--font-heading)] text-[18px] font-bold leading-[24px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                        {hub.region}
                      </h4>
                      <p className="mt-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[#4b5563]">
                        {hub.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 border-t border-[#e5e7eb] pt-3 text-[12.5px] font-semibold text-[#112587]">
                      <Globe2 size={14} aria-hidden="true" className="shrink-0" />
                      <span>{gateway}</span>
                    </div>
                  </MotionCard>
                );
              })}
            </div>

            {/* Right 4 Cols: Kampala Convergence & Consolidation Anchor */}
            <FadeInView delay={0.14} className="lg:col-span-4">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[18px] border border-[#112587]/20 bg-gradient-to-br from-[#0f172a] via-[#111c3d] to-[#0b1644] p-6 text-white shadow-[0_24px_48px_-18px_rgba(15,23,42,0.28)] sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-[#e8c265]/12 blur-2xl"
                />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#e8c265]/30 bg-[#e8c265]/15 px-3 py-1">
                    <MapPin size={13} aria-hidden="true" className="text-[#e8c265]" />
                    <span className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.2px] text-[#e8c265]">
                      DESTINATION HUB
                    </span>
                  </div>

                  <h4 className="mt-4 font-[var(--font-heading)] text-[22px] font-bold leading-[29px] text-white">
                    Kampala Consolidation &amp; Dispatch
                  </h4>

                  <p className="mt-2.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1]">
                    All 4 global sourcing corridors converge at our Ntinda commercial desk for
                    unified customs clearance, quality verification, and direct site delivery.
                  </p>

                  <ul className="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-5">
                    {[
                      'Mombasa & Entebbe corridor clearing',
                      'Single-partner BOQ aggregation',
                      'Direct upcountry site dispatch',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-[13.5px] text-[#f1f5f9]">
                        <CheckCircle2
                          size={16}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-[#e8c265]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-6 pt-2">
                  <Button to="/request-quote" variant="accent" size="md" shape="pill" className="w-full justify-center">
                    <span>Plan Your Import</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>
    </>
  );
}
