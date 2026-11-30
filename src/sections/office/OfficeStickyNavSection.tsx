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
      listClassName="flex items-center gap-1.5 py-1"
      pillClassName="inline-flex h-9 items-center gap-1.5 rounded-[12px] px-4 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] whitespace-nowrap transition-colors"
      activePillClassName="bg-[var(--color-secondary)] text-[var(--color-white)] shadow-[var(--shadow-xs)]"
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
          <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] whitespace-nowrap text-[var(--color-muted)]">
            Institutional Partner
          </span>
        </div>
      }
    />
  );
}
