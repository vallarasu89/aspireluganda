import credentialsDownloadIcon from '../../assets/icons/about/credentials-download.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CONTACT_INFO } from '../../constants/navigation';
import { COMPANY_CREDENTIALS } from '../../constants/aboutData';

export function CompanyDetailsSection() {
  return (
    <section
      id="company-details"
      aria-labelledby="company-details-heading"
      className="bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="flex flex-col gap-6 rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-cta)] sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[var(--color-surface-tint)] pb-6 lg:flex-row lg:items-center">
            <div>
              <p className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
                VERIFIED COMPLIANCE
              </p>
              <h2
                id="company-details-heading"
                className="pt-1.5 font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
              >
                Official Company Credentials
              </h2>
              <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                Registered in the Republic of Uganda under the Companies Act.
              </p>
            </div>

            <a
              href={`${CONTACT_INFO.emailHref}?subject=Company%20Profile%20Request%20-%20Aspirel%20Uganda%20Limited`}
              className="inline-flex h-[48px] shrink-0 items-center justify-center gap-1.5 rounded-[8px] bg-[var(--color-primary)] px-6 font-[var(--font-heading)] text-[16px] font-normal leading-[24px] tracking-[0.16px] text-[var(--color-white)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-primary-hover)]"
            >
              <img
                src={credentialsDownloadIcon}
                alt=""
                width={13.33}
                height={13.33}
                aria-hidden="true"
                className="shrink-0"
              />
              <span>Download Company Profile (PDF)</span>
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COMPANY_CREDENTIALS.map((cred) => (
              <div
                key={cred.id}
                className="flex flex-col gap-1 rounded-[4px] bg-[var(--color-surface-tint-soft)] p-4"
              >
                <p className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                  {cred.label}
                </p>
                <p className={`leading-[26px] ${cred.valueFontClass} ${cred.valueColorClass}`}>
                  {cred.value}
                </p>
                <p
                  className={`font-[var(--font-body)] text-[14px] leading-[22px] ${cred.subtextColorClass}`}
                >
                  {cred.subtext}
                </p>
              </div>
            ))}
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
