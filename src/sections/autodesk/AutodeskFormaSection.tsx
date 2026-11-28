import formaCloudBadgeIcon from '../../assets/icons/autodesk/forma-cloud-badge.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { FORMA_PRODUCTS } from '../../constants/autodeskData';
import { SoftwareProductTileCard } from './SoftwareProductTileCard';

export function AutodeskFormaSection() {
  return (
    <section
      id="autodesk-forma"
      aria-labelledby="forma-heading"
      className="bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-start">
          <div className="flex max-w-[672px] flex-col items-start gap-1">
            <div className="inline-flex items-center gap-2 rounded-[12px] bg-[var(--color-surface-tint)] px-3 py-1">
              <img
                src={formaCloudBadgeIcon}
                alt=""
                width={13.33}
                height={10.67}
                aria-hidden="true"
              />
              <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-primary)]">
                Cloud-Native Early Planning Solution
              </span>
            </div>

            <h2
              id="forma-heading"
              className="mt-1 font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Autodesk Forma
            </h2>

            <p className="pt-1 font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-muted)]">
              Harness real-time AI-powered analytics to design sustainable,
              high-performing urban developments from the initial conceptual stage.
              Seamlessly connect to Revit for continuous BIM execution.
            </p>
          </div>

          <aside className="w-full max-w-[384px] rounded-[8px] bg-[var(--color-surface-tint)] p-4">
            <h3 className="font-[var(--font-body)] text-[16px] font-semibold leading-[24px] tracking-[0.16px] text-[var(--color-primary)]">
              Why Forma for Uganda?
            </h3>
            <p className="mt-1 font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-body)]">
              Rapidly model urban heat island impact, Kampala solar exposure, natural
              ventilation corridors, and land-use efficiency before breaking ground.
            </p>
          </aside>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FORMA_PRODUCTS.map((product, index) => (
            <FadeInView key={product.id} delay={index * 0.05} className="flex">
              <div className="w-full">
                <SoftwareProductTileCard
                  item={product}
                  iconBoxSize="md"
                  paddingClass="p-6"
                />
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
