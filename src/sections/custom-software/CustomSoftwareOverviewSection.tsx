import devAccessIcon from '../../assets/icons/software-licensing/dev-access.svg';
import devCloudIcon from '../../assets/icons/software-licensing/dev-cloud.svg';
import customErpVisualImg from '../../assets/images/software-licensing/custom-erp-visual.png';
import { FadeInView } from '../../components/common/MotionPrimitives';

export function CustomSoftwareOverviewSection() {
  return (
    <section
      id="software-overview"
      aria-labelledby="software-overview-heading"
      className="bg-[var(--color-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
        <FadeInView className="flex flex-col items-start gap-4 lg:col-span-6">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
            OPERATIONAL ALIGNMENT
          </p>
          <h2
            id="software-overview-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Built for East African operational realities
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Off-the-shelf software often burdens Ugandan enterprises with unnecessary recurring
            costs and mismatched workflows. Aspirel delivers lean, web-based systems engineered
            around your exact field procurement rules, warehouse tracking, and multi-tier
            authorisations.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <div className="flex items-center gap-2">
              <img src={devCloudIcon} alt="" width={18} height={13} aria-hidden="true" />
              <span className="font-[var(--font-body)] text-[14px] font-semibold text-[var(--color-ink-dark)]">
                Local Hosting / Cloud
              </span>
            </div>
            <div className="flex items-center gap-2">
              <img src={devAccessIcon} alt="" width={13} height={17.5} aria-hidden="true" />
              <span className="font-[var(--font-body)] text-[14px] font-semibold text-[var(--color-ink-dark)]">
                Granular Access Controls
              </span>
            </div>
          </div>
        </FadeInView>

        <FadeInView delay={0.08} className="lg:col-span-6">
          <div className="overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-md)]">
            <img
              src={customErpVisualImg}
              alt="Custom business software analytics and team collaboration"
              width={608}
              height={340}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
