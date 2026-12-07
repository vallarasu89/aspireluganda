import gabionCheckIcon from '../../assets/icons/construction/gabion-check.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { GABION_PRODUCTS } from '../../constants/constructionData';

export function GabionsSection() {
  return (
    <section
      id="gabions"
      aria-labelledby="gabions-heading"
      className="scroll-mt-24 border-b border-[#e2e8f0] bg-white"
    >
      {/* Centered Header Strip */}
      <div className="mx-auto max-w-[var(--container-width)] px-4 py-16 text-center sm:px-8 lg:py-20">
        <FadeInView y={24} duration={0.65} className="mx-auto max-w-[680px]">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              EARTH RETENTION &amp; RIVER TRAINING
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="gabions-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Gabion Boxes &amp; Mattresses
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Heavy zinc galvanized and polymer-coated double-twist hexagonal woven wire mesh
            engineered for hydraulic control and slope stability.
          </p>
        </FadeInView>
      </div>

      {/* Redington 50/50 Full-Bleed Split Photo Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {GABION_PRODUCTS.map((product, index) => {
          const isSecond = index === 1;
          return (
            <div
              key={product.id}
              className="group relative flex min-h-[460px] flex-col justify-between overflow-hidden bg-[#0f172a] p-8 text-white sm:p-12 lg:min-h-[520px] lg:p-14"
            >
              <img
                src={product.image}
                alt={product.imageAlt}
                width={720}
                height={520}
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 ${isSecond
                  ? 'bg-gradient-to-br from-[#0f172a]/88 via-[#0f172a]/75 to-[#0b1644]/82'
                  : 'bg-gradient-to-br from-[#112587]/88 via-[#0f172a]/75 to-[#0f172a]/82'
                  }`}
              />

              <div className="relative z-10 flex max-w-[500px] flex-col items-start gap-4">
                <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1 font-[var(--font-body)] text-[12px] font-semibold text-[#e8c265] backdrop-blur-sm">
                  {product.badge}
                </span>

                <h3 className="font-[var(--font-heading)] text-[26px] font-bold leading-[1.2] text-white sm:text-[30px]">
                  {product.title}
                </h3>

                <p className="font-[var(--font-body)] text-[15px] leading-[24px] text-[#e2e8f0]">
                  {product.description}
                </p>

                <ul className="mt-1 flex flex-col gap-2">
                  {product.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5">
                      <img
                        src={gabionCheckIcon}
                        alt=""
                        width={15}
                        height={15}
                        aria-hidden="true"
                        className="mt-1 shrink-0 brightness-0 invert"
                      />
                      <span className="font-[var(--font-body)] text-[14px] leading-[21px] text-white/90">
                        {spec}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                <span className="font-[var(--font-body)] text-[13px] text-[#cbd5e1]">
                  {product.footerNote}
                </span>
                <Button href="#project-supply" variant="glass" size="md" shape="pill">
                  Add to BOQ
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
