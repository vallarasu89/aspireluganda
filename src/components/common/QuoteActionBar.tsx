import type { ReactNode } from 'react';

export interface QuoteActionBarProps {
  id?: string;
  ariaLabel: string;
  icon?: ReactNode;
  message: ReactNode;
  actions: ReactNode;
  sectionClassName?: string;
  containerClassName?: string;
  actionsClassName?: string;
}

export function QuoteActionBar({
  id,
  ariaLabel,
  icon,
  message,
  actions,
  sectionClassName = 'bg-[var(--color-cream)] px-4 py-3.5 shadow-[var(--shadow-xs)] sm:px-8',
  containerClassName = 'mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-3 lg:flex-row lg:items-center',
  actionsClassName = 'flex flex-wrap items-center gap-2',
}: QuoteActionBarProps) {
  return (
    <section id={id} aria-label={ariaLabel} className={sectionClassName}>
      <div className={containerClassName}>
        <div className="flex items-center gap-3">
          {icon}
          {message}
        </div>
        <div className={actionsClassName}>{actions}</div>
      </div>
    </section>
  );
}
