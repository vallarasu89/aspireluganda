import pillCertifiedIcon from '../../assets/icons/industrial/pill-certified.svg';
import { StickySectionNav } from '../../components/common/StickySectionNav';
import { INDUSTRIAL_PILL_NAV } from '../../constants/industrialData';

export function IndustrialStickyNavSection() {
  return (
    <StickySectionNav
      id="menu"
      ariaLabel="Industrial categories"
      items={INDUSTRIAL_PILL_NAV}
      navClassName="sticky top-[100px] z-30 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 shadow-[var(--shadow-xs)] sm:top-[120px] sm:px-8"
      containerClassName="mx-auto flex max-w-[var(--container-width)] items-center justify-between gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      listClassName="flex items-center gap-2"
      prefix={
        <span className="pr-1 font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.48px] whitespace-nowrap text-[var(--color-muted)]">
          JUMP TO CATEGORY:
        </span>
      }
      rightSlot={
        <div className="hidden items-center gap-1.5 xl:flex">
          <img
            src={pillCertifiedIcon}
            alt=""
            width={12}
            height={15}
            aria-hidden="true"
            className="shrink-0"
          />
          <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] whitespace-nowrap text-[var(--color-muted)]">
            ISO 9001 &amp; CE Certified Inventory
          </span>
        </div>
      }
    />
  );
}
