import { Mail } from 'lucide-react';
import trainingImg from '../../assets/images/all images/training-onboarding.webp';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { CAREER_TRACKS } from '../../constants/aboutData';
import { CONTACT_INFO } from '../../constants/navigation';

export function CareersSection() {
  return (
    <section
      id="careers"
      aria-labelledby="careers-heading"
      className="border-b border-[#e5e7eb] bg-white/85 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Team & Training Photo */}
          <FadeInView x={-28} y={24} duration={0.7} className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-[#0f172a] shadow-xs">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={trainingImg}
                  alt="Aspirel Uganda engineers and specialists in technical onboarding session"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#0f172a]/85 via-[#0f172a]/20 to-transparent p-6">
                <div>
                  <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1px] text-[#e8c265]">
                    KAMPALA TALENT HUB
                  </p>
                  <p className="mt-1 font-[var(--font-heading)] text-[16px] font-bold text-white">
                    Engineering, Software &amp; Commercial Specialists
                  </p>
                </div>
              </div>
            </div>
          </FadeInView>

          {/* Right Copy, Tracks & Application Box */}
          <FadeInView y={34} delay={0.1} duration={0.68} className="flex flex-col gap-5 lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                JOIN THE FIRM
              </p>
            </div>

            <h2
              id="careers-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[34px] lg:text-[38px]"
            >
              Careers at Aspirel Uganda
            </h2>

            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[#4b5563]">
              We are constantly seeking motivated engineering graduates, certified software
              specialists, commercial sales professionals, and supply-chain logistics specialists to
              fuel our East African expansion.
            </p>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {CAREER_TRACKS.map((track, idx) => (
                <MotionCard
                  key={track.id}
                  delay={0.08 + idx * 0.06}
                  hoverY={-5}
                  className="flex items-center gap-2.5 rounded-[8px] border border-[#e5e7eb] bg-[#f8f9fb] px-3 py-3 transition-colors hover:border-[#112587]/40 hover:bg-white hover:shadow-xs"
                >
                  <img
                    src={track.icon}
                    alt=""
                    width={track.iconWidth}
                    height={track.iconHeight}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <span className="font-[var(--font-heading)] text-[13px] font-semibold leading-[19px] text-[#161b2a]">
                    {track.label}
                  </span>
                </MotionCard>
              ))}
            </div>

            <div className="mt-1 flex flex-col items-start justify-between gap-4 rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fb] p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-[var(--font-heading)] text-[17px] font-bold text-[#161b2a]">
                  Open Application
                </h3>
                <p className="mt-0.5 font-[var(--font-body)] text-[13.5px] text-[#4b5563]">
                  Submit your resume and credentials directly to our HR team ({CONTACT_INFO.email})
                </p>
              </div>
              <a
                href={`${CONTACT_INFO.emailHref}?subject=Career%20Application%20-%20Aspirel%20Uganda`}
                className="inline-flex h-[44px] shrink-0 items-center justify-center gap-2 rounded-[6px] bg-[#112587] px-5 font-[var(--font-heading)] text-[14px] font-semibold text-white transition-colors hover:bg-[#0d1d6b]"
              >
                <Mail size={15} aria-hidden="true" />
                <span>Send your CV</span>
              </a>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
