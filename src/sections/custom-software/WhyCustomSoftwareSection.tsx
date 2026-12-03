import { Building2, Server, ShieldCheck } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CUSTOM_SOFTWARE_VALUES } from '../../constants/customSoftwareData';

const VALUE_ICONS = [Building2, Server, ShieldCheck];

export function WhyCustomSoftwareSection() {
  return (
    <section
      aria-labelledby="why-custom-software-heading"
      className="bg-[var(--color-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="max-w-[672px]">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
            WHY CHOOSE ASPIREL
          </p>
          <h2
            id="why-custom-software-heading"
            className="mt-1.5 font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Built for long-term operational control
          </h2>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CUSTOM_SOFTWARE_VALUES.map((item, index) => {
            const Icon = VALUE_ICONS[index % VALUE_ICONS.length];
            return (
              <FadeInView
                key={item.id}
                delay={index * 0.06}
                className="flex flex-col gap-3 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-6"
              >
                <div className="flex size-11 items-center justify-center rounded-[8px] bg-[var(--color-surface-tint)] text-[var(--color-primary)]">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-ink-dark)]">
                  {item.title}
                </h3>
                <p className="font-[var(--font-body)] text-[14.5px] leading-[22px] text-[var(--color-muted)]">
                  {item.description}
                </p>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
