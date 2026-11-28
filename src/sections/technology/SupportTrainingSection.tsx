import supportSlaBadgeIcon from '../../assets/icons/technology/support-sla-badge.svg';
import supportCheckIcon from '../../assets/icons/technology/support-check.svg';
import supportPhoneIcon from '../../assets/icons/technology/support-phone.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CONTACT_INFO } from '../../constants/navigation';
import { SUPPORT_PILLARS, SUPPORT_SLA_ITEMS } from '../../constants/technologyData';

export function SupportTrainingSection() {
  return (
    <section
      id="support-training"
      aria-labelledby="support-training-heading"
      className="scroll-mt-36 bg-[var(--color-primary)] py-16 text-[var(--color-white)] lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Column */}
          <FadeInView className="flex flex-col items-start lg:col-span-7">
            <p className="pb-1 font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-accent-light)]">
              GUARANTEED OPERATIONAL CONTINUITY
            </p>
            <h2
              id="support-training-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-white)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Local Software Support &amp; Professional Engineer Training
            </h2>
            <p className="mt-3 max-w-[672px] font-[var(--font-body)] text-[16px] leading-[27.63px] text-[var(--color-on-dark)] sm:text-[17px]">
              Software licenses are only as valuable as your team&apos;s capability to operate
              them. Every technology package from Aspirel includes authentic vendor activation,
              Kampala-based engineer desk assistance, and hands-on operational training.
            </p>

            <div className="mt-7 grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
              {SUPPORT_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="flex flex-col gap-1 rounded-[8px] bg-[var(--color-secondary)] p-4"
                >
                  <div className="mb-1 flex h-[24px] items-center">
                    <img
                      src={pillar.icon}
                      alt=""
                      width={24}
                      height={24}
                      aria-hidden="true"
                      className="h-[22px] w-auto object-contain"
                    />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-white)]">
                    {pillar.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </FadeInView>

          {/* Right SLA Card */}
          <FadeInView delay={0.1} className="lg:col-span-5">
            <div className="flex flex-col gap-1 rounded-[16px] bg-[var(--color-surface)] p-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] sm:p-8">
              <div className="flex items-center gap-1.5">
                <img
                  src={supportSlaBadgeIcon}
                  alt=""
                  width={22.01}
                  height={20}
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-primary)]">
                  ASPIREL CUSTOMER CARE SLA
                </span>
              </div>

              <h3 className="pt-1 font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-ink-dark)]">
                Book an On-Site Consultation
              </h3>

              <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                Have our solutions engineers audit your software licenses, train staff on CAD/BIM
                tools, or test Topcon surveying gear directly on your site.
              </p>

              <ul className="flex flex-col gap-2 py-5">
                {SUPPORT_SLA_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <img
                      src={supportCheckIcon}
                      alt=""
                      width={13.5}
                      height={13.5}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                    <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-body)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-[8px] bg-[var(--color-primary)] px-4 font-[var(--font-body)] text-[16px] font-semibold leading-[24px] tracking-[0.16px] text-[var(--color-white)] shadow-[var(--shadow-cta)] transition-colors hover:bg-[var(--color-primary-hover)]"
              >
                <img
                  src={supportPhoneIcon}
                  alt=""
                  width={15}
                  height={15}
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span>Call Support Desk: {CONTACT_INFO.phone}</span>
              </a>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
