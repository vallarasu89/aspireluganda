import cardChevronIcon from '../../assets/icons/industrial/card-chevron.svg';
import cleanCheckIcon from '../../assets/icons/industrial/clean-check.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { CLEANING_CARDS } from '../../constants/industrialData';

export function CleaningSuppliesSection() {
  return (
    <section
      id="cleaning"
      aria-labelledby="cleaning-heading"
      className="scroll-mt-24 border-b border-[#e2e8f0] bg-white"
    >
      {/* Centered Header */}
      <div className="mx-auto max-w-[var(--container-width)] px-4 py-16 text-center sm:px-8 lg:py-20">
        <FadeInView y={24} duration={0.65} className="mx-auto max-w-[700px]">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              CATEGORY 04
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="cleaning-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Cleaning Equipment &amp; Industrial Chemicals
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            High-performance facility sanitization machines, workshop degreasers, and environmental
            detergents meeting institutional safety standards with certified Safety Data Sheets
            (SDS).
          </p>
        </FadeInView>
      </div>

      {/* Redington 50/50 Full-Bleed Split Photo Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {CLEANING_CARDS.map((card, idx) => {
          const isSecond = idx === 1;
          return (
            <div
              key={card.id}
              className="group relative flex min-h-[460px] flex-col justify-between overflow-hidden bg-[#0f172a] p-8 text-white sm:p-12 lg:min-h-[520px] lg:p-14"
            >
              <img
                src={card.image}
                alt={card.imageAlt}
                width={720}
                height={520}
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 ${
                  isSecond
                    ? 'bg-gradient-to-br from-[#0f172a]/90 via-[#0f172a]/78 to-[#0b1644]/85'
                    : 'bg-gradient-to-br from-[#112587]/90 via-[#0f172a]/78 to-[#0f172a]/85'
                }`}
              />

              <div className="relative z-10 flex max-w-[520px] flex-col items-start gap-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1 font-[var(--font-body)] text-[12px] font-semibold text-[#e8c265] backdrop-blur-sm">
                    {card.badge}
                  </span>
                  <img
                    src={card.icon}
                    alt=""
                    width={card.iconWidth}
                    height={card.iconHeight}
                    aria-hidden="true"
                    className="shrink-0 brightness-0 invert"
                  />
                </div>

                <h3 className="font-[var(--font-heading)] text-[26px] font-bold leading-[1.2] text-white sm:text-[30px]">
                  {card.title}
                </h3>

                <p className="font-[var(--font-body)] text-[15px] leading-[24px] text-[#e2e8f0]">
                  {card.description}
                </p>

                <ul className="mt-1 grid w-full grid-cols-1 gap-2 sm:grid-cols-2">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2">
                      <img
                        src={cleanCheckIcon}
                        alt=""
                        width={12}
                        height={9}
                        aria-hidden="true"
                        className="shrink-0 brightness-0 invert"
                      />
                      <span className="font-[var(--font-body)] text-[13.5px] leading-[21px] text-white/90">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                <span className="font-[var(--font-body)] text-[13px] text-[#cbd5e1]">
                  {card.footerNote}
                </span>
                <Button href="#get-a-quote" variant="glass" size="md" shape="pill">
                  <span>{card.linkLabel}</span>
                  <img
                    src={cardChevronIcon}
                    alt=""
                    width={5}
                    height={8}
                    aria-hidden="true"
                    className="brightness-0 invert"
                  />
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
