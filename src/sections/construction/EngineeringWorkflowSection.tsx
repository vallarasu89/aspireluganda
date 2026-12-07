import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Consult',
    description:
      'We review your technical specifications, BOQ documents, Autodesk user counts, or project site constraints to recommend precise matches.',
  },
  {
    step: '02',
    title: 'Source',
    description:
      'Leveraging direct manufacturer alliances (Autodesk, Topcon, UNRA-certified road mills), we ensure authentic grade and guaranteed price locks.',
  },
  {
    step: '03',
    title: 'Supply',
    description:
      'Instant digital provisioning for software licenses, and organized batch logistics straight to your Kampala office or upcountry project campsite.',
  },
  {
    step: '04',
    title: 'Support',
    description:
      'Continuous local onboarding, warranty fulfillment, recalibration of surveying instruments, and managed renewal alerts before project audits.',
  },
];

export function EngineeringWorkflowSection() {
  return (
    <section
      id="how-we-work"
      aria-labelledby="how-we-work-heading"
      className="border-b border-white/10 bg-[#0f172a] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        {/* Centered Header */}
        <FadeInView className="mx-auto flex max-w-[640px] flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              STRUCTURED DELIVERY METHOD
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
          </div>
          <h2
            id="how-we-work-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[40px]"
          >
            How we work with you
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#cbd5e1]">
            A dependable 4-phase framework engineered to align technical requirements with timely
            field supply.
          </p>
        </FadeInView>

        {/* 4-Phase Dark Glass Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
