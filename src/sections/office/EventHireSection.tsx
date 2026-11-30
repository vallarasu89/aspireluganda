import eventBadgeIcon from '../../assets/icons/office/event-badge.svg';
import eventHireBannerImg from '../../assets/images/office/event-hire-banner.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { EVENT_HIRE_CARDS } from '../../constants/officeEventData';

export function EventHireSection() {
  return (
    <section
      id="event-hire"
      aria-labelledby="event-hire-heading"
      className="scroll-mt-36 bg-[var(--color-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="flex max-w-[768px] flex-col items-start gap-2">
          <div className="inline-flex items-center gap-2 rounded-[12px] bg-[var(--color-surface-tint)] px-3 py-1">
            <img
              src={eventBadgeIcon}
              alt=""
              width={14.37}
              height={13.67}
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-primary)]">
              Event Rental &amp; Logistics
            </span>
          </div>

          <h2
            id="event-hire-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-primary)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Tents, tables and chairs for events and hire
          </h2>

          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)] sm:text-[17px] sm:leading-[28px]">
            Planning a conference, launch, wedding or community event? Hire tents, tables and
            chairs from Aspirel. Tell us the date, venue and number of guests and we will confirm
            availability and a quotation.
          </p>
        </FadeInView>

        {/* Feature Big Image Banner */}
        <FadeInView className="relative h-[260px] overflow-hidden rounded-[8px] bg-[var(--color-surface-tint)] shadow-[var(--shadow-lg)] sm:h-[320px]">
          <img
            src={eventHireBannerImg}
            alt="Outdoor corporate event tent and banquet setup"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 flex items-end p-6"
            style={{
              background:
                'linear-gradient(0deg, rgba(17, 37, 135, 0.8) 0%, rgba(17, 37, 135, 0) 55%)',
            }}
          >
            <div className="flex flex-col">
              <span className="font-[var(--font-body)] text-[14px] font-bold uppercase leading-[20px] tracking-[0.7px] text-[var(--color-accent-light)]">
                FAST DEPLOYMENT LOGISTICS
              </span>
              <span className="font-[var(--font-heading)] text-[20px] font-semibold leading-[28px] text-[var(--color-white)] sm:text-[22px] sm:leading-[30px]">
                Kampala, Wakiso, Mukono &amp; Nationwide Uganda Sites
              </span>
            </div>
          </div>
        </FadeInView>

        {/* Two Event Hire Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EVENT_HIRE_CARDS.map((card, idx) => (
            <FadeInView
              key={card.id}
              delay={idx * 0.06}
              className="flex flex-col justify-between gap-6 rounded-[8px] bg-[var(--color-surface-alt)] p-6 shadow-[var(--shadow-xs)]"
            >
              <div className="flex flex-col gap-4">
                <div className="flex size-12 items-center justify-center rounded-[8px] bg-[var(--color-primary)] shadow-[var(--shadow-xs)]">
                  <img
                    src={card.icon}
                    alt=""
                    width={card.iconWidth}
                    height={card.iconHeight}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-[var(--font-heading)] text-[22px] font-semibold leading-[30px] text-[var(--color-primary)]">
                  {card.title}
                </h3>

                <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)]">
                  {card.description}
                </p>

                <div className="flex flex-col gap-2 rounded-[4px] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-xs)]">
                  {card.availabilityRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="font-[var(--font-body)] text-[14px] font-semibold leading-[22px] text-[var(--color-ink-dark)]">
                        {row.label}
                      </span>
                      <span className="font-[var(--font-body)] text-[14px] font-bold leading-[22px] text-[var(--color-status-green)]">
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <Button href="#corporate-orders" variant="primary" className="w-full">
                {card.ctaLabel}
              </Button>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
