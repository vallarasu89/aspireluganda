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
      className="bg-[#faf8ff] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[1.2px] text-[#112587] uppercase">
              Why Partner With Aspirel
            </p>
            <h2
              id="why-partnerships-heading"
              className="mt-2 font-['Poppins'] text-3xl font-semibold tracking-tight text-[#161b2a] sm:text-[36px] sm:leading-[44px]"
            >
              Built on compliance, traceability, and reliability
            </h2>
          </div>
        </FadeInView>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PARTNERSHIP_VALUE_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#dce3f5] bg-white p-7 shadow-[0_4px_18px_rgba(17,37,135,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:shadow-[0_14px_32px_rgba(17,37,135,0.09)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 group-hover:scale-x-100"
              />
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#112587] shadow-xs">
                    <img
                      src={PILLAR_ICON_MAP[pillar.iconKey]}
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-5 object-contain brightness-0 invert"
                    />
                  </div>
                  <span className="font-['Poppins'] text-xs font-bold tracking-[1.2px] text-[#8d96b2]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 font-['Poppins'] text-xl font-bold text-[#161b2a]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[22px] text-[#555b6e]">
                  {pillar.description}
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-[#eef1f8] pt-5">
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
    </section>
  );
}
