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
      navClassName="border-b border-[#e5e7eb] bg-white py-2 shadow-[0_4px_14px_-6px_rgba(15,23,42,0.06)]"
      containerClassName="mx-auto flex max-w-[var(--container-width)] items-center gap-2 px-4 sm:px-8"
      listClassName="flex flex-nowrap items-center gap-1.5 py-0.5"
      pillClassName="shrink-0 whitespace-nowrap rounded-[8px] border px-3 py-1.5 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.3px] transition-all duration-200 sm:px-3.5"
      scrollableWithArrows
      activePillClassName="border-[#112587] bg-[#112587] text-white shadow-xs"
      inactivePillClassName="border-[#e5e7eb] bg-[#f8f9fb] text-[#4b5563] hover:border-[#112587]/40 hover:bg-white hover:text-[#112587]"
      rightSlot={
        <div className="hidden shrink-0 items-center gap-2 pl-4 lg:flex">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#1e8e5a] opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-[#1e8e5a]" />
          </span>
          <span className="font-[var(--font-body)] text-[13px] font-medium leading-[18px] text-[#4b5563]">
            Kampala Desk Active
          </span>
        </div>
      }
      prefix={
        <div className="mr-0.5 flex shrink-0 items-center gap-1.5 border-r border-[#e5e7eb] pr-2 sm:mr-1 sm:pr-3">
          <img
            src={filterSlidersIcon}
            alt=""
            width={12}
            height={12}
            aria-hidden="true"
            className="shrink-0"
          />
          <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[0.8px] text-[#112587]">
            FILTER:
          </span>
        </div>
      }
    />
  );
}
