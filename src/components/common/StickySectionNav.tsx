import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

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
  /** Keep pills in a single horizontal scrollable strip with left/right arrow buttons when overflowing. */
  scrollableWithArrows?: boolean;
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
  scrollableWithArrows = false,
}: StickySectionNavProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [scrollState, setScrollState] = useState({
    hasOverflow: false,
    canScrollLeft: false,
    canScrollRight: false,
  });

  const syncScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el || !scrollableWithArrows) return;
    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    const hasOverflow = maxScrollLeft > 4;
    const canScrollLeft = el.scrollLeft > 4;
    const canScrollRight = el.scrollLeft < maxScrollLeft - 4;
    setScrollState((prev) =>
      prev.hasOverflow === hasOverflow &&
      prev.canScrollLeft === canScrollLeft &&
      prev.canScrollRight === canScrollRight
        ? prev
        : { hasOverflow, canScrollLeft, canScrollRight }
    );
  }, [scrollableWithArrows]);

  useEffect(() => {
    if (!scrollableWithArrows) return undefined;
    const el = scrollRef.current;
    if (!el) return undefined;

    syncScrollState();
    const observer = new ResizeObserver(syncScrollState);
    observer.observe(el);
    window.addEventListener('resize', syncScrollState);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', syncScrollState);
    };
  }, [scrollableWithArrows, syncScrollState, items.length]);

  const scrollByDirection = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(160, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  const renderItems = () =>
    items.map((item) => {
      const isActive = activeId !== undefined && activeId === item.id;
      return (
        <a
          key={item.id}
          href={item.href}
          onClick={(event) => {
            onSelect?.(item.id);
            if (scrollableWithArrows) {
              event.currentTarget.scrollIntoView({
                behavior: 'smooth',
                inline: 'nearest',
                block: 'nearest',
              });
            }
          }}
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
    });

  return (
    <nav id={id} aria-label={ariaLabel} className={navClassName}>
      <div className={containerClassName}>
        {scrollableWithArrows ? (
          <>
            {prefix}
            <div className="flex min-w-0 flex-1 items-center gap-1.5">
              {scrollState.hasOverflow && (
                <button
                  type="button"
                  onClick={() => scrollByDirection(-1)}
                  disabled={!scrollState.canScrollLeft}
                  aria-label="Scroll sections left"
                  className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#112587] shadow-2xs transition-all hover:border-[#112587] hover:bg-[#112587] hover:text-white disabled:cursor-default disabled:opacity-35 disabled:hover:border-[#e5e7eb] disabled:hover:bg-white disabled:hover:text-[#112587]"
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                </button>
              )}

              <div
                ref={scrollRef}
                onScroll={syncScrollState}
                className={`min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${listClassName}`}
              >
                {renderItems()}
              </div>

              {scrollState.hasOverflow && (
                <button
                  type="button"
                  onClick={() => scrollByDirection(1)}
                  disabled={!scrollState.canScrollRight}
                  aria-label="Scroll sections right"
                  className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#112587] shadow-2xs transition-all hover:border-[#112587] hover:bg-[#112587] hover:text-white disabled:cursor-default disabled:opacity-35 disabled:hover:border-[#e5e7eb] disabled:hover:bg-white disabled:hover:text-[#112587]"
                >
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </>
        ) : (
          <div className={listClassName}>
            {prefix}
            {renderItems()}
          </div>
        )}

        {rightSlot}
      </div>
    </nav>
  );
}
