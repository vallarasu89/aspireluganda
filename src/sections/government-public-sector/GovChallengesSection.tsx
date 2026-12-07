import { CheckCircle2, FileCheck2, Layers, Truck } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';

const CHALLENGES = [
  {
    id: 'quotations',
    icon: FileCheck2,
    title: 'Clear, Compliant Quotations',
    description:
      'Formal itemized proforma quotations, full URA tax compliance clearances, and complete audit documentation matching rigid PPDA standards without hidden contingencies.',
    footer: 'Audit-ready proformas within 24h',
  },
  {
    id: 'consolidation',
    icon: Layers,
    title: 'Many Lines, One Single Supplier',
    description:
      'Consolidating IT systems, specialized testing labs, civil infrastructure supplies, and executive office furniture into a single institutional master contract.',
    footer: 'Unified institutional invoicing',
  },
  {
    id: 'fulfillment',
    icon: Truck,
    title: 'Guaranteed Nationwide Fulfillment',
    description:
      'Reliable mobilization and staging directly to all district headquarters, municipal public works yards, and remote power utility project sites throughout Uganda.',
    footer: 'All 135+ Ugandan districts covered',
  },
];

export function GovChallengesSection() {
  return (
    <section
      id="challenges"
      aria-labelledby="gov-challenges-heading"
      className="border-b border-[#e5e7eb] bg-[#f4f5fc] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="max-w-[672px]">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              INSTITUTIONAL RELIABILITY
            </p>
          </div>
          <h2
            id="gov-challenges-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
          >
            Challenges We Address in Public Sourcing
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
            Eliminating compliance bottlenecks, delivery discrepancies, and multi-vendor overhead
            with transparent framework operations.
          </p>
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
                  <div className="mt-6 flex items-center gap-2 border-t border-[#f1f5f9] pt-4">
                    <CheckCircle2 size={15} aria-hidden="true" className="shrink-0 text-[#112587]" />
                    <span className="font-[var(--font-body)] text-[12px] font-semibold tracking-[0.02em] text-[#112587]">
                      {item.footer}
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
