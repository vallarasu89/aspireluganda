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
                className={`group relative flex flex-col justify-between gap-4 overflow-hidden rounded-[12px] border border-[#e5e7eb] border-l-4 border-l-[#112587] bg-white p-6 shadow-xs transition-all duration-300 hover:border-l-[#e8c265] hover:shadow-md ${
                  index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-[#eaedff] text-[#112587] transition-colors duration-300 group-hover:bg-[#112587] group-hover:text-[#e8c265]">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <span className="font-[var(--font-heading)] text-[24px] font-extrabold leading-none text-[#112587]/15 transition-colors duration-300 group-hover:text-[#e8c265]/70">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-[var(--font-heading)] text-[19px] font-bold leading-[26px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                    {item.description}
                  </p>
                </div>
              </MotionCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
