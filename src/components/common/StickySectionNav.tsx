import type { ReactNode } from 'react';

export interface StickyNavItem {
  id: string;
  label: string;
  href: string;
  icon?: string;
  iconWidth?: number;
  iconHeight?: number;
}

export interface StickySectionNavProps {
  id?: string;
  ariaLabel: string;
  items: StickyNavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  prefix?: ReactNode;
  rightSlot?: ReactNode;
  navClassName?: string;
  containerClassName?: string;
  listClassName?: string;
  pillClassName?: string;
  activePillClassName?: string;
  inactivePillClassName?: string;
  invertActiveIcon?: boolean;
}

export function StickySectionNav({
  id,
  ariaLabel,
  items,
  activeId,
  onSelect,
  prefix,
  rightSlot,
  navClassName = 'sticky top-[100px] z-30 border-b border-[var(--color-border)] bg-[var(--color-surface)] py-2 shadow-[var(--shadow-xs)] sm:top-[120px]',
  containerClassName = 'mx-auto flex max-w-[var(--container-width)] items-center justify-between gap-4 overflow-x-auto px-4 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
  listClassName = 'flex items-center gap-1.5',
  pillClassName = 'inline-flex shrink-0 items-center gap-1.5 rounded-[12px] px-4 py-1.5 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] whitespace-nowrap transition-colors',
  activePillClassName = 'bg-[var(--color-primary)] text-[var(--color-white)]',
  inactivePillClassName = 'bg-[var(--color-surface-alt)] text-[var(--color-muted)] hover:bg-[var(--color-surface-tint)] hover:text-[var(--color-primary)]',
  invertActiveIcon = false,
}: StickySectionNavProps) {
  return (
    <nav id={id} aria-label={ariaLabel} className={navClassName}>
      <div className={containerClassName}>
        <div className={listClassName}>
          {prefix}
          {items.map((item) => {
            const isActive = activeId !== undefined && activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={onSelect ? () => onSelect(item.id) : undefined}
                className={`${pillClassName} ${isActive ? activePillClassName : inactivePillClassName}`}
              >
                {item.icon && (
                  <img
                    src={item.icon}
                    alt=""
                    width={item.iconWidth ?? 14}
                    height={item.iconHeight ?? 14}
                    aria-hidden="true"
                    className={invertActiveIcon && isActive ? 'brightness-0 invert' : ''}
                  />
                )}
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>

        {rightSlot}
      </div>
    </nav>
  );
}
