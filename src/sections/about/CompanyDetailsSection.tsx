import { Download } from 'lucide-react';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { COMPANY_CREDENTIALS } from '../../constants/aboutData';
import { CONTACT_INFO } from '../../constants/navigation';

export function CompanyDetailsSection() {
  const featured = COMPANY_CREDENTIALS.slice(0, 2);
  const secondary = COMPANY_CREDENTIALS.slice(2);

  return (
    <section
      id="company-details"
      aria-labelledby="company-details-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb]/85 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-10 px-4 sm:px-8">
        <FadeInView
          y={34}
          duration={0.68}
          className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div>
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                VERIFIED COMPLIANCE
              </p>
            </div>
            <h2
              id="company-details-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[34px] lg:text-[38px]"
            >
              Official Company Credentials
            </h2>
            <p className="mt-2 font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#4b5563]">
              Registered in the Republic of Uganda under the Companies Act.
            </p>
          </div>

          <a
            href={`${CONTACT_INFO.emailHref}?subject=Company%20Profile%20Request%20-%20Aspirel%20Uganda%20Limited`}
            className="inline-flex h-[46px] shrink-0 items-center justify-center gap-2 rounded-[6px] bg-[#112587] px-6 font-[var(--font-heading)] text-[14px] font-semibold text-white transition-colors hover:bg-[#0d1d6b]"
          >
            <Download size={15} aria-hidden="true" />
            <span>Download Company Profile (PDF)</span>
          </a>
        </FadeInView>

        {/* Row 1: 2 Wide Featured Cards (White + Deep Navy Contrast) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {featured.map((cred, idx) => (
            <MotionCard key={cred.id} delay={idx * 0.1} hoverY={-7} className="flex">
              <div
                className={`flex w-full flex-col justify-between rounded-[12px] border border-t-4 p-7 transition-shadow duration-300 hover:shadow-[0_20px_38px_-16px_rgba(15,23,42,0.22)] ${
                  idx === 1
                    ? 'border-[#1e293b] border-t-[#e8c265] bg-[#0f172a] text-white'
                    : 'border-[#e5e7eb] border-t-[#112587] bg-white text-[#161b2a]'
                }`}
              >
                <p
                  className={`font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1px] ${
                    idx === 1 ? 'text-[#e8c265]' : 'text-[#112587]'
                  }`}
                >
                  {cred.label}
                </p>
                <p
                  className={`mt-3 font-[var(--font-heading)] text-[22px] font-bold leading-[1.3] tabular-nums sm:text-[24px] ${
                    idx === 1 ? 'text-white' : 'text-[#161b2a]'
                  }`}
                >
                  {cred.value}
                </p>
                <p
                  className={`mt-2 font-[var(--font-body)] text-[14px] leading-[22px] ${
                    idx === 1 ? 'text-[#cbd5e1]' : 'text-[#4b5563]'
                  }`}
                >
                  {cred.subtext}
                </p>
              </div>
            </MotionCard>
          ))}
        </div>

        {/* Row 2: 4 Clean Supporting Credential Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {secondary.map((cred, idx) => (
            <MotionCard key={cred.id} delay={0.14 + idx * 0.08} hoverY={-6} className="flex">
              <div className="flex w-full flex-col justify-between rounded-[12px] border border-[#e5e7eb] bg-white p-6 transition-all duration-300 hover:border-[#112587]/40 hover:shadow-[0_16px_32px_-16px_rgba(17,37,135,0.16)]">
                <div>
                  <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.9px] text-[#64748b]">
                    {cred.label}
                  </p>
                  <p
                    className={`mt-2.5 tabular-nums leading-[24px] ${cred.valueFontClass} ${cred.valueColorClass}`}
                  >
                    {cred.value}
                  </p>
                </div>
                <p
                  className={`mt-3 border-t border-[#f1f5f9] pt-3 font-[var(--font-body)] text-[13px] leading-[20px] ${cred.subtextColorClass}`}
                >
                  {cred.subtext}
                </p>
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
