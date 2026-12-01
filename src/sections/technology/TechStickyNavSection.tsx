import { useState } from 'react';
import filterSlidersIcon from '../../assets/icons/technology/filter-sliders.svg';
import { StickySectionNav } from '../../components/common/StickySectionNav';
import { TECH_PILL_NAV_ITEMS } from '../../constants/technologyData';

export function TechStickyNavSection() {
  const [activeId, setActiveId] = useState<string>('design-software');

  return (
    <StickySectionNav
      ariaLabel="Technology catalog sections"
      items={TECH_PILL_NAV_ITEMS}
      activeId={activeId}
      onSelect={setActiveId}
      navClassName="sticky top-[120px] z-30 border-b border-[var(--color-border)] bg-white/95 shadow-[var(--shadow-sm)] backdrop-blur-[12px]"
      containerClassName="mx-auto flex max-w-[var(--container-width)] items-center gap-2 overflow-x-auto px-4 py-2 sm:px-8"
      listClassName="flex items-center gap-2"
      pillClassName="shrink-0 rounded-[12px] px-4 py-1 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] transition-colors"
      prefix={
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
      }
    />
  );
}
