import { BadgeCheck, Container, Gauge, Globe, Plane, ShieldCheck, Warehouse } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';

const CORRIDORS = [
  {
    code: 'CORRIDOR 01',
    region: 'EU & UK',
    hubs: 'London · Rotterdam',
    mode: 'Direct Air & Ocean Freight',
    Icon: Plane,
  },
  {
    code: 'CORRIDOR 02',
    region: 'North America',
    hubs: 'United States Tech Hubs',
    mode: 'Software & Direct Air Express',
    Icon: Plane,
  },
  {
    code: 'CORRIDOR 03',
    region: 'South Asia',
    hubs: 'Mumbai · New Delhi',
    mode: 'Containerized Ocean Lines',
    Icon: Container,
  },
  {
    code: 'CORRIDOR 04',
    region: 'East Asia & Gulf',
    hubs: 'Shenzhen · Dubai Hub',
    mode: 'Consolidation & Direct Sea',
    Icon: Globe,
  },
];

const ASSURANCE_CARDS = [
  {
    title: '100% Customs Compliant',
    description:
      'Uganda Revenue Authority (URA) compliant clearances with valid import tax declarations and batch provenance.',
    Icon: BadgeCheck,
  },
  {
    title: 'Zero Counterfeit Tolerance',
    description:
      'Direct OEM procurement protocols guarantee genuine manufacturer tags, serial validations, and original warranties.',
    Icon: ShieldCheck,
  },
  {
    title: 'Air & Sea Direct Routing',
    description:
      'Predictable transit intervals through established Entebbe and Mombasa shipping lines with bonded storage handling.',
    Icon: Gauge,
  },
];

export function SourcingCorridorsSection() {
  return (
    <section
      aria-labelledby="sourcing-corridors-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[720px] text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold tracking-[1.4px] text-[#112587] uppercase">
              DIRECT GLOBAL PROCUREMENT NETWORK
            </p>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="sourcing-corridors-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[36px]"
          >
            International Corridors to East Africa
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#555b6e]">
            Our managed supply channels bypass unregulated intermediaries. Every cargo movement is
            backed by manufacturer certificates of origin and compliant customs documentation.
          </p>
        </FadeInView>

        <div className="mt-10 space-y-5">
          {/* Tier 1: Central Destination Hub Command Bar */}
          <div className="relative overflow-hidden rounded-[14px] border border-[#1e293b] bg-gradient-to-r from-[#081548] via-[#0e237c] to-[#1635a6] p-5 text-white shadow-md sm:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />
            <div className="relative z-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4 sm:items-center">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-[#e8c265] text-[#112587] shadow-xs">
                  <Warehouse className="size-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-[var(--font-body)] text-[10.5px] font-bold tracking-[1.2px] text-[#e8c265] uppercase">
                    CENTRAL EAST AFRICA HUB
                  </p>
                  <h3 className="mt-0.5 font-[var(--font-heading)] text-[19px] font-bold leading-snug text-white sm:text-[22px]">
                    Kampala HQ &amp; Bonded Logistics Depot
                  </h3>
                  <p className="mt-0.5 font-[var(--font-body)] text-[13px] text-[#c7d4fb]">
                    Plot 14/16 Jinja Road · Pre-clearance customs dispatch
                  </p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#e8c265]/40 bg-[#e8c265]/15 px-4 py-2 font-[var(--font-body)] text-[12px] font-semibold text-[#f7df99]">
                <span className="size-2 rounded-full bg-[#e8c265]" />
                Direct En-Route Tracking
              </span>
            </div>
          </div>

          {/* Tier 2: 4 Global Origin Corridors */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CORRIDORS.map((corridor) => {
              const Icon = corridor.Icon;
              return (
                <div
                  key={corridor.code}
                  className="group flex flex-col justify-between overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#112587]/40 hover:shadow-md"
                >
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-[6px] bg-[#f4f6fc] px-2.5 py-1 font-[var(--font-body)] text-[10.5px] font-bold tracking-[0.9px] text-[#112587] uppercase">
                        {corridor.code}
                      </span>
                      <div className="flex size-8 items-center justify-center rounded-[8px] bg-[#0e237c] text-white">
                        <Icon className="size-4" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="mt-4 font-[var(--font-heading)] text-[17px] font-bold text-[#161b2a] transition-colors group-hover:text-[#112587]">
                      {corridor.region}
                    </h3>
                    <p className="mt-1 font-[var(--font-body)] text-[13px] leading-[19px] text-[#555b6e]">
                      {corridor.hubs}
                    </p>
                  </div>

                  <div className="border-t border-[#e5e7eb] bg-[#f8f9fb] px-5 py-3 text-[11.5px] font-semibold text-[#112587]">
                    {corridor.mode}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tier 3: 3 Compliance & Routing Assurance Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {ASSURANCE_CARDS.map((card) => {
              const Icon = card.Icon;
              return (
                <div
                  key={card.title}
                  className="flex items-start gap-3.5 rounded-[12px] border border-[#e5e7eb] border-t-2 border-t-[#1e8e5a] bg-white p-5 shadow-xs"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-[8px] bg-[#e6f5ee] text-[#1e8e5a]">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-[var(--font-heading)] text-[15px] font-bold text-[#161b2a]">
                      {card.title}
                    </h3>
                    <p className="mt-1 font-[var(--font-body)] text-[13px] leading-[20px] text-[#555b6e]">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
