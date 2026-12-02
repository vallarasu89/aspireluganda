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
          {PARTNERSHIP_VALUE_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="flex flex-col justify-between rounded-xl border border-[#e6e9f8] bg-white p-7 shadow-[0_1px_2px_rgba(17,37,135,0.04)]"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#eaedff]">
                  <img
                    src={PILLAR_ICON_MAP[pillar.iconKey]}
                    alt=""
                    aria-hidden="true"
                    className="h-6 w-6 object-contain"
                  />
                </div>
                <h3 className="mt-5 font-['Poppins'] text-xl font-semibold text-[#161b2a]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[22px] text-[#555b6e]">
                  {pillar.description}
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-[#f0f2fb] pt-5">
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
