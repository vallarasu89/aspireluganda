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
      className="scroll-mt-36 border-b border-[#1e293b] bg-[#0b1120] py-8 text-white lg:py-10"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <FadeInView className="flex flex-col items-start lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#e8c265]">
                GUARANTEED OPERATIONAL CONTINUITY
              </p>
            </div>
            <h2
              id="support-training-heading"
              className="mt-2 font-[var(--font-heading)] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-white sm:text-[34px] lg:text-[40px]"
            >
              Local Software Support &amp; Professional Engineer Training
            </h2>
            <p className="mt-2.5 max-w-[672px] font-[var(--font-body)] text-[14.5px] leading-[24px] text-[#cbd5e1] sm:text-[16px] sm:leading-[26px]">
              Software licenses are only as valuable as your team&apos;s capability to operate
              them. Every technology package from Aspirel includes authentic vendor activation,
              Kampala-based engineer desk assistance, and hands-on operational training.
            </p>

            <div className="mt-5 grid w-full grid-cols-1 gap-3.5 md:grid-cols-3">
              {SUPPORT_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="flex flex-col gap-1.5 rounded-[12px] border border-white/12 bg-[#162038] p-4 transition-colors hover:border-[#e8c265]/50 hover:bg-[#1a2642]"
                >
                  <div className="mb-0.5 flex h-[24px] items-center">
                    <img
                      src={pillar.icon}
                      alt=""
                      width={24}
                      height={24}
                      aria-hidden="true"
                      className="h-[22px] w-auto object-contain"
                    />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-[16.5px] font-bold leading-[24px] text-white">
                    {pillar.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#cbd5e1]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </FadeInView>

          {/* Right SLA Card */}
          <FadeInView delay={0.1} className="lg:col-span-5">
            <div className="overflow-hidden rounded-[16px] border border-white/15 bg-white text-[#161b2a] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)]">
              <div className="border-b-[2px] border-[#e8c265] bg-[#0f172a] px-5 py-4 text-white sm:px-6">
                <div className="flex items-center gap-2">
                  <img
                    src={supportSlaBadgeIcon}
                    alt=""
                    width={20}
                    height={18}
                    aria-hidden="true"
                    className="shrink-0 brightness-0 invert"
                  />
                  <span className="font-[var(--font-body)] text-[11px] font-bold uppercase leading-[16px] tracking-[1px] text-[#e8c265]">
                    ASPIREL CUSTOMER CARE SLA
                  </span>
                </div>
                <h3 className="mt-1.5 font-[var(--font-heading)] text-[20px] font-bold leading-[28px] text-white">
                  Book an On-Site Consultation
                </h3>
              </div>

              <div className="flex flex-col p-5 sm:p-6">
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#4b5563]">
                  Have our solutions engineers audit your software licenses, train staff on CAD/BIM
                  tools, or test Topcon surveying gear directly on your site.
                </p>

                <ul className="flex flex-col gap-2 py-4">
                  {SUPPORT_SLA_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#eef1fb]">
                        <img
                          src={supportCheckIcon}
                          alt=""
                          width={12}
                          height={12}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                      </span>
                      <span className="font-[var(--font-body)] text-[13.5px] leading-[20px] text-[#374151]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#112587] px-3 py-2.5 text-center font-[var(--font-heading)] text-[13px] font-semibold leading-[20px] text-white shadow-sm transition-colors hover:bg-[#0d1d6b] sm:px-4 sm:text-[14.5px]"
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
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
