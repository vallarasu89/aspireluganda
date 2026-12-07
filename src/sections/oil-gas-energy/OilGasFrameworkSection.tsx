import { FadeInView } from '../../components/common/MotionPrimitives';

const STEPS = [
  {
    number: '01',
    title: 'Technical Review',
    description:
      'Detailed engineering appraisal of tender specs, API/ASTM standards, and Bill of Quantities (BOQ) with full alignment to project QA/QC matrices.',
  },
  {
    number: '02',
    title: 'Certified Sourcing',
    description:
      'Direct global procurement from pre-vetted Tier-1 OEMs with traceable mill test certificates (MTCs), batch serials, and factory acceptance test logs.',
  },
  {
    number: '03',
    title: 'Secure Staging',
    description:
      'Mombasa/Entebbe customs clearance and freight consolidation straight into our secure staging hubs in Kampala, Hoima, and Buliisa depots.',
  },
  {
    number: '04',
    title: 'Traceability & Support',
    description:
      'Rig-site offloading accompanied by complete compliance dossiers, inspection sign-offs, and warranty support with post-delivery engineer assistance.',
  },
];

export function OilGasFrameworkSection() {
  return (
    <section
      id="execution-framework"
      aria-labelledby="oil-gas-framework-heading"
      className="bg-[#0f172a] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[672px] text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              STANDARD OPERATING PROCEDURES
            </p>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
          </div>
          <h2
            id="oil-gas-framework-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[36px]"
          >
            How We Deliver to Energy Projects
          </h2>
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
