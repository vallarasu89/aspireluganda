import { FadeInView } from '../../components/common/MotionPrimitives';

const STEPS = [
  {
    number: '01',
    title: 'Consult',
    description:
      'Detailed review of your terms of reference, BOQs, or tender specifications. Engineering alignment with certified standards prior to quotation.',
  },
  {
    number: '02',
    title: 'Source',
    description:
      'Direct procurement through vetted Tier-1 OEM factory partnerships, guaranteeing manufacturer compliance and competitive institutional pricing.',
  },
  {
    number: '03',
    title: 'Supply',
    description:
      'Inspected logistical mobilization, accompanied by certified delivery notes, URA EFRIS fiscalized e-invoices, and site offloading protocols.',
  },
  {
    number: '04',
    title: 'Support',
    description:
      'Handover acceptance documentation, comprehensive equipment warranty management, user onboarding, and designated post-delivery support.',
  },
];

export function GovWorkflowSection() {
  return (
    <section
      id="how-we-work"
      aria-labelledby="gov-workflow-heading"
      className="bg-[#0f172a] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[672px] text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              OPERATIONAL PRECISION
            </p>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
          </div>
          <h2
            id="gov-workflow-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[36px]"
          >
            Institutional Delivery Framework
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[26px] text-[#cbd5e1]">
            From technical specification review to warranty handover, every transaction follows a
            documented 4-step governance cycle.
          </p>
        </FadeInView>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, idx) => (
            <FadeInView key={step.number} delay={idx * 0.06}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[16px] border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e8c265]/45 hover:bg-white/[0.07]">
                <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#e8c265] font-[var(--font-heading)] text-[16px] font-bold text-[#0f172a] shadow-xs">
                  {step.number}
                </div>
                <h3 className="mt-5 font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-white">
                  {step.title}
                </h3>
                <p className="mt-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1]">
                  {step.description}
                </p>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
