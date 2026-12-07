import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { SECURITY_SUPPORT_CALLOUTS } from '../../constants/securityData';
import supportLabImg from '../../assets/images/security/support-lab.png';
import eyebrowIcon from '../../assets/icons/security/sup-eyebrow.svg';
import ctaIcon from '../../assets/icons/security/sup-cta.svg';
import labBadgeIcon from '../../assets/icons/security/sup-lab-badge.svg';

export function SecuritySupportSection() {
  return (
    <section id="security-support" className="bg-white py-10 sm:py-12 scroll-mt-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[1.2px] text-[#b8963e]">
                <img src={eyebrowIcon} alt="" className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Technical Guidance &amp; Longevity</span>
              </div>

              <h2 className="mt-2 font-[var(--font-heading)] text-[28px] sm:text-[34px] font-bold leading-[1.2] tracking-[-0.5px] text-slate-900">
                Advice and after-sales support
              </h2>

              <p className="mt-4 text-[15.5px] leading-[1.65] text-slate-600">
                Aspirel helps organisations choose the right equipment for site layout and
                operating conditions, with pre-delivery configuration and local warranty coverage in
                Kampala.
              </p>

              <div className="mt-8 space-y-5">
                {SECURITY_SUPPORT_CALLOUTS.map((item) => (
                  <div key={item.id} className="group flex items-start gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 transition-colors duration-300 group-hover:bg-[#112587]">
                      <img
                        src={item.icon}
                        alt=""
                        className="h-5 w-5 transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-heading)] text-[16px] font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[14px] leading-[1.55] text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Button
                  href="#security-rfp"
                  variant="primary"
                  shape="pill"
                  className="gap-2 bg-[#1a2881] hover:bg-[#142068]"
                >
                  <img src={ctaIcon} alt="" className="h-4 w-4 brightness-0 invert" aria-hidden="true" />
                  <span>Ask our technical team</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-lg">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={supportLabImg}
                    alt="Kampala Engineering Lab pre-commissioning and quality assurance"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(15, 23, 42, 0.05) 35%, rgba(15, 23, 42, 0.85) 100%)',
                  }}
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-white">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-sm">
                    <img src={labBadgeIcon} alt="" className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="text-[10.5px] font-bold uppercase tracking-[1px] text-[#f0d88b]">
                      Kampala Engineering Lab
                    </span>
                  </div>
                  <p className="mt-2.5 font-[var(--font-heading)] text-[18px] sm:text-[20px] font-bold leading-snug">
                    Pre-commissioning &amp; Burn-in Quality Assurance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
