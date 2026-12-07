import { useEffect, useState } from 'react';
import { StickySectionNav } from '../../components/common/StickySectionNav';
import { LICENSING_PILL_NAV } from '../../constants/softwareLicensingData';

export function LicensingStickyNavSection() {
  const [activeId, setActiveId] = useState<string>(LICENSING_PILL_NAV[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );

    for (const item of LICENSING_PILL_NAV) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <StickySectionNav
      ariaLabel="Software licensing and support sections"
      items={LICENSING_PILL_NAV}
      activeId={activeId}
      onSelect={setActiveId}
      invertActiveIcon
      navClassName="border-b border-[#e5e7eb] bg-white py-2 shadow-[0_4px_14px_-6px_rgba(15,23,42,0.06)]"
      containerClassName="mx-auto flex max-w-[var(--container-width)] items-center justify-between gap-2 px-4 sm:px-8"
      listClassName="flex flex-nowrap items-center gap-1.5 py-0.5"
      pillClassName="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[8px] border px-3 py-1.5 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.3px] transition-all duration-200 sm:px-3.5"
      activePillClassName="border-[#112587] bg-[#112587] text-white shadow-xs"
      inactivePillClassName="border-[#e5e7eb] bg-[#f8f9fb] text-[#4b5563] hover:border-[#112587]/40 hover:bg-white hover:text-[#112587]"
      scrollableWithArrows
      rightSlot={
        <div className="hidden shrink-0 items-center gap-2 pl-4 lg:flex">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#1e8e5a] opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-[#1e8e5a]" />
          </span>
          <span className="font-[var(--font-body)] text-[13px] font-medium leading-[18px] text-[#4b5563]">
            URA e-Invoicing Ready
          </span>
        </div>
      }
    />
  );
}
