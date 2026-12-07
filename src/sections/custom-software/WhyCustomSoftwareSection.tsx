import { Building2, Server, ShieldCheck } from 'lucide-react';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { CUSTOM_SOFTWARE_VALUES } from '../../constants/customSoftwareData';

const VALUE_ICONS = [Building2, Server, ShieldCheck];

export function WhyCustomSoftwareSection() {
  return (
    <section
      aria-labelledby="why-custom-software-heading"
      className="border-b border-[#e5e7eb] bg-white/90 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="max-w-[672px]">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              WHY CHOOSE ASPIREL
            </span>
          </div>
          <h2
            id="why-custom-software-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Built for long-term operational control
          </h2>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CUSTOM_SOFTWARE_VALUES.map((item, index) => {
            const Icon = VALUE_ICONS[index % VALUE_ICONS.length];
            return (
              <MotionCard
                key={item.id}
                delay={index * 0.07}
                hoverY={-5}
                className="group relative flex flex-col gap-3.5 overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white p-6 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 text-[#112587] transition-colors duration-300 group-hover:bg-[#112587] group-hover:text-white">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="font-[var(--font-heading)] text-[19px] font-bold leading-[26px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                  {item.title}
                </h3>
                <p className="font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                  {item.description}
                </p>
              </MotionCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
