import aecArrowIcon from '../../assets/icons/autodesk/aec-arrow.svg';
import type { SoftwareProductTile } from '../../types/autodesk';

interface SoftwareProductTileCardProps {
  item: SoftwareProductTile;
  iconBoxSize?: 'sm' | 'md';
  showArrow?: boolean;
  paddingClass?: string;
}

export function SoftwareProductTileCard({
  item,
  iconBoxSize = 'sm',
  showArrow = false,
  paddingClass = 'p-5',
}: SoftwareProductTileCardProps) {
  const iconBoxClasses = iconBoxSize === 'md' ? 'size-[48px]' : 'size-[40px]';

  return (
    <article
      className={`flex h-full flex-col justify-between rounded-[8px] bg-[var(--color-surface)] shadow-[var(--shadow-xs)] transition-shadow duration-200 hover:shadow-[var(--shadow-md)] ${paddingClass}`}
    >
      <div className="flex flex-col items-start gap-1">
        <div
          className={`flex items-center justify-center rounded-[4px] bg-[var(--color-surface-tint)] ${iconBoxClasses}`}
        >
          <img
            src={item.icon}
            alt=""
            width={item.iconWidth}
            height={item.iconHeight}
            aria-hidden="true"
          />
        </div>

        <h3 className="pt-2 font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
          {item.name}
        </h3>

        <p className="font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-muted)]">
          {item.description}
        </p>
      </div>

      {item.tag ? (
        <div className="mt-4 flex items-center justify-between pt-2">
          <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-primary)]">
            {item.tag}
          </span>
          {showArrow ? (
            <img
              src={aecArrowIcon}
              alt=""
              width={12}
              height={12}
              aria-hidden="true"
            />
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
