import locDepot from '../../assets/icons/contact/loc-depot.svg';
import locHq from '../../assets/icons/contact/loc-hq.svg';
import locMaps from '../../assets/icons/contact/loc-maps.svg';
import locReception from '../../assets/icons/contact/loc-reception.svg';
import kampalaMap from '../../assets/images/contact/kampala-map.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CONTACT_LOCATIONS } from '../../constants/contactData';
import type { ContactLocationCard } from '../../types/contact';

const LOC_ICON_MAP: Record<ContactLocationCard['iconKey'], string> = {
  hq: locHq,
  reception: locReception,
  depot: locDepot,
};

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Plot+14%2F16+Jinja+Road+Kampala+Uganda';

export function DirectContactMapSection() {
  return (
    <section
      aria-labelledby="direct-contact-heading"
      className="bg-[#f8f9fb] py-6 lg:py-8"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[672px] text-center">
          <p className="text-xs font-semibold tracking-[0.6px] text-[#112587] uppercase">
            Presence &amp; Accessibility
          </p>
          <h2
            id="direct-contact-heading"
            className="mt-1.5 font-['Poppins'] text-3xl font-bold tracking-[-0.36px] text-[#112587] sm:text-[36px] sm:leading-[44px]"
          >
            Direct Contact &amp; Reception
          </h2>
          <p className="mt-2.5 text-base leading-[26px] text-[#555b6e]">
            Visitors are welcome at our corporate center. For scheduled institutional meetings,
            please check in at the executive reception desk on the 2nd Floor.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
          <FadeInView className="flex flex-col justify-center gap-3.5 p-6 sm:p-8 lg:col-span-5">
              {CONTACT_LOCATIONS.map((loc) => {
                const cardContent = (
                  <>
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-[4px] bg-[#e3e7fc]">
                      <img
                        src={LOC_ICON_MAP[loc.iconKey]}
                        alt=""
                        aria-hidden="true"
                        className="h-4 w-4.5 object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#161b2a]">{loc.title}</h3>
                      <p className="mt-0.5 text-sm leading-[22px] text-[#555b6e]">
                        {loc.description}
                      </p>
                      {loc.meta && (
                        <p className="mt-1 text-xs font-semibold tracking-[0.48px] text-[#112587]">
                          {loc.meta}
                        </p>
                      )}
                    </div>
                  </>
                );

                if (loc.id === 'hq') {
                  return (
                    <a
                      key={loc.id}
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 rounded-[8px] bg-[#f4f5fc] p-4 shadow-xs transition-colors hover:bg-[#eaedff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
                    >
                      {cardContent}
                    </a>
                  );
                }

                return (
                  <div
                    key={loc.id}
                    className="flex items-start gap-4 rounded-[8px] bg-[#f4f5fc] p-4 shadow-xs"
                  >
                    {cardContent}
                  </div>
                );
              })}

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#eaedff] px-6 text-sm font-semibold tracking-[0.28px] text-[#112587] shadow-xs transition-colors hover:bg-[#dce2ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
            >
              <img src={locMaps} alt="" aria-hidden="true" className="size-4" />
              <span>Open in Google Maps Navigation</span>
            </a>
          </FadeInView>

          <FadeInView className="lg:col-span-7">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Aspirel Uganda headquarters location in Google Maps"
              className="group relative block min-h-[380px] overflow-hidden rounded-[16px] bg-[#eaedff] shadow-lg transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587] lg:h-[600px]"
            >
              <img
                src={kampalaMap}
                alt="Map showing Aspirel Uganda headquarters on Jinja Road, Kampala"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />

              <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#112587] shadow-md backdrop-blur-md transition-colors group-hover:bg-[#112587] group-hover:text-white">
                <img src={locMaps} alt="" aria-hidden="true" className="size-3.5" />
                <span>Open in Google Maps</span>
              </span>

              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-[8px] bg-white/95 p-4 shadow-md backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-[12px] bg-[#112587] text-xs font-bold text-white">
                    A
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#161b2a]">Aspirel Uganda Ltd. Complex</p>
                    <p className="text-xs text-[#555b6e] sm:text-sm">
                      Jinja Road Commercial Corridor
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.48px] text-[#1e8e5a]">
                  <span className="size-2.5 rounded-full bg-[#1e8e5a]" aria-hidden="true" />
                  <span>Open Today</span>
                </span>
              </div>
            </a>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
