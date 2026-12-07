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
        <FadeInView className="max-w-[672px]">
          <div className="flex items-center gap-2.5">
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
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#e5e7eb] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:shadow-md sm:p-7">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#eaedff] text-[#112587] transition-colors duration-300 group-hover:bg-[#112587] group-hover:text-white">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[#161b2a]">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-[var(--font-body)] text-[15px] leading-[25px] text-[#555b6e]">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between rounded-[8px] bg-[#f4f5fc] px-4 py-2.5">
                    <span className="font-[var(--font-body)] text-[12px] font-semibold text-[#555b6e]">
                      {item.metaLabel}
                    </span>
                    <span className="font-[var(--font-body)] text-[13px] font-bold text-[#112587]">
                      {item.metaValue}
                    </span>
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
