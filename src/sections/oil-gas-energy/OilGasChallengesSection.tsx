import { Radio, ShieldCheck, Truck } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';

const CHALLENGES = [
  {
    id: 'safety-lifting',
    icon: ShieldCheck,
    title: 'Certified Safety & Critical Lifting',
    description:
      'DNV 2.7-1 and EN 12079 certified wire rope slings, forged alloy shackles, marine spill containment kits, offshore survival gear, and ATEX explosion-rated equipment for drilling rigs and gathering stations.',
    metaLabel: 'Standard',
    metaValue: 'Audit-Ready Dossiers',
  },
  {
    id: 'camp-logistics',
    icon: Truck,
    title: 'Remote Camp & Pipeline Logistics',
    description:
      'Strategic forward-staging hubs in Hoima, Buliisa, and Kampala ensure disciplined, scheduled material consolidation straight to Tilenga, Kingfisher, and feeder pipeline rights-of-way.',
    metaLabel: 'Coverage',
    metaValue: 'Direct Upcountry Staging',
  },
  {
    id: 'field-comms',
    icon: Radio,
    title: 'Field & Pipeline Communications',
    description:
      'Ruggedized intrinsically safe VHF/UHF repeater networks, explosion-proof handheld radios, satellite push-to-talk terminals, and telemetry backhauls engineered for Albertine terrain.',
    metaLabel: 'Reliability',
    metaValue: 'Zero Telemetry Downtime',
  },
];

export function OilGasChallengesSection() {
  return (
    <section
      id="challenges"
      aria-labelledby="oil-gas-challenges-heading"
      className="border-b border-[#e5e7eb] bg-[#f4f5fc] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[672px] text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              ALBERTINE GRABEN &amp; FIELD LOGISTICS RELIABILITY
            </p>
          </div>
          <h2
            id="oil-gas-challenges-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
          >
            Engineering &amp; Procurement for Critical Energy Assets
          </h2>
        </FadeInView>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CHALLENGES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <FadeInView key={item.id} delay={idx * 0.06}>
                <article className="group flex h-full flex-col justify-between rounded-[14px] border border-[#e5e7eb] border-l-4 border-l-[#112587] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-l-[#e8c265] hover:shadow-md sm:p-7">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#eaedff] text-[#112587] transition-colors duration-300 group-hover:bg-[#112587] group-hover:text-[#e8c265]">
                        <Icon size={21} aria-hidden="true" />
                      </div>
                      <span className="rounded-md border border-[#112587]/15 bg-[#f8f9fd] px-2.5 py-1 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.6px] text-[#112587]">
                        {item.metaValue}
                      </span>
                    </div>

                    <h3 className="mt-5 font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-[var(--font-body)] text-[14.5px] leading-[24px] text-[#555b6e]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-[#e5e7eb]/80 pt-3.5 font-[var(--font-body)] text-[12px] font-semibold text-[#6b7280]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e8c265]" aria-hidden="true" />
                    <span>{item.metaLabel}</span>
                  </div>
                </article>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
