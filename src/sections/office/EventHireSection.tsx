import eventBadgeIcon from '../../assets/icons/office/event-badge.svg';
import eventHireBannerImg from '../../assets/images/office/event-hire-banner.png';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { EVENT_HIRE_CARDS } from '../../constants/officeEventData';

export function EventHireSection() {
  return (
    <section
      id="event-hire"
      aria-labelledby="event-hire-heading"
      className="scroll-mt-24 border-b border-[#e2e8f0] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView y={28} duration={0.68} className="mx-auto flex max-w-[720px] flex-col items-center gap-3 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#112587]/10 px-3.5 py-1">
            <img
              src={eventBadgeIcon}
              alt=""
              width={14}
              height={14}
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1px] text-[#112587]">
              Event Rental &amp; Logistics
            </span>
          </div>

          <h2
            id="event-hire-heading"
            className="font-[var(--font-heading)] text-[30px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0f172a] sm:text-[36px] lg:text-[40px]"
          >
            Tents, tables and chairs for events and hire
          </h2>

          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[#475569]">
            Planning a conference, launch, wedding or community event? Hire tents, tables and
            chairs from Aspirel. Tell us the date, venue and number of guests and we will confirm
            availability and a quotation.
          </p>
        </FadeInView>

        {/* Feature Panoramic Banner */}
        <FadeInView y={24} duration={0.7}>
          <div className="group relative h-[280px] overflow-hidden rounded-[22px] bg-[#0f172a] shadow-[0_24px_50px_-20px_rgba(15,23,42,0.28)] sm:h-[340px]">
            <img
              src={eventHireBannerImg}
              alt="Outdoor corporate event tent and banquet setup"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/25 to-transparent"
            />
            <div className="absolute inset-x-6 bottom-6 flex flex-col gap-1 sm:inset-x-8 sm:bottom-8">
              <span className="font-[var(--font-body)] text-[12px] font-bold uppercase tracking-[1.2px] text-[#e8c265]">
                FAST DEPLOYMENT LOGISTICS
              </span>
              <span className="font-[var(--font-heading)] text-[22px] font-bold text-white sm:text-[26px]">
                Kampala, Wakiso, Mukono &amp; Nationwide Uganda Sites
              </span>
            </div>
          </div>
        </FadeInView>

        {/* Two Contrasting Event Hire Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EVENT_HIRE_CARDS.map((card, idx) => {
            const isDark = idx === 1;
            return (
              <MotionCard
                key={card.id}
                delay={idx * 0.1}
                hoverY={-6}
                className={`group flex flex-col justify-between gap-6 rounded-[20px] border p-7 transition-all duration-300 ${
                  isDark
                    ? 'border-[#1e293b] bg-[#0f172a] text-white shadow-[0_20px_40px_-18px_rgba(15,23,42,0.5)]'
                    : 'border-[#e2e8f0] bg-[#f8fafc] text-[#0f172a] hover:border-[#112587] hover:bg-white hover:shadow-[0_20px_38px_-16px_rgba(17,37,135,0.16)]'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div
                    className={`flex size-12 items-center justify-center rounded-[12px] ${
                      isDark ? 'bg-[#e8c265]/15 ring-1 ring-[#e8c265]/30' : 'bg-[#112587]'
                    }`}
                  >
                    <img
                      src={card.icon}
                      alt=""
                      width={card.iconWidth}
                      height={card.iconHeight}
                      aria-hidden="true"
                      className="brightness-0 invert"
                    />
                  </div>

                  <h3
                    className={`font-[var(--font-heading)] text-[22px] font-bold ${
                      isDark ? 'text-white' : 'text-[#0f172a]'
                    }`}
                  >
                    {card.title}
                  </h3>

                  <p
                    className={`font-[var(--font-body)] text-[15px] leading-[24px] ${
                      isDark ? 'text-[#cbd5e1]' : 'text-[#475569]'
                    }`}
                  >
                    {card.description}
                  </p>

                  <div
                    className={`flex flex-col gap-2.5 rounded-[14px] border p-4 ${
                      isDark
                        ? 'border-white/10 bg-white/[0.04]'
                        : 'border-[#e2e8f0] bg-white'
                    }`}
                  >
                    {card.availabilityRows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-2"
                      >
                        <span
                          className={`font-[var(--font-body)] text-[14px] font-semibold ${
                            isDark ? 'text-white' : 'text-[#0f172a]'
                          }`}
                        >
                          {row.label}
                        </span>
                        <span
                          className={`font-[var(--font-body)] text-[13.5px] font-bold ${
                            isDark ? 'text-[#e8c265]' : 'text-emerald-600'
                          }`}
                        >
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  href="#corporate-orders"
                  variant={isDark ? 'accent' : 'primary'}
                  shape="pill"
                  className="w-full"
                >
                  {card.ctaLabel}
                </Button>
              </MotionCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
