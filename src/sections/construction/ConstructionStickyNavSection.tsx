import { useState } from 'react';
import navDispatchTruckIcon from '../../assets/icons/construction/nav-dispatch-truck.svg';
import { StickySectionNav } from '../../components/common/StickySectionNav';
import { CONSTRUCTION_PILL_NAV } from '../../constants/constructionData';

export function ConstructionStickyNavSection() {
  const [activeId, setActiveId] = useState<string>(CONSTRUCTION_PILL_NAV[0].id);

  return (
    <StickySectionNav
      id="menu"
      ariaLabel="Construction supplies sections"
      items={CONSTRUCTION_PILL_NAV}
      activeId={activeId}
      onSelect={setActiveId}
      navClassName="border-b border-[#e2e8f0] bg-white/90 py-3 backdrop-blur-md"
      containerClassName="mx-auto flex max-w-[var(--container-width)] items-center justify-between gap-4 overflow-x-auto px-4 sm:px-8"
      listClassName="flex items-center gap-1.5"
      pillClassName="inline-flex shrink-0 items-center rounded-full px-4 py-1.5 font-[var(--font-heading)] text-[13px] font-semibold whitespace-nowrap transition-colors"
      activePillClassName="bg-[#0f172a] text-white"
      inactivePillClassName="text-[#475569] hover:bg-[#f1f5f9] hover:text-[#0f172a]"
      rightSlot={
        <div className="hidden shrink-0 items-center gap-1.5 lg:flex">
          <img
            src={navDispatchTruckIcon}
            alt=""
            width={14.67}
            height={10.67}
            aria-hidden="true"
            className="shrink-0"
          />
          <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[#64748b]">
            Dispatch: Direct site haulage upcountry
          </span>
        </div>
      }
    />
  );
}
