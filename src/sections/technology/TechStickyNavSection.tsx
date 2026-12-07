import { useState } from 'react';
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
      navClassName="border-b border-[#e2e8f0] bg-white/95 py-3 shadow-[0_6px_24px_-16px_rgba(15,23,42,0.18)] backdrop-blur-md"
      containerClassName="mx-auto flex max-w-[var(--container-width)] items-center justify-between gap-4 overflow-x-auto px-4 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      listClassName="inline-flex items-center gap-1 rounded-full border border-[#e2e8f0] bg-[#f8fafc] p-1"
      pillClassName="inline-flex shrink-0 items-center rounded-full px-4 py-1.5 font-[var(--font-heading)] text-[13px] font-semibold whitespace-nowrap transition-all duration-200"
      activePillClassName="bg-[#112587] text-white shadow-xs"
      inactivePillClassName="text-[#475569] hover:bg-white hover:text-[#0f172a]"
      rightSlot={
        <div className="hidden items-center gap-2 rounded-full border border-[#bbf7d0] bg-[#f0fdf4] px-3.5 py-1.5 xl:flex">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#16a34a] opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-[#16a34a]" />
          </span>
          <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.3px] whitespace-nowrap text-[#166534]">
            Kampala Desk Active
          </span>
        </div>
      }
    />
  );
}
