import { useState } from 'react';
import pillPartnerIcon from '../../assets/icons/office/pill-partner.svg';
import { StickySectionNav } from '../../components/common/StickySectionNav';
import { OFFICE_PILL_NAV } from '../../constants/officeEventData';

export function OfficeStickyNavSection() {
  const [activeId, setActiveId] = useState(OFFICE_PILL_NAV[0]?.id ?? 'stationery');

  return (
    <StickySectionNav
      ariaLabel="Office, Home & Event categories"
      items={OFFICE_PILL_NAV}
      activeId={activeId}
      onSelect={setActiveId}
      invertActiveIcon
      navClassName="border-b border-[#e2e8f0] bg-white/90 py-3 backdrop-blur-md"
      containerClassName="mx-auto flex max-w-[var(--container-width)] items-center justify-between gap-4 overflow-x-auto px-4 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      listClassName="flex items-center gap-1.5"
      pillClassName="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-4 font-[var(--font-heading)] text-[13px] font-semibold whitespace-nowrap transition-colors"
      activePillClassName="bg-[#0f172a] text-white"
      inactivePillClassName="text-[#475569] hover:bg-[#f1f5f9] hover:text-[#0f172a]"
      rightSlot={
        <div className="hidden items-center gap-1.5 pl-4 xl:flex">
          <img
            src={pillPartnerIcon}
            alt=""
            width={10.67}
            height={13.33}
            aria-hidden="true"
            className="shrink-0"
          />
          <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] whitespace-nowrap text-[#64748b]">
            Institutional Partner
          </span>
        </div>
      }
    />
  );
}
