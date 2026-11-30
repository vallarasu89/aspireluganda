import { useEffect, useState } from 'react';
import { StickySectionNav } from '../../components/common/StickySectionNav';
import { SECURITY_NAV_ITEMS } from '../../constants/securityData';
import deskIcon from '../../assets/icons/security/pill-desk.svg';

const NAV_ITEMS = SECURITY_NAV_ITEMS.map((item) => ({
  id: item.id,
  label: item.label,
  href: `#${item.id}`,
}));

export function SecurityStickyNavSection() {
  const [activeId, setActiveId] = useState<string>(SECURITY_NAV_ITEMS[0].id);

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

    for (const item of SECURITY_NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <StickySectionNav
      ariaLabel="Security and communications categories"
      items={NAV_ITEMS}
      activeId={activeId}
      onSelect={setActiveId}
      navClassName="sticky top-[100px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md sm:top-[120px]"
      containerClassName="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-3"
      listClassName="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5"
      pillClassName="shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors"
      activePillClassName="bg-[#1a2881] text-white shadow-sm"
      inactivePillClassName="bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
      rightSlot={
        <div className="hidden lg:flex shrink-0 items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1">
          <img src={deskIcon} alt="" className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-[11.5px] font-semibold text-emerald-800">
            Procurement Desk Active
          </span>
        </div>
      }
    />
  );
}
