import { ArrowRight, Cpu, ShieldAlert, Wrench } from 'lucide-react';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';

const CHALLENGES = [
  {
    id: 'cam-software',
    icon: Cpu,
    title: 'Modern Design & CAM Software',
    description:
      'Transitioning to 3D parametric modelling, factory floor simulation, and CNC toolpath programming with Inventor and Fusion. Eliminating engineering design errors prior to factory floor fabrication.',
    tag: 'Autodesk PDMC Stack',
  },
  {
    id: 'shift-safety',
    icon: ShieldAlert,
    title: 'Shift Safety & Zero-Downtime HSE',
    description:
      'Continuous supplies of certified personal protective equipment, chemical spill kits, and heavy floor safety signage to maintain strict national workplace safety compliance across full operating shifts.',
    tag: 'ISO Compliant PPE',
  },
  {
    id: 'spare-parts',
    icon: Wrench,
    title: 'Uninterrupted Spare Parts Supply',
    description:
      'Rapid sourcing of industrial bearings, flexible couplings, heavy-duty pumps, ductile valves, and electrical switchgear components without incurring catastrophic line stoppages or assembly delays.',
    tag: 'Emergency MRO Routing',
  },
];

export function ManufacturingChallengesSection() {
  return (
    <section
      id="challenges"
      aria-labelledby="manufacturing-challenges-heading"
      className="border-b border-[#e5e7eb] bg-white/90 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-[640px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                PRODUCTION CONTINUITY
              </span>
            </div>
            <h2
              id="manufacturing-challenges-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
            >
              Overcoming Operational Plant Challenges
            </h2>
          </div>

          <p className="max-w-[460px] font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#4b5563]">
            Mitigating downtime, streamlining technical drafting workflows, and maintaining rigorous
            institutional health and safety standards across Uganda&apos;s manufacturing sector.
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
                className={`group relative flex flex-col justify-between gap-5 overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white p-6 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)] ${
                  index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <div className="flex flex-col gap-3.5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 text-[#112587] transition-colors duration-300 group-hover:bg-[#112587] group-hover:text-white">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-[19px] font-bold leading-[26px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                    {item.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 border-t border-[#e5e7eb] pt-3.5 font-[var(--font-body)] text-[13px] font-semibold text-[#112587]">
                  <span>{item.tag}</span>
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </div>
              </MotionCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
