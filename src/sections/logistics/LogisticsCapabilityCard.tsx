import { CheckCircle2, Globe2, PackageCheck, ShieldCheck, Truck } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import type { LogisticsCapabilityItem } from '../../types/logistics';

const CAPABILITY_ICONS = [Globe2, PackageCheck, Truck, ShieldCheck];

interface LogisticsCapabilityCardProps {
  capability: LogisticsCapabilityItem;
  index: number;
}

export function LogisticsCapabilityCard({ capability, index }: LogisticsCapabilityCardProps) {
  const Icon = CAPABILITY_ICONS[index % CAPABILITY_ICONS.length];

  return (
    <FadeInView delay={index * 0.05} className="flex">
      <article className="flex w-full flex-col justify-between gap-5 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-primary)]/30 hover:shadow-[var(--shadow-md)]">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex size-12 items-center justify-center rounded-[8px] bg-[var(--color-primary)] text-white">
              <Icon size={22} aria-hidden="true" />
            </div>
            <span className="rounded-full bg-[var(--color-surface-alt)] px-3 py-1 font-[var(--font-body)] text-[11px] font-semibold uppercase tracking-[0.4px] text-[var(--color-primary)]">
              {capability.category}
            </span>
          </div>

          <h3 className="font-[var(--font-heading)] text-[20px] font-bold leading-[28px] text-[var(--color-ink-dark)]">
            {capability.title}
          </h3>

          <p className="font-[var(--font-body)] text-[14.5px] leading-[22px] text-[var(--color-muted)]">
            {capability.description}
          </p>
        </div>

        <ul className="flex flex-col gap-2 border-t border-[var(--color-border)] pt-4">
          {capability.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckCircle2
                size={15}
                aria-hidden="true"
                className="shrink-0 text-[var(--color-primary)]"
              />
              <span className="font-[var(--font-body)] text-[13.5px] text-[var(--color-body)]">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </article>
    </FadeInView>
  );
}
