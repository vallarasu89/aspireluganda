import { FadeInView } from '../../components/common/MotionPrimitives';
import { ProcessStepItem } from '../../components/common/ProcessStepItem';

const WORKFLOW_STEPS = [
  {
    step: 1,
    title: 'Consult',
    description:
      'We review your technical specifications, BOQ documents, Autodesk user counts, or project site constraints to recommend precise matches.',
  },
  {
    step: 2,
    title: 'Source',
    description:
      'Leveraging direct manufacturer alliances (Autodesk, Topcon, UNRA-certified road mills), we ensure authentic grade and guaranteed price locks.',
  },
  {
    step: 3,
    title: 'Supply',
    description:
      'Instant digital provisioning for software licenses, and organized batch logistics straight to your Kampala office or upcountry project campsite.',
  },
  {
    step: 4,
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
      className="bg-[#faf8ff] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <FadeInView className="mx-auto max-w-[540px] text-center">
          <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.2px] text-[#112587] sm:text-[11.5px]">
            STRUCTURED DELIVERY METHOD
          </p>
          <h2
            id="how-we-work-heading"
            className="mt-2 font-[var(--font-heading)] text-[26px] font-bold leading-tight text-[#161b2a] xs:text-[30px] sm:text-[34px] lg:text-[36px]"
          >
            How we work with you
          </h2>
          <p className="mt-2.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[#555b6e] sm:text-[15px]">
            A dependable 4-phase framework engineered to align technical requirements with timely
            field supply.
          </p>
        </FadeInView>

        {/* 4-Phase Steps Grid using Reusable ProcessStepItem */}
        <div className="mt-8 grid grid-cols-1 gap-7 sm:mt-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-7">
          {WORKFLOW_STEPS.map((item, index) => (
            <ProcessStepItem
              key={item.step}
              step={item.step}
              title={item.title}
              description={item.description}
              delay={index * 0.08}
              className="mx-auto max-w-[340px] sm:max-w-none"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
