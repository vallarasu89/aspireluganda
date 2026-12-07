import btnArrowRightIcon from '../../assets/icons/construction/btn-arrow-right.svg';
import signReflectiveBadgeIcon from '../../assets/icons/construction/sign-reflective-badge.svg';
import roadSignageImg from '../../assets/images/construction/road-signage.jpg';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { ROAD_SIGNAGE_SPECS } from '../../constants/constructionData';

export function RoadSignageSection() {
  return (
    <section
      id="road-signage"
      aria-labelledby="road-signage-heading"
      className="scroll-mt-24 border-b border-[#e2e8f0] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        {/* Centered Home-Style Editorial Intro */}
        <FadeInView y={24} duration={0.65} className="mx-auto max-w-[700px] text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              HIGHWAY INFRASTRUCTURE SAFETY
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="road-signage-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Road Signs &amp; Traffic Signage
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Fully compliant with Uganda National Roads Authority (UNRA) and East African Community
            statutory highway guidelines.
          </p>
        </FadeInView>

        {/* Redington-Style 4-Column Minimal Bordered Icon Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROAD_SIGNAGE_SPECS.map((spec, idx) => (
            <MotionCard
              key={spec.id}
              delay={idx * 0.07}
              hoverY={-5}
              className="group relative flex flex-col items-center overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white px-5 py-7 text-center shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 transition-colors duration-300 group-hover:bg-[#112587]">
                <img
                  src={spec.icon}
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden="true"
                  className="shrink-0 transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                />
              </div>
              <h3 className="mt-4 font-[var(--font-heading)] text-[16px] font-bold text-[#0f172a]">
                {spec.title}
              </h3>
              <p className="mt-2 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#475569]">
                {spec.description}
              </p>
            </MotionCard>
          ))}
        </div>

        {/* Clean Panoramic Banner + Reflective Sheeting Strip */}
        <FadeInView
          y={24}
          delay={0.12}
          duration={0.68}
          className="grid grid-cols-1 items-center overflow-hidden rounded-[20px] border border-[#e2e8f0] bg-[#f8fafc] lg:grid-cols-12"
        >
          <div className="h-[260px] overflow-hidden sm:h-[320px] lg:col-span-7 lg:h-[340px]">
            <img
              src={roadSignageImg}
              alt="UNRA compliant highway directional and regulatory road signage"
              width={720}
              height={340}
              className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
            />
          </div>

          <div className="flex flex-col items-start gap-4 p-8 sm:p-10 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#112587]/10 px-3.5 py-1">
              <img
                src={signReflectiveBadgeIcon}
                alt=""
                width={14}
                height={18}
                aria-hidden="true"
                className="shrink-0"
              />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1px] text-[#112587]">
                10-Year Field Durability
              </span>
            </div>

            <h3 className="font-[var(--font-heading)] text-[22px] font-bold leading-[1.25] text-[#0f172a]">
              Class 1 &amp; Class 2 Reflective Sheeting
            </h3>

            <p className="font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#475569]">
              High-intensity microprismatic sheeting bundled with galvanized mounting posts, clamps,
              and statutory fasteners for rapid corridor installation.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button href="#project-supply" variant="primary" size="md" shape="pill">
                <span>Request Signage BOQ</span>
                <img
                  src={btnArrowRightIcon}
                  alt=""
                  width={12}
                  height={12}
                  aria-hidden="true"
                  className="shrink-0"
                />
              </Button>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
