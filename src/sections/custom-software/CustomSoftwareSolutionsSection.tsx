import { FadeInView } from '../../components/common/MotionPrimitives';
import { CUSTOM_SOFTWARE_SOLUTIONS } from '../../constants/customSoftwareData';
import { SoftwareSolutionCard } from './SoftwareSolutionCard';

export function CustomSoftwareSolutionsSection() {
  return (
    <section
      id="software-solutions"
      aria-labelledby="software-solutions-heading"
      className="scroll-mt-24 border-b border-[#e5e7eb] bg-[#f8f9fb]/90 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="flex max-w-[720px] flex-col gap-2.5">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              SERVICES &amp; SOLUTIONS
            </span>
          </div>
          <h2
            id="software-solutions-heading"
            className="font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Customised systems we build
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Core enterprise management applications tailored around your organisation’s workflows,
            staff permissions, and reporting requirements.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CUSTOM_SOFTWARE_SOLUTIONS.map((solution, index) => (
            <SoftwareSolutionCard key={solution.id} solution={solution} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
