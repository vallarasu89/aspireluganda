import arrowRightNavy from '../../assets/icons/arrow-right-navy.svg';
import checkCircleNavy from '../../assets/icons/check-circle-navy.svg';
import whoWeAreImg from '../../assets/images/who-we-are.png';
import { FadeInView } from '../../components/common/MotionPrimitives';

export function WhoWeAreSection() {
  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Left Copy Column */}
        <FadeInView className="flex flex-col items-start gap-4 lg:col-span-6">
          <p className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-eyebrow)]">
            ENTERPRISE LINEAGE
          </p>

          <h2
            id="who-we-are-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-heading)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            A Trusted Ugandan Partner for Engineering, Technology, and Industrial Supply
          </h2>

          <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-body)]">
            Aspirel Uganda Limited bridges the gap between global technology
            manufacturers and regional project execution. Operating from Kampala, we
            serve as a single-source partner for engineering firms, infrastructure
            contractors, and enterprise clients delivering advanced software solutions
            like Autodesk solutions alongside industrial hardware, electrical equipment,
            and safety supplies.
          </p>

          <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-body)]">
            From our strategic coordination hub in Kampala, we streamline multi-vendor
            procurement pipelines into transparent, single-contract purchase orders.
            Whether delivering certified industrial instrumentation or genuine institutional
            software deployments, our focus remains absolute reliability.
          </p>

          <a
            href="#why-aspirel"
            className="mt-1 inline-flex items-center gap-1.5 font-[var(--font-body)] text-[16px] font-semibold leading-[24px] tracking-[0.16px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
          >
            <span>Learn more about Aspirel</span>
            <img
              src={arrowRightNavy}
              alt=""
              width={12}
              height={12}
              aria-hidden="true"
            />
          </a>
        </FadeInView>

        {/* Right Image & Compliance Card Column */}
        <FadeInView delay={0.1} className="lg:col-span-6">
          <div className="relative h-[360px] w-full overflow-hidden rounded-[8px] bg-[var(--color-surface-tint)] shadow-[var(--shadow-xl)] sm:h-[460px]">
            <img
              src={whoWeAreImg}
              alt="Aspirel Uganda engineering and procurement team"
              width={596}
              height={460}
              loading="lazy"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-[8px] bg-white/95 p-4 shadow-[var(--shadow-lg)] backdrop-blur-[12px] sm:inset-x-6 sm:bottom-6">
              <div>
                <p className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-heading)]">
                  100% Compliant
                </p>
                <p className="font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-muted)]">
                  Certified tax clearance &amp; national PPDA supplier registry
                </p>
              </div>
              <img
                src={checkCircleNavy}
                alt=""
                width={24}
                height={24}
                aria-hidden="true"
                className="shrink-0"
              />
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
