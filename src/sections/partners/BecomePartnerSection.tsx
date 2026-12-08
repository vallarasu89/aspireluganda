import { ShieldCheck } from 'lucide-react';
import partnerReach from '../../assets/icons/partners/partner-reach.svg';
import partnerInstitutions from '../../assets/icons/partners/partner-institutions.svg';
import partnerSupport from '../../assets/icons/partners/partner-support.svg';
import partnerLegal from '../../assets/icons/partners/partner-legal.svg';
import { BECOME_PARTNER_BENEFITS } from '../../constants/partnersData';
import type { BecomePartnerBenefit } from '../../types/partners';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';

const BENEFIT_ICON_MAP: Record<BecomePartnerBenefit['iconKey'], string> = {
  reach: partnerReach,
  institutions: partnerInstitutions,
  support: partnerSupport,
  legal: partnerLegal,
};

export function BecomePartnerSection() {
  return (
    <section
      id="become-a-partner"
      aria-labelledby="become-partner-heading"
      className="border-b border-white/10 bg-[#0f172a] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="max-w-[680px]">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              MANUFACTURER &amp; OEM ALLIANCES
            </p>
          </div>
          <h2
            id="become-partner-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[40px]"
          >
            Become a Brand Partner
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#cbd5e1]">
            Are you a global manufacturer or authorized distributor looking to establish or expand
            your presence in Uganda and the East African Community? Partner with Aspirel for
            compliant market entry.
          </p>
        </FadeInView>

        {/* 4-Phase / 4-Pillar Dark Glass Benefit Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BECOME_PARTNER_BENEFITS.map((benefit, index) => (
            <MotionCard
              key={benefit.id}
              delay={index * 0.06}
              hoverY={-5}
              className="group relative flex flex-col justify-between gap-5 overflow-hidden rounded-[14px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xs transition-colors duration-300 hover:border-[#e8c265]/50 hover:bg-white/[0.08]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#e8c265] to-[#112587] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#e8c265]/15 font-[var(--font-heading)] text-[15px] font-bold text-[#e8c265] transition-colors duration-300 group-hover:bg-[#e8c265] group-hover:text-[#0f172a]">
                    0{index + 1}
                  </span>
                  <img
                    src={BENEFIT_ICON_MAP[benefit.iconKey]}
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5 object-contain brightness-0 invert opacity-75"
                  />
                </div>
                <h3 className="font-[var(--font-heading)] text-[17px] font-bold leading-[24px] text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#cbd5e1]">
                  {benefit.description}
                </p>
              </div>
              <div className="flex items-center gap-2 border-t border-white/10 pt-3 font-[var(--font-body)] text-[11.5px] font-semibold uppercase tracking-[0.5px] text-[#e8c265]">
                <ShieldCheck className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Authorized Channel</span>
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
