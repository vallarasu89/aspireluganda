import { useState } from 'react';
import filterSlidersIcon from '../../assets/icons/technology/filter-sliders.svg';
import { TECH_PILL_NAV_ITEMS } from '../../constants/technologyData';

export function TechStickyNavSection() {
  const [activeId, setActiveId] = useState<string>('design-software');

  return (
    <nav
      aria-label="Technology catalog sections"
      className="sticky top-[120px] z-30 border-b border-[var(--color-border)] bg-white/95 shadow-[var(--shadow-sm)] backdrop-blur-[12px]"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] items-center gap-2 overflow-x-auto px-4 py-2 sm:px-8">
        <div className="flex shrink-0 items-center gap-1 pr-1">
          <img
            src={filterSlidersIcon}
            alt=""
            width={12}
            height={12}
            aria-hidden="true"
            className="shrink-0"
          />
          <span className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-muted)]">
            FILTER:
          </span>
        </div>

        {TECH_PILL_NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setActiveId(item.id)}
              className={`shrink-0 rounded-[12px] px-4 py-1 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] transition-colors ${
                isActive
                  ? 'bg-[var(--color-primary)] text-[var(--color-white)]'
                  : 'bg-[var(--color-surface-alt)] text-[var(--color-muted)] hover:bg-[var(--color-surface-tint)] hover:text-[var(--color-primary)]'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
