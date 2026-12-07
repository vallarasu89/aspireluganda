import guardrailArrowIcon from '../../assets/icons/construction/guardrail-arrow.svg';
import guardrailCertifiedIcon from '../../assets/icons/construction/guardrail-certified.svg';
import guardrailsHighwayImg from '../../assets/images/construction/guardrails-highway.jpg';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import {
  GUARDRAIL_FEATURES,
  GUARDRAIL_SPEC_ROWS,
} from '../../constants/constructionData';

export function GuardrailsSection() {
  return (
    <section
      id="guardrails"
      aria-labelledby="guardrails-heading"
      className="scroll-mt-24 border-b border-[#e5e7eb] bg-[#f1f5f9]/85 py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-start gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Content Column */}
        <div className="flex flex-col gap-7 lg:col-span-6">
          <FadeInView y={28} duration={0.68} className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                HIGHWAY SAFETY INFRASTRUCTURE
              </span>
            </div>
            <h2
              id="guardrails-heading"
              className="font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
            >
              Road Guardrails &amp; Crash Barriers
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
              Engineered W-beam highway crash barrier systems manufactured in compliance with
              AASHTO M180 and EN 1317 standards to deflect vehicles safely back onto the
              carriageway.
            </p>
          </FadeInView>

          {/* Clean Modern Spec Table */}
          <FadeInView
            y={24}
            delay={0.08}
            duration={0.65}
            className="overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)]"
          >
            {GUARDRAIL_SPEC_ROWS.map((row, idx) => (
              <div
                key={row.label}
                className={`flex flex-col justify-between gap-1 px-5 py-3.5 transition-colors hover:bg-[#f8fafc] sm:flex-row sm:items-center sm:gap-4 ${
                  idx < GUARDRAIL_SPEC_ROWS.length - 1 ? 'border-b border-[#f1f5f9]' : ''
                }`}
              >
                <span className="font-[var(--font-body)] text-[14px] font-semibold text-[#0f172a]">
                  {row.label}
                </span>
                <span className="font-[var(--font-body)] text-[14px] text-[#475569] sm:text-right">
                  {row.value}
                </span>
              </div>
            ))}
          </FadeInView>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {GUARDRAIL_FEATURES.map((feature, idx) => (
              <MotionCard
                key={feature.id}
                delay={0.1 + idx * 0.08}
                hoverY={-5}
                className="group relative flex flex-col gap-2.5 overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white p-5 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 transition-colors duration-300 group-hover:bg-[#112587]">
                    <img
                      src={feature.icon}
                      alt=""
                      width={feature.iconWidth}
                      height={feature.iconHeight}
                      aria-hidden="true"
                      className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                    />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-[16px] font-bold text-[#0f172a]">
                    {feature.title}
                  </h3>
                </div>
                <p className="font-[var(--font-body)] text-[14px] leading-[21px] text-[#475569]">
                  {feature.description}
                </p>
              </MotionCard>
            ))}
          </div>

          <FadeInView y={18} delay={0.18}>
            <a
              href="#project-supply"
              className="group inline-flex items-center gap-2 font-[var(--font-heading)] text-[15px] font-semibold text-[#112587] transition-opacity hover:opacity-80"
            >
              <span>Request Guardrail BOQ Quotation</span>
              <img
                src={guardrailArrowIcon}
                alt=""
                width={14}
                height={12}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
          </FadeInView>
        </div>

        {/* Right Image Column (sticky on desktop) */}
        <div className="lg:sticky lg:top-28 lg:col-span-6">
          <FadeInView x={24} y={20} duration={0.7}>
            <div className="group relative overflow-hidden rounded-[20px] bg-[#0f172a] shadow-[0_24px_48px_-18px_rgba(15,23,42,0.24)]">
              <img
                src={guardrailsHighwayImg}
                alt="Hot-dip galvanized W-beam highway guardrails installed along an expressway"
                className="aspect-[560/460] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3.5 rounded-[14px] border border-white/15 bg-[#0f172a]/85 px-4 py-3.5 backdrop-blur-md sm:right-auto">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#e8c265]/20">
                  <img
                    src={guardrailCertifiedIcon}
                    alt=""
                    width={18}
                    height={18}
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-[var(--font-heading)] text-[14px] font-bold text-[#e8c265]">
                    AASHTO M180 &amp; EN 1317 Certified
                  </span>
                  <span className="font-[var(--font-body)] text-[12.5px] text-[#cbd5e1]">
                    Full assembly kits stocked in Kampala
                  </span>
                </div>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
