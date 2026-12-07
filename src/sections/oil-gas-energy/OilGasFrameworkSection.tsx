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

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-7 hidden border-t border-dashed border-[#e8c265]/35 lg:block"
          />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, idx) => (
              <FadeInView key={step.number} delay={idx * 0.06}>
                <article className="group relative flex h-full flex-col items-start">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#e8c265] bg-[#0f172a] font-[var(--font-heading)] text-[16px] font-bold text-[#e8c265] shadow-[0_0_20px_rgba(232,194,101,0.2)] transition-all duration-300 group-hover:bg-[#e8c265] group-hover:text-[#0f172a]">
                    {step.number}
                  </div>

                  <div className="mt-5 flex w-full flex-1 flex-col rounded-[14px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#e8c265]/45 group-hover:bg-white/[0.08]">
                    <span
                      aria-hidden="true"
                      className="mb-3 h-[2px] w-8 bg-[#e8c265]"
                    />
                    <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[25px] text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1]">
                      {step.description}
                    </p>
                  </div>
                </article>
              </FadeInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
