import kitBadgeIcon from '../../assets/icons/office/kit-badge.svg';
import kitBtnIcon from '../../assets/icons/office/kit-btn-icon.svg';
import kitchenwareImg from '../../assets/images/office/kitchenware.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { KITCHEN_FEATURES } from '../../constants/officeEventData';

export function KitchenHomeSection() {
  return (
    <section
      id="kitchen"
      aria-labelledby="kitchen-heading"
      className="scroll-mt-36 bg-[var(--color-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-12">
        {/* 16:9 Image Column */}
        <FadeInView className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-[8px] bg-[var(--color-surface-tint)] shadow-[var(--shadow-xl)]">
            <img
              src={kitchenwareImg}
              alt="Kitchenware and home-use catering products"
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="absolute right-4 top-4 rounded-[4px] bg-[var(--color-primary)] px-3 py-1.5 shadow-[var(--shadow-xs)]">
              <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-white)]">
                Institutional &amp; Hospitality Ready
              </span>
            </div>
          </div>
        </FadeInView>

        {/* Text Column */}
        <FadeInView delay={0.1} className="flex flex-col items-start gap-4 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-[12px] bg-[var(--color-surface-tint)] px-3 py-1">
            <img
              src={kitBadgeIcon}
              alt=""
              width={12.41}
              height={13.33}
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-primary)]">
              Catering &amp; Hospitality Gear
            </span>
          </div>

          <h2
            id="kitchen-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-primary)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Kitchenware and home-use products
          </h2>

          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)] sm:text-[17px] sm:leading-[27.63px]">
            Equip office kitchens, canteens, hotels and homes with quality kitchenware and home-use
            products. We provide commercial durable appliances, heavy cooking pans, dining service
            sets, and sanitary disposal dispensers.
          </p>

          <ul className="flex w-full flex-col gap-2 rounded-[8px] bg-[var(--color-surface-alt)] p-4">
            {KITCHEN_FEATURES.map((feat) => (
              <li key={feat.id} className="flex items-center gap-2.5">
                <img
                  src={feat.icon}
                  alt=""
                  width={feat.iconWidth}
                  height={feat.iconHeight}
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span className="font-[var(--font-body)] text-[15px] font-semibold leading-[24px] text-[var(--color-ink-dark)] sm:text-[16px] sm:leading-[26px]">
                  {feat.label}
                </span>
              </li>
            ))}
          </ul>

          <div className="pt-1">
            <Button href="#corporate-orders" variant="primary" className="!px-6 shadow-[var(--shadow-xs)]">
              <img
                src={kitBtnIcon}
                alt=""
                width={13.33}
                height={16.67}
                aria-hidden="true"
                className="shrink-0"
              />
              <span>Request a quote</span>
            </Button>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
