import cardChevronIcon from '../../assets/icons/industrial/card-chevron.svg';
import labCalibratedIcon from '../../assets/icons/industrial/lab-calibrated.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { LAB_CARDS } from '../../constants/industrialData';

export function LaboratoryEquipmentSection() {
  return (
    <section
      id="laboratory"
      aria-labelledby="laboratory-heading"
      className="scroll-mt-36 bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex max-w-[768px] flex-col gap-1">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
              CATEGORY 05
            </p>
            <h2
              id="laboratory-heading"
              className="font-[var(--font-heading)] text-[28px] font-semibold leading-[36px] tracking-[-0.36px] text-[var(--color-primary)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Laboratory &amp; Analytical Testing Equipment
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
              Precision optical, chemical, and physical measurement instrumentation serving clinical
              diagnostics, environmental water monitoring laboratories, university research, and
              quality assurance divisions.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <img
              src={labCalibratedIcon}
              alt=""
              width={10.5}
              height={14.25}
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
              Factory Calibrated Precision
            </span>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LAB_CARDS.map((card, idx) => (
            <FadeInView
              key={card.id}
              delay={idx * 0.05}
              className="flex flex-col justify-between gap-5 rounded-[8px] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-xs)]"
            >
              <div className="flex flex-col gap-2">
                <div className="overflow-hidden rounded-[4px] bg-[var(--color-surface-alt)]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="aspect-[254/190] w-full object-cover"
                  />
                </div>

                <span className="mt-1 inline-block w-fit rounded-[2px] bg-[var(--color-surface-alt)] px-2 py-0.5 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-body)]">
                  {card.badge}
                </span>

                <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                  {card.title}
                </h3>

                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  {card.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[var(--color-surface-alt)] pt-4">
                <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                  {card.footerNote}
                </span>
                <a
                  href="#get-a-quote"
                  className="inline-flex items-center gap-1 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
                >
                  <span>Quote</span>
                  <img
                    src={cardChevronIcon}
                    alt=""
                    width={4.93}
                    height={8}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
