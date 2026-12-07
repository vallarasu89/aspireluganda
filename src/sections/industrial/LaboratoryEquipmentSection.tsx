import cardChevronIcon from '../../assets/icons/industrial/card-chevron.svg';
import labCalibratedIcon from '../../assets/icons/industrial/lab-calibrated.svg';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { LAB_CARDS } from '../../constants/industrialData';

export function LaboratoryEquipmentSection() {
  return (
    <section
      id="laboratory"
      aria-labelledby="laboratory-heading"
      className="scroll-mt-24 border-b border-[#e2e8f0] bg-[#f8fafc] py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-10 px-4 sm:px-8">
        <FadeInView
          y={28}
          duration={0.68}
          className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div className="flex max-w-[760px] flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                CATEGORY 05
              </p>
            </div>
            <h2
              id="laboratory-heading"
              className="font-[var(--font-heading)] text-[30px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0f172a] sm:text-[36px] lg:text-[40px]"
            >
              Laboratory &amp; Analytical Testing Equipment
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[#475569]">
              Precision optical, chemical, and physical measurement instrumentation serving clinical
              diagnostics, environmental water monitoring laboratories, university research, and
              quality assurance divisions.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 rounded-full border border-[#e2e8f0] bg-white px-4 py-1.5 shadow-2xs">
            <img
              src={labCalibratedIcon}
              alt=""
              width={11}
              height={14}
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="font-[var(--font-body)] text-[13px] font-medium text-[#475569]">
              Factory Calibrated Precision
            </span>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LAB_CARDS.map((card, idx) => (
            <MotionCard
              key={card.id}
              delay={idx * 0.06}
              hoverY={-6}
              className="group relative flex flex-col justify-between gap-5 overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white p-5 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <div className="flex flex-col gap-3">
                <div className="overflow-hidden rounded-[12px] bg-[#0f172a]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="aspect-[254/190] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>

                <span className="mt-1 inline-block w-fit rounded-full bg-[#112587]/10 px-3 py-0.5 font-[var(--font-body)] text-[11.5px] font-semibold text-[#112587]">
                  {card.badge}
                </span>

                <h3 className="font-[var(--font-heading)] text-[17.5px] font-bold leading-[25px] text-[#0f172a]">
                  {card.title}
                </h3>

                <p className="font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#475569]">
                  {card.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[#f1f5f9] pt-4">
                <span className="font-[var(--font-body)] text-[12px] font-semibold text-[#64748b]">
                  {card.footerNote}
                </span>
                <a
                  href="#get-a-quote"
                  className="inline-flex items-center gap-1 font-[var(--font-heading)] text-[13.5px] font-semibold text-[#112587] transition-opacity hover:opacity-80"
                >
                  <span>Quote</span>
                  <img
                    src={cardChevronIcon}
                    alt=""
                    width={5}
                    height={8}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
