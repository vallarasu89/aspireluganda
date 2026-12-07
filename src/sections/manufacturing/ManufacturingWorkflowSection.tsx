import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: '1. Consult',
    description:
      'Detailed assessment of machinery nameplates, engineering CAD prerequisites, plant shift volume, or factory safety requirements with in-house technical specialists.',
  },
  {
    step: '02',
    title: '2. Source',
    description:
      'Direct routing to OEM manufacturers, tier-1 software publishers, and global industrial stockists ensuring legitimate serial numbers, test certificates, and full traceability.',
  },
  {
    step: '03',
    title: '3. Supply',
    description:
      'Consolidated freight clearing via Entebbe or Malaba, domestic transport to your factory floor gates, accompanying batch MSDS documentation, and physical delivery sign-offs.',
  },
  {
    step: '04',
    title: '4. Support',
    description:
      'Local technical onboarding, network license troubleshooting, warranty handling, recurring delivery scheduling, and post-installation machinery validation.',
  },
];

export function ManufacturingWorkflowSection() {
  return (
    <section
      id="how-we-work"
      aria-labelledby="manufacturing-workflow-heading"
      className="border-b border-white/10 bg-[#0f172a] py-20 text-white lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[672px] flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              EXECUTION FRAMEWORK
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
          </div>
          <h2
            id="manufacturing-workflow-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[40px]"
          >
            How We Work
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#cbd5e1]">
            A systematic, auditable four-step procurement and engineering workflow built specifically
            for high-capacity industrial plants.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item, index) => (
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
  );
}
