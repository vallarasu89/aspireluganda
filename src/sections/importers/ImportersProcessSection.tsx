import { FadeInView } from '../../components/common/MotionPrimitives';

const PROCESS_STEPS = [
  {
    step: '1',
    title: 'Submit Stock List / Spec',
    description:
      'Share your BOQ, SKU list, or technical specifications with target quantities and destination.',
  },
  {
    step: '2',
    title: 'OEM Sourcing & Consolidation',
    description:
      'We lock in factory pricing across multiple product lines and consolidate into a single shipment.',
  },
  {
    step: '3',
    title: 'Proforma & Trade Documentation',
    description:
      'Receive a unified proforma invoice, URA EFRIS tax compliance, and export/import paperwork.',
  },
  {
    step: '4',
    title: 'Regional Dispatch & Handover',
    description:
      'Tracked dispatch from Kampala or Mombasa/Entebbe ports directly to your warehouse.',
  },
];

export function ImportersProcessSection() {
  return (
    <section
      id="sourcing-process"
      aria-labelledby="importers-process-heading"
      className="border-b border-[#e5e7eb] bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[640px] text-center">
          <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.4px] text-[#112587]">
            HOW IT WORKS
          </p>
          <h2
            id="importers-process-heading"
            className="mt-2 font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[34px]"
          >
            4-Step Regional Sourcing Process
          </h2>
        </FadeInView>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12%] right-[12%] top-6 hidden h-[1px] bg-[#dbe0ff] lg:block"
          />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <FadeInView key={item.step} delay={idx * 0.06} className="flex flex-col items-center text-center">
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e8c265] font-[var(--font-heading)] text-[16px] font-bold text-[#161b2a] shadow-xs">
                  {item.step}
                </div>
                <h3 className="mt-5 font-[var(--font-heading)] text-[16.5px] font-bold leading-[23px] text-[#161b2a]">
                  {item.title}
                </h3>
                <p className="mt-2 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#555b6e]">
                  {item.description}
                </p>
              </FadeInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
