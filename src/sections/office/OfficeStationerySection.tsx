import statBadgeIcon from '../../assets/icons/office/stat-badge.svg';
import statBtnIcon from '../../assets/icons/office/stat-btn-icon.svg';
import stationeryImg from '../../assets/images/office/stationery.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { STATIONERY_HIGHLIGHTS } from '../../constants/officeEventData';

export function OfficeStationerySection() {
  return (
    <section
      id="stationery"
      aria-labelledby="stationery-heading"
      className="scroll-mt-36 bg-[var(--color-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-12">
        {/* Text Column */}
        <FadeInView className="flex flex-col items-start gap-4 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-[12px] bg-[var(--color-surface-tint)] px-3 py-1">
            <img
              src={statBadgeIcon}
              alt=""
              width={13.03}
              height={13.33}
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-primary)]">
              Procurement Tier 01
            </span>
          </div>

          <h2
            id="stationery-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-primary)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Office stationery
          </h2>

          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)] sm:text-[17px] sm:leading-[27.63px]">
            Keep every desk stocked. We supply office stationery and consumables, from paper, files
            and pens to toner and printing supplies, for single orders or regular replenishment.
          </p>

          <div className="grid w-full grid-cols-1 gap-2 pt-2 sm:grid-cols-2">
            {STATIONERY_HIGHLIGHTS.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-[8px] bg-[var(--color-surface-tint-soft)] p-3 shadow-[var(--shadow-xs)]"
              >
                <img
                  src={item.icon}
                  alt=""
                  width={item.iconWidth}
                  height={item.iconHeight}
                  aria-hidden="true"
                  className="shrink-0"
                />
                <div className="flex flex-col">
                  <span className="font-[var(--font-body)] text-[14px] font-bold leading-[20px] tracking-[0.28px] text-[var(--color-ink-dark)]">
                    {item.title}
                  </span>
                  <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    {item.subtitle}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Button href="#corporate-orders" variant="primary" className="!px-6 shadow-[var(--shadow-xs)]">
              <img
                src={statBtnIcon}
                alt=""
                width={15}
                height={15}
                aria-hidden="true"
                className="shrink-0"
              />
              <span>Request stationery quote</span>
            </Button>
          </div>
        </FadeInView>

        {/* 16:9 Image Column */}
        <FadeInView delay={0.1} className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-[8px] bg-[var(--color-surface-tint)] shadow-[var(--shadow-xl)]">
            <img
              src={stationeryImg}
              alt="Office stationery and consumables stocked for corporate supply"
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-[4px] bg-[var(--color-surface)]/95 px-4 py-2 shadow-[var(--shadow-md)] backdrop-blur-md">
              <span className="size-2.5 rounded-full bg-[var(--color-status-green)]" aria-hidden="true" />
              <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-ink-dark)]">
                Bulk Consumables In Stock • Jinja Rd Depot
              </span>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
