import eventHireBannerImg from '../../assets/images/office/event-hire-banner.jpg';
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
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              Event Rental &amp; Logistics
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>

          <h2
            id="event-hire-heading"
            className="font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Tents, tables and chairs for events and hire
          </h2>

          <p className="font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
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
                className={`group relative flex flex-col justify-between gap-6 overflow-hidden rounded-[14px] border p-7 transition-colors duration-300 ${
                  isDark
                    ? 'border-[#1e293b] bg-[#0f172a] text-white shadow-[0_20px_40px_-18px_rgba(15,23,42,0.5)] hover:border-[#e8c265]/50'
                    : 'border-[#e5e7eb] bg-white text-[#0f172a] shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                    isDark
                      ? 'bg-gradient-to-r from-[#e8c265] to-[#112587]'
                      : 'bg-gradient-to-r from-[#112587] to-[#e8c265]'
                  }`}
                />
                <div className="flex flex-col gap-4">
                  <div
                    className={`flex size-11 shrink-0 items-center justify-center rounded-[12px] transition-colors duration-300 ${
                      isDark
                        ? 'bg-[#e8c265]/15 group-hover:bg-[#e8c265]'
                        : 'bg-[#112587]/8 group-hover:bg-[#112587]'
                    }`}
                  >
                    <img
                      src={card.icon}
                      alt=""
                      width={card.iconWidth}
                      height={card.iconHeight}
                      aria-hidden="true"
                      className={`shrink-0 transition-all duration-300 ${
                        isDark
                          ? 'brightness-0 invert group-hover:invert-0'
                          : 'group-hover:brightness-0 group-hover:invert'
                      }`}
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
