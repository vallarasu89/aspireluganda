import { Building2, Compass, Inbox, Warehouse } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';

const LOCATION_POINTS = [
  {
    id: 'hq',
    icon: Building2,
    title: 'Physical Headquarters',
    detail: 'Plot 14/16 Jinja Road, Kampala, Uganda',
    subtext: 'Adjacent to Kampala City Centre Hub',
  },
  {
    id: 'reception',
    icon: Inbox,
    title: 'Reception & Deliveries Desk',
    detail: 'Tender boxes, hardware samples, and walk-in technical consultations.',
    subtext: 'Open Weekdays 08:00 - 17:30 EAT',
  },
  {
    id: 'depot',
    icon: Warehouse,
    title: 'Regional Logistics Depot',
    detail: 'Industrial distribution yard for civil materials and heavy supplies available for verified logistics pickups.',
    subtext: null,
  },
];

export function DirectContactReceptionSection() {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Plot 14/16 Jinja Road, Kampala, Uganda',
  )}`;

  return (
    <section
      id="direct-contact-reception"
      aria-labelledby="reception-heading"
      className="bg-[#ffffff] py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Presence & Accessibility Info (6 Cols) */}
          <FadeInView className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.2px] text-[#555b6e]">
                PRESENCE &amp; ACCESSIBILITY
              </p>

              <h2
                id="reception-heading"
                className="mt-2 font-[var(--font-heading)] text-[24px] font-bold leading-tight tracking-[-0.5px] text-[#0f2482] xs:text-[28px] sm:text-[34px] lg:text-[36px] sm:tracking-[-0.6px]"
              >
                Direct Contact &amp; Reception
              </h2>

              <p className="mt-2.5 font-[var(--font-body)] text-[13.5px] leading-[22px] text-[#555b6e] sm:mt-3 sm:text-[14.5px] sm:leading-[24px]">
                Visitors are welcome at our corporate center. For scheduled institutional meetings,
                please check in at the executive reception desk on the 2nd Floor.
              </p>

              {/* 3 Location Points Cards */}
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:gap-3.5">
                {LOCATION_POINTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      className="flex items-start gap-3 rounded-[10px] bg-[#f4f7fe] p-3.5 transition-colors hover:bg-[#edf2fc] sm:gap-4 sm:p-4"
                    >
                      <div className="mt-0.5 flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-[8px] bg-[#e3ecfc] text-[#112587]">
                        <Icon className="size-4 sm:size-4.5 text-[#112587]" />
                      </div>

                      <div className="min-w-0 flex-1 font-[var(--font-body)] text-[13px] sm:text-[13.5px]">
                        <h3 className="font-[var(--font-heading)] text-[14.5px] font-bold text-[#112587] sm:text-[15px]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[#555b6e] leading-[19px] sm:leading-[20px]">
                          {item.detail}
                        </p>
                        {item.subtext && (
                          <p className="mt-1 font-semibold text-[#112587] text-[12px] sm:text-[12.5px]">
                            {item.subtext}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Navigation Button */}
            <div className="mt-5 pt-1 sm:mt-6 sm:pt-2">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-[8px] bg-[#edf2fc] py-3 px-4 sm:py-3.5 sm:px-5 font-[var(--font-body)] text-[13.5px] sm:text-[14px] font-bold text-[#112587] transition-all hover:bg-[#e2eafb] active:scale-[0.99]"
              >
                <Compass className="size-4 shrink-0 text-[#112587]" />
                <span className="truncate">Open in Google Maps Navigation</span>
              </a>
            </div>
          </FadeInView>

          {/* Right Column: Kampala Map with Floating Overlay (6 Cols) */}
          <FadeInView delay={0.1} className="relative flex min-h-[300px] overflow-hidden rounded-[16px] border border-[#e2e8f5] shadow-[0_4px_20px_rgba(17,37,135,0.06)] sm:min-h-[380px] lg:col-span-6 lg:min-h-[500px]">
            <iframe
              title="Aspirel Uganda Ltd. Complex Location - Jinja Road, Kampala"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31918.061651401556!2d32.5700!3d0.3180!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbb810d7a0c8b%3A0x6bcfad0bebe56aa7!2sJinja%20Rd%2C%20Kampala%2C%20Uganda!5e0!3m2!1sen!2sug!4v1700000000000!5m2!1sen!2sug"
              className="h-full w-full min-h-[300px] border-0 sm:min-h-[380px] lg:min-h-[500px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Floating Card: Aspirel Uganda Ltd. Complex • Open Today */}
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 rounded-[12px] bg-white/95 p-3 shadow-[0_6px_20px_rgba(17,37,135,0.12)] backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-5 sm:p-3.5">
              <div className="flex items-center justify-between gap-2 sm:gap-3">
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#112587] font-[var(--font-heading)] text-[13px] font-bold text-white shadow-xs sm:size-9 sm:text-[14px]">
                    A
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-[var(--font-heading)] text-[13px] font-bold leading-tight text-[#112587] sm:text-[14px]">
                      Aspirel Uganda Ltd. Complex
                    </p>
                    <p className="mt-0.5 truncate font-[var(--font-body)] text-[11px] text-[#555b6e] sm:text-[12px]">
                      Jinja Road Commercial Corridor
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#ecfdf5] px-2 py-0.5 font-[var(--font-body)] text-[11px] font-semibold text-[#059669] sm:px-2.5 sm:py-1 sm:text-[11.5px]">
                  <span className="size-1.5 rounded-full bg-[#10b981] animate-pulse" />
                  <span>Open Today</span>
                </div>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
