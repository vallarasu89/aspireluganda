import brochureBadgeIcon from '../../assets/icons/autodesk/brochure-badge.svg';
import brochureDownloadIcon from '../../assets/icons/autodesk/brochure-download.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { BROCHURES_LIST } from '../../constants/autodeskData';

export function BrochuresSection() {
  return (
    <section
      id="brochures"
      aria-labelledby="brochures-heading"
      className="bg-[var(--color-surface-tint-soft)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-1.5">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-primary)]">
              DOCUMENTATION &amp; SPECS
            </p>
            <h2
              id="brochures-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Technical Brochures &amp; Product Guides
            </h2>
            <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-muted)]">
              Download comprehensive software sheets, system requirement matrices, and
              collection summaries.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-1.5">
            <img
              src={brochureBadgeIcon}
              alt=""
              width={15}
              height={15}
              aria-hidden="true"
            />
            <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
              Official 2024 Release PDFs
            </span>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BROCHURES_LIST.map((brochure, index) => (
            <FadeInView key={brochure.id} delay={index * 0.05} className="flex">
              <article className="flex w-full flex-col justify-between overflow-hidden rounded-[8px] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]">
                <div className="relative h-[176px] w-full overflow-hidden bg-[var(--color-surface-tint)]">
                  <img
                    src={brochure.image}
                    alt={brochure.imageAlt}
                    width={286}
                    height={176}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-[2px] px-2 py-1 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-white)] ${brochure.badgeBgClass}`}
                  >
                    {brochure.badgeText}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                      {brochure.title}
                    </h3>
                    <p className="font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-muted)]">
                      {brochure.description}
                    </p>
                  </div>

                  <a
                    href="#autodesk-quote-form"
                    className="inline-flex h-[44px] w-full items-center justify-center gap-1.5 rounded-[4px] bg-[var(--color-surface-tint)] font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-colors hover:bg-[var(--color-border)]"
                  >
                    <img
                      src={brochureDownloadIcon}
                      alt=""
                      width={12}
                      height={12}
                      aria-hidden="true"
                    />
                    <span>Download (PDF)</span>
                  </a>
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
