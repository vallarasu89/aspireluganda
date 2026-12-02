import corridorEu from '../../assets/icons/partners/corridor-eu.svg';
import corridorUs from '../../assets/icons/partners/corridor-us.svg';
import corridorAsia from '../../assets/icons/partners/corridor-asia.svg';
import corridorGulf from '../../assets/icons/partners/corridor-gulf.svg';
import depotHub from '../../assets/icons/partners/depot-hub.svg';
import metricCustoms from '../../assets/icons/partners/metric-customs.svg';
import metricRouting from '../../assets/icons/partners/metric-routing.svg';
import { SOURCING_CORRIDORS } from '../../constants/partnersData';
import type { SourcingCorridor } from '../../types/partners';
import { FadeInView } from '../../components/common/MotionPrimitives';

const CORRIDOR_ICON_MAP: Record<SourcingCorridor['iconKey'], string> = {
  eu: corridorEu,
  us: corridorUs,
  asia: corridorAsia,
  gulf: corridorGulf,
};

export function SourcingCorridorsSection() {
  return (
    <section
      aria-labelledby="sourcing-corridors-heading"
      className="bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[1.2px] text-[#112587] uppercase">
              Global Sourcing Footprint
            </p>
            <h2
              id="sourcing-corridors-heading"
              className="mt-2 font-['Poppins'] text-3xl font-semibold tracking-tight text-[#161b2a] sm:text-[36px] sm:leading-[44px]"
            >
              International Corridors to East Africa
            </h2>
            <p className="mt-3 text-base leading-[26px] text-[#555b6e]">
              Strategic regional alliances ensuring verified supply chains and continuous stock
              availability across four global manufacturing zones.
            </p>
          </div>
        </FadeInView>

        <div className="mt-12 rounded-2xl border border-[#e3e7fc] bg-[#f4f6fc] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SOURCING_CORRIDORS.map((corridor) => (
              <div
                key={corridor.id}
                className="flex flex-col justify-between rounded-xl border border-[#e3e7fc] bg-white p-5 shadow-[0_1px_2px_rgba(17,37,135,0.04)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eaedff]">
                  <img
                    src={CORRIDOR_ICON_MAP[corridor.iconKey]}
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5 object-contain"
                  />
                </div>
                <div className="mt-4">
                  <p className="text-[11px] font-bold tracking-[0.08em] text-[#112587] uppercase">
                    {corridor.regionLabel}
                  </p>
                  <p className="mt-1 font-['Poppins'] text-base font-semibold text-[#161b2a]">
                    {corridor.hubs}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#112587] p-6 text-white md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/10">
                <img src={depotHub} alt="" aria-hidden="true" className="h-6 w-6 object-contain" />
              </div>
              <div>
                <h3 className="font-['Poppins'] text-lg font-semibold text-white">
                  Kampala HQ &amp; Bonded Logistics Depot
                </h3>
                <p className="mt-0.5 text-sm text-white/80">
                  Consolidated Customs Clearance, UNBS PVOC Verification &amp; Last-Mile EAC Distribution
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center rounded-full bg-[#e8c265] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#112587]">
              Central East Africa Hub
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="flex items-center gap-4 rounded-xl border border-[#e3e7fc] bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaedff]">
                <img src={metricCustoms} alt="" aria-hidden="true" className="h-5 w-5" />
              </div>
              <div>
                <p className="font-['Poppins'] text-xl font-bold text-[#112587]">100% Verified</p>
                <p className="text-xs font-medium text-[#555b6e]">
                  Direct OEM Traceability &amp; COA Packs
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-[#e3e7fc] bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaedff]">
                <img src={metricRouting} alt="" aria-hidden="true" className="h-5 w-5" />
              </div>
              <div>
                <p className="font-['Poppins'] text-xl font-bold text-[#112587]">Air &amp; Sea</p>
                <p className="text-xs font-medium text-[#555b6e]">
                  Entebbe Express &amp; Mombasa Sea Freight
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-[#e3e7fc] bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaedff] font-['Poppins'] text-sm font-bold text-[#112587]">
                4x
              </div>
              <div>
                <p className="font-['Poppins'] text-xl font-bold text-[#112587]">4 Global Zones</p>
                <p className="text-xs font-medium text-[#555b6e]">
                  UK/EU, USA, China/India &amp; UAE Hubs
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
