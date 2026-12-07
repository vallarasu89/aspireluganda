import { Layers, MapPin, ShieldCheck } from 'lucide-react';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';

const CHALLENGES = [
  {
    id: 'vendor-fragmentation',
    icon: Layers,
    title: 'Vendor Fragmentation',
    description:
      'Eliminating the overhead of dealing with dozens of separate micro-suppliers by consolidating IT, furniture, stationery, and power into one single, reconciled invoice.',
  },
  {
    id: 'donor-audit',
    icon: ShieldCheck,
    title: 'Compliance & Donor Audit Rigor',
    description:
      'Full URA EFRIS fiscalized invoicing, complete tax clearance documentation, and transparent procurement trails required by international donors, UN agencies, and corporate boards.',
  },
  {
    id: 'field-logistics',
    icon: MapPin,
    title: 'Branch & Field Office Logistics',
    description:
      'Scheduled deliveries coordinated smoothly across central Kampala headquarters and remote regional field stations in Gulu, Arua, Mbarara, and Moroto without delivery loss.',
  },
];

export function CorporateNgoChallengesSection() {
  return (
    <section
      id="challenges"
      aria-labelledby="corporate-ngo-challenges-heading"
      className="border-b border-[#e5e7eb] bg-white/90 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              OVERCOMING BOTTLENECKS
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="corporate-ngo-challenges-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Institutional Procurement Challenges
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Navigating multi-vendor overhead, donor compliance mandates, and distributed field hubs
            demands a centralized partner with verified local infrastructure.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CHALLENGES.map((item, index) => {
            const Icon = item.icon;
            return (
              <MotionCard
                key={item.id}
                delay={index * 0.07}
                hoverY={-5}
                className={`group relative flex flex-col gap-4 overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white p-6 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)] ${
                  index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 text-[#112587] transition-colors duration-300 group-hover:bg-[#112587] group-hover:text-white">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="font-[var(--font-heading)] text-[19px] font-bold leading-[26px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                  {item.title}
                </h3>
                <p className="font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                  {item.description}
                </p>
              </MotionCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
