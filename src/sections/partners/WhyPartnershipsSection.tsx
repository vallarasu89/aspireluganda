import whyGenuine from '../../assets/icons/partners/why-genuine.svg';
import whyDocs from '../../assets/icons/partners/why-docs.svg';
import whySupply from '../../assets/icons/partners/why-supply.svg';
import whyCheck from '../../assets/icons/partners/why-check.svg';
import { PARTNERSHIP_VALUE_PILLARS } from '../../constants/partnersData';
import type { PartnershipValuePillar } from '../../types/partners';
import { FadeInView } from '../../components/common/MotionPrimitives';

const PILLAR_ICON_MAP: Record<PartnershipValuePillar['iconKey'], string> = {
  genuine: whyGenuine,
  docs: whyDocs,
  supply: whySupply,
};

export function WhyPartnershipsSection() {
  return (
    <section
      aria-labelledby="why-partnerships-heading"
      className="border-b border-[#e5e7eb] bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[700px] text-center">
          <p className="font-[var(--font-body)] text-[11.5px] font-bold tracking-[1.4px] text-[#112587] uppercase">
            WHY PARTNER WITH ASPIREL
          </p>
          <h2
            id="why-partnerships-heading"
            className="mt-2 font-['Poppins'] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[36px]"
          >
            Built on compliance, traceability, and reliability
          </h2>
        </FadeInView>

        <div className="mt-10 rounded-[14px] border border-[#e5e7eb] bg-[#f4f6fc] p-5 shadow-xs sm:p-7 lg:p-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PARTNERSHIP_VALUE_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.id}
                className="flex flex-col justify-between rounded-[10px] border border-[#e8ecf6] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#112587]/35 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#0e237c]">
                      <img
                        src={PILLAR_ICON_MAP[pillar.iconKey]}
                        alt=""
                        aria-hidden="true"
                        className="h-5 w-5 object-contain brightness-0 invert"
                      />
                    </div>
                    <span className="rounded-[6px] border border-[#e8ecf6] bg-[#f4f6fc] px-2.5 py-0.5 font-['Poppins'] text-[11px] font-bold tracking-[0.8px] text-[#112587]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-['Poppins'] text-[17px] font-bold text-[#161b2a]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[21px] text-[#555b6e]">
                    {pillar.description}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#e8ecf6] pt-4">
                  {pillar.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs font-medium text-[#161b2a]">
                      <img
                        src={whyCheck}
                        alt=""
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
