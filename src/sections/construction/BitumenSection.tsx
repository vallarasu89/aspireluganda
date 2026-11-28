import bitumenDrumsImg from '../../assets/images/construction/bitumen-drums.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { BITUMEN_GRADES } from '../../constants/constructionData';

export function BitumenSection() {
  return (
    <section
      id="bitumen"
      aria-labelledby="bitumen-heading"
      className="scroll-mt-36 bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex max-w-[672px] flex-col gap-1">
            <p className="font-[var(--font-body)] text-[16px] font-semibold uppercase leading-[24px] tracking-[0.8px] text-[var(--color-primary)]">
              PAVEMENT &amp; ASPHALT MATERIALS
            </p>
            <h2
              id="bitumen-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Bitumen for Road Works
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
              Certified refinery grades guaranteed for penetration index, softening point, and
              ductility under tropical heat and heavy axial traffic loads.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-[12px] bg-[var(--color-on-dark)] px-3 py-1 font-[var(--font-body)] text-[14px] font-semibold leading-[22px] text-[var(--color-primary)] sm:text-[16px] sm:leading-[24px]">
              Bulk Bowsers
            </span>
            <span className="rounded-[12px] bg-[var(--color-on-dark)] px-3 py-1 font-[var(--font-body)] text-[14px] font-semibold leading-[22px] text-[var(--color-primary)] sm:text-[16px] sm:leading-[24px]">
              200L Steel Drums
            </span>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Left Bitumen Grades List */}
          <FadeInView className="flex flex-col gap-4 rounded-[16px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)] lg:col-span-7">
            {BITUMEN_GRADES.map((grade) => (
              <div key={grade.id} className="flex items-start gap-4">
                <div className="flex size-[48px] shrink-0 items-center justify-center rounded-[8px] bg-[var(--color-surface-tint)]">
                  {grade.codeText ? (
                    <span className="font-[var(--font-heading)] text-[14px] font-bold leading-[20px] text-[var(--color-primary)]">
                      {grade.codeText}
                    </span>
                  ) : grade.icon ? (
                    <img
                      src={grade.icon}
                      alt=""
                      width={grade.iconWidth}
                      height={grade.iconHeight}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                  ) : null}
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-ink-dark)]">
                      {grade.title}
                    </h3>
                    <span
                      className={`rounded-[2px] px-2 py-0.5 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] ${grade.badgeClasses}`}
                    >
                      {grade.badge}
                    </span>
                  </div>
                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    {grade.description}
                  </p>
                </div>
              </div>
            ))}
          </FadeInView>

          {/* Right Packaging & Refinery Card */}
          <FadeInView delay={0.08} className="flex flex-col gap-4 lg:col-span-5">
            <div className="h-[240px] overflow-hidden rounded-[16px] shadow-[var(--shadow-cta)]">
              <img
                src={bitumenDrumsImg}
                alt="200L steel bitumen drums staged for highway construction delivery"
                width={488}
                height={240}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-4 rounded-[16px] bg-[var(--color-primary)] p-6 text-[var(--color-white)]">
              <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-accent-light)]">
                Refinery Batch Test Certificates
              </h3>
              <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)]">
                Every shipment includes certified batch lab tests detailing penetration, softening
                point (Ring &amp; Ball), solubility in trichloroethylene, and flash point testing
                matching BS EN 12591 standards.
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div>
                  <p className="font-[var(--font-body)] text-[14px] font-semibold leading-[22px] text-[var(--color-white)]">
                    Standard Drum Weight
                  </p>
                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)]">
                    180 kg – 200 kg net
                  </p>
                </div>

                <a
                  href="#project-supply"
                  className="inline-flex h-[40px] items-center justify-center rounded-[4px] bg-[var(--color-accent)] px-4 font-[var(--font-body)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-[var(--color-accent-text)] transition-colors hover:bg-[var(--color-accent-hover)]"
                >
                  Inquire Rates
                </a>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
