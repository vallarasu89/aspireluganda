import guardrailArrowIcon from '../../assets/icons/construction/guardrail-arrow.svg';
import guardrailCertifiedIcon from '../../assets/icons/construction/guardrail-certified.svg';
import guardrailsHighwayImg from '../../assets/images/construction/guardrails-highway.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import {
  GUARDRAIL_FEATURES,
  GUARDRAIL_SPEC_ROWS,
} from '../../constants/constructionData';

export function GuardrailsSection() {
  return (
    <section
      id="guardrails"
      aria-labelledby="guardrails-heading"
      className="scroll-mt-36 bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Content Column */}
        <FadeInView className="flex flex-col gap-6 lg:col-span-6">
          <div className="flex flex-col gap-2">
            <p className="font-[var(--font-body)] text-[16px] font-semibold uppercase leading-[24px] tracking-[0.8px] text-[var(--color-primary)]">
              HIGHWAY SAFETY INFRASTRUCTURE
            </p>
            <h2
              id="guardrails-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Road Guardrails &amp; Crash Barriers
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
              Engineered W-beam highway crash barrier systems manufactured in compliance with
              AASHTO M180 and EN 1317 standards to deflect vehicles safely back onto the
              carriageway.
            </p>
          </div>

          {/* Spec Table Card */}
          <div className="overflow-hidden rounded-[12px] border border-[var(--color-surface-tint)] bg-[var(--color-surface)] shadow-[var(--shadow-xs)]">
            {GUARDRAIL_SPEC_ROWS.map((row, idx) => (
              <div
                key={row.label}
                className={`flex flex-col justify-between gap-1 px-4 py-3.5 sm:flex-row sm:items-center sm:gap-4 ${
                  idx < GUARDRAIL_SPEC_ROWS.length - 1
                    ? 'border-b border-[var(--color-surface-alt)]'
                    : ''
                }`}
              >
                <span className="font-[var(--font-body)] text-[14px] font-semibold leading-[22px] text-[var(--color-ink-dark)]">
                  {row.label}
                </span>
                <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)] sm:text-right">
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          {/* Feature Mini Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {GUARDRAIL_FEATURES.map((feature) => (
              <div
                key={feature.id}
                className="flex flex-col gap-2 rounded-[12px] border border-[var(--color-surface-tint)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-xs)]"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-[var(--color-surface-tint)]">
                    <img
                      src={feature.icon}
                      alt=""
                      width={feature.iconWidth}
                      height={feature.iconHeight}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-[16px] font-semibold leading-[24px] text-[var(--color-ink-dark)]">
                    {feature.title}
                  </h3>
                </div>
                <p className="font-[var(--font-body)] text-[14px] leading-[20px] text-[var(--color-muted)]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div>
            <a
              href="#project-supply"
              className="inline-flex items-center gap-2 font-[var(--font-heading)] text-[16px] font-semibold leading-[24px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
            >
              <span>Request Guardrail BOQ Quotation</span>
              <img
                src={guardrailArrowIcon}
                alt=""
                width={14}
                height={12}
                aria-hidden="true"
              />
            </a>
          </div>
        </FadeInView>

        {/* Right Image Column */}
        <FadeInView delay={0.1} className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-[24px] shadow-[var(--shadow-md)]">
            <img
              src={guardrailsHighwayImg}
              alt="Hot-dip galvanized W-beam highway guardrails installed along an expressway"
              className="aspect-[560/460] w-full object-cover"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-[14px] border border-[var(--color-white)]/25 bg-[var(--color-ink-dark)]/85 px-4 py-3 backdrop-blur-md sm:right-auto">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/20">
                <img
                  src={guardrailCertifiedIcon}
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-[var(--font-heading)] text-[14px] font-semibold leading-[20px] text-[var(--color-white)]">
                  AASHTO M180 &amp; EN 1317 Certified
                </span>
                <span className="font-[var(--font-body)] text-[12px] leading-[18px] text-[var(--color-on-dark)]">
                  Full assembly kits stocked in Kampala
                </span>
              </div>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
