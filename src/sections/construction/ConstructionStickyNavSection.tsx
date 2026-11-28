import { useState } from 'react';
import navDispatchTruckIcon from '../../assets/icons/construction/nav-dispatch-truck.svg';
import { CONSTRUCTION_PILL_NAV } from '../../constants/constructionData';

export function ConstructionStickyNavSection() {
  const [activeId, setActiveId] = useState<string>(CONSTRUCTION_PILL_NAV[0].id);

  return (
    <nav
      id="menu"
      aria-label="Construction supplies sections"
      className="sticky top-[100px] z-30 border-b border-[var(--color-border)] bg-white/95 shadow-[var(--shadow-sm)] backdrop-blur-[8px] sm:top-[120px]"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] items-center justify-between gap-4 overflow-x-auto px-4 py-2 sm:px-8">
        <div className="flex items-center gap-1">
          {CONSTRUCTION_PILL_NAV.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`shrink-0 rounded-[12px] px-4 py-2 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] transition-colors ${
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

        <div className="hidden shrink-0 items-center gap-1.5 lg:flex">
          <img
            src={navDispatchTruckIcon}
            alt=""
            width={14.67}
            height={10.67}
            aria-hidden="true"
            className="shrink-0"
          />
          <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
            Dispatch: Direct site haulage upcountry
          </span>
        </div>
      </div>
    </nav>
  );
}
