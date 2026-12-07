import devAccessIcon from '../../assets/icons/software-licensing/dev-access.svg';
import devCloudIcon from '../../assets/icons/software-licensing/dev-cloud.svg';
import customErpVisualImg from '../../assets/images/software-licensing/custom-erp-visual-banner.jpg';
import { FadeInView } from '../../components/common/MotionPrimitives';

export function CustomSoftwareOverviewSection() {
  return (
    <section
      id="software-overview"
      aria-labelledby="software-overview-heading"
      className="border-b border-[#e5e7eb] bg-white/90 py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        <FadeInView className="flex flex-col items-start gap-4 lg:col-span-6">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              OPERATIONAL ALIGNMENT
            </span>
          </div>

          <h2
            id="software-overview-heading"
            className="font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Built for East African operational realities
          </h2>

          <p className="font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Off-the-shelf software often burdens Ugandan enterprises with unnecessary recurring
            costs and mismatched workflows. Aspirel delivers lean, web-based systems engineered
            around your exact field procurement rules, warehouse tracking, and multi-tier
            authorisations.
          </p>

          <div className="mt-2 grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="group flex items-center gap-3 rounded-[14px] border border-[#e5e7eb] bg-[#f8f9fb] p-3.5 transition-colors hover:border-[#112587]/40 hover:bg-white">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 transition-colors duration-300 group-hover:bg-[#112587]">
                <img
                  src={devCloudIcon}
                  alt=""
                  width={18}
                  height={13}
                  aria-hidden="true"
                  className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                />
              </div>
              <span className="font-[var(--font-heading)] text-[14px] font-bold text-[#161b2a]">
                Local Hosting / Cloud
              </span>
            </div>

            <div className="group flex items-center gap-3 rounded-[14px] border border-[#e5e7eb] bg-[#f8f9fb] p-3.5 transition-colors hover:border-[#112587]/40 hover:bg-white">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 transition-colors duration-300 group-hover:bg-[#112587]">
                <img
                  src={devAccessIcon}
                  alt=""
                  width={13}
                  height={17.5}
                  aria-hidden="true"
                  className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                />
              </div>
              <span className="font-[var(--font-heading)] text-[14px] font-bold text-[#161b2a]">
                Granular Access Controls
              </span>
            </div>
          </div>
        </FadeInView>

        <FadeInView delay={0.08} className="lg:col-span-6">
          <div className="group overflow-hidden rounded-[20px] border border-[#e5e7eb] bg-[#0f172a] shadow-[0_24px_48px_-18px_rgba(15,23,42,0.2)]">
            <img
              src={customErpVisualImg}
              alt="Custom business software analytics and team collaboration"
              width={608}
              height={340}
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
