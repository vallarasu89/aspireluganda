import bitumenDrumsImg from '../../assets/images/construction/bitumen-drums.jpg';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { BITUMEN_GRADES } from '../../constants/constructionData';

export function BitumenSection() {
  return (
    <section
      id="bitumen"
      aria-labelledby="bitumen-heading"
      className="scroll-mt-24 border-b border-[#d5dee7] bg-[#E6ECF1] py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-14 px-4 sm:px-8">
        {/* Centered Home-Style Header */}
        <FadeInView y={24} duration={0.65} className="mx-auto max-w-[680px] text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              PAVEMENT &amp; ASPHALT MATERIALS
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="bitumen-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Bitumen for Road Works
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Certified refinery grades guaranteed for penetration index, softening point, and
            ductility under tropical heat and heavy axial traffic loads.
          </p>
        </FadeInView>

        {/* Redington "Our Journey" Connected Horizontal Grade Track */}
        <div className="relative">
          {/* Connecting Horizontal Line (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-10 hidden h-[3px] rounded-full bg-gradient-to-r from-[#112587] via-[#e8c265] to-[#112587] lg:block"
          />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {BITUMEN_GRADES.map((grade, idx) => {
              const isGold = idx % 2 === 1;
              return (
                <MotionCard
                  key={grade.id}
                  delay={idx * 0.08}
                  hoverY={-5}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* Circular Node */}
                  <div
                    className={`relative z-10 flex size-20 items-center justify-center rounded-full border-4 border-white shadow-[0_12px_28px_-10px_rgba(15,23,42,0.3)] ${isGold ? 'bg-[#e8c265] text-[#0f172a]' : 'bg-[#112587] text-white'
                      }`}
                  >
                    {grade.codeText ? (
                      <span className="font-[var(--font-heading)] text-[16px] font-bold">
                        {grade.codeText}
                      </span>
                    ) : grade.icon ? (
                      <img
                        src={grade.icon}
                        alt=""
                        width={22}
                        height={22}
                        aria-hidden="true"
                        className={`shrink-0 ${isGold ? 'brightness-0' : 'brightness-0 invert'}`}
                      />
                    ) : null}
                  </div>

                  {/* Clean Text Block */}
                  <div className="mt-5 flex flex-col items-center">
                    <span className="rounded-full border border-[#e2e8f0] bg-white px-3 py-0.5 font-[var(--font-body)] text-[11px] font-semibold text-[#112587]">
                      {grade.badge}
                    </span>
                    <h3 className="mt-2.5 font-[var(--font-heading)] text-[17.5px] font-bold text-[#0f172a]">
                      {grade.title}
                    </h3>
                    <p className="mt-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[#475569]">
                      {grade.description}
                    </p>
                  </div>
                </MotionCard>
              );
            })}
          </div>
        </div>

        {/* Bottom Refinery Batch Certificates + Drums Strip */}
        <div className="grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[20px] bg-[#0f172a] text-white shadow-[0_24px_50px_-20px_rgba(15,23,42,0.4)] lg:grid-cols-12">
          <div className="flex flex-col items-start gap-4 p-8 sm:p-10 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white/10 px-3.5 py-1 font-[var(--font-body)] text-[12px] font-semibold text-[#e8c265]">
                Bulk Bowsers
              </span>
              <span className="rounded-full bg-white/10 px-3.5 py-1 font-[var(--font-body)] text-[12px] font-semibold text-[#e8c265]">
                200L Steel Drums (180 – 200 kg net)
              </span>
            </div>

            <h3 className="font-[var(--font-heading)] text-[22px] font-bold text-white sm:text-[24px]">
              Refinery Batch Test Certificates
            </h3>

            <p className="font-[var(--font-body)] text-[15px] leading-[24px] text-[#cbd5e1]">
              Every shipment includes certified batch lab tests detailing penetration, softening
              point (Ring &amp; Ball), solubility in trichloroethylene, and flash point testing
              matching BS EN 12591 standards.
            </p>

            <Button href="#project-supply" variant="accent" size="md" shape="pill">
              Inquire Rates
            </Button>
          </div>

          <div className="h-[260px] w-full overflow-hidden lg:col-span-5 lg:h-full">
            <img
              src={bitumenDrumsImg}
              alt="200L steel bitumen drums staged for highway construction delivery"
              width={488}
              height={320}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
