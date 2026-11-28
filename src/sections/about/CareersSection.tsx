import careersBadgeIcon from '../../assets/icons/about/careers-badge.svg';
import careersSendCvIcon from '../../assets/icons/about/careers-send-cv.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CONTACT_INFO } from '../../constants/navigation';
import { CAREER_TRACKS } from '../../constants/aboutData';

export function CareersSection() {
  return (
    <section
      id="careers"
      aria-labelledby="careers-heading"
      className="bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="rounded-[8px] bg-[var(--color-on-dark)] p-6 shadow-[var(--shadow-xs)] sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
            {/* Left Copy & Tracks */}
            <div className="flex flex-col gap-4 lg:col-span-8">
              <div className="flex items-center gap-1.5">
                <img
                  src={careersBadgeIcon}
                  alt=""
                  width={16.67}
                  height={16.67}
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
                  JOIN THE FIRM
                </span>
              </div>

              <h2
                id="careers-heading"
                className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
              >
                Careers at Aspirel Uganda
              </h2>

              <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)]">
                We are constantly seeking motivated engineering graduates, certified software
                specialists, commercial sales professionals, and supply-chain logistics specialists
                to fuel our East African expansion.
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1 sm:grid-cols-4">
                {CAREER_TRACKS.map((track) => (
                  <div
                    key={track.id}
                    className="flex items-center gap-1.5 rounded-[4px] bg-[var(--color-surface)] p-2 shadow-[var(--shadow-xs)]"
                  >
                    <img
                      src={track.icon}
                      alt=""
                      width={track.iconWidth}
                      height={track.iconHeight}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                    <span className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-ink-dark)]">
                      {track.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Open Application Card */}
            <div className="lg:col-span-4">
              <div className="flex flex-col gap-2 rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)]">
                <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-ink-dark)]">
                  Open Application
                </h3>
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  Submit your resume and credentials directly to our HR team:
                </p>

                <a
                  href={`${CONTACT_INFO.emailHref}?subject=Career%20Application%20-%20Aspirel%20Uganda`}
                  className="mt-1 inline-flex h-[48px] w-full items-center justify-center gap-1.5 rounded-[8px] bg-[var(--color-primary)] px-4 font-[var(--font-body)] text-[16px] font-semibold leading-[24px] tracking-[0.16px] text-[var(--color-white)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-primary-hover)]"
                >
                  <img
                    src={careersSendCvIcon}
                    alt=""
                    width={15.83}
                    height={13.33}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <span>Send your CV</span>
                </a>

                <p className="pt-1 text-center font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  {CONTACT_INFO.email}
                </p>
              </div>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
