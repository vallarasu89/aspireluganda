import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Consult',
    description:
      'Technical scope review, BOQ alignment, institutional site assessments, and multi-office budgetary optimization with procurement heads.',
  },
  {
    step: '02',
    title: 'Source',
    description:
      'OEM-direct procurement, tier-1 authorized distributor allocation, and strict batch quality testing preventing counterfeit risks.',
  },
  {
    step: '03',
    title: 'Supply',
    description:
      'Consolidated dispatch, secure transit to regional field outposts, professional on-site unpacking, assembly, and testing.',
  },
  {
    step: '04',
    title: 'Support',
    description:
      'EFRIS tax documentation clearance, local OEM warranty management, software seat renewals, and dedicated enterprise account rep.',
  },
];

export function CorporateNgoWorkflowSection() {
  return (
    <section
      id="how-we-work"
      aria-labelledby="corporate-ngo-workflow-heading"
      className="border-b border-white/10 bg-[#0f172a] py-20 text-white lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[672px] flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              INSTITUTIONAL FRAMEWORK
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
          </div>
          <h2
            id="corporate-ngo-workflow-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[40px]"
          >
            4-Phase Fulfillment Methodology
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#cbd5e1]">
            A dependable, compliant lifecycle designed to eliminate vendor risk from procurement
            through post-install support.
          </p>
        </FadeInView>

        <div className="relative mt-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-7 hidden border-t border-dashed border-[#e8c265]/35 lg:block"
          />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item, index) => (
              <MotionCard
                key={item.step}
                delay={index * 0.07}
                hoverY={-4}
                className="group relative flex h-full flex-col items-start"
              >
                <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-[#e8c265] bg-[#0f172a] font-[var(--font-heading)] text-[16px] font-bold text-[#e8c265] shadow-[0_0_20px_rgba(232,194,101,0.2)] transition-all duration-300 group-hover:bg-[#e8c265] group-hover:text-[#0f172a]">
                  {item.step}
                </span>

                <div className="mt-5 flex w-full flex-1 flex-col rounded-[14px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-300 group-hover:border-[#e8c265]/45 group-hover:bg-white/[0.08]">
                  <span aria-hidden="true" className="mb-3 h-[2px] w-8 bg-[#e8c265]" />
                  <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[25px] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1]">
                    {item.description}
                  </p>
                </div>
              </MotionCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
