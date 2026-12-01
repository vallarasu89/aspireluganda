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
      navClassName="sticky top-[100px] z-30 border-b border-[var(--color-border)] bg-white/95 py-2 shadow-[var(--shadow-xs)] backdrop-blur-[12px] sm:top-[120px]"
      listClassName="flex items-center gap-1.5 py-1"
      activePillClassName="bg-[var(--color-secondary)] text-[var(--color-white)]"
      rightSlot={
        <div className="hidden shrink-0 items-center gap-2 pl-4 lg:flex">
          <span aria-hidden="true" className="size-2 rounded-full bg-[#1e8e5a]" />
          <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] whitespace-nowrap text-[var(--color-muted)]">
            URA e-Invoicing Ready
          </span>
        </div>
      }
    />
  );
}
