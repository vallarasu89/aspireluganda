import btnArrowRightIcon from '../../assets/icons/construction/btn-arrow-right.svg';
import signReflectiveBadgeIcon from '../../assets/icons/construction/sign-reflective-badge.svg';
import roadSignageImg from '../../assets/images/construction/road-signage.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { ROAD_SIGNAGE_SPECS } from '../../constants/constructionData';

export function RoadSignageSection() {
  return (
    <section
      id="road-signage"
      aria-labelledby="road-signage-heading"
      className="scroll-mt-36 bg-[var(--color-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8">
        <FadeInView className="flex max-w-[672px] flex-col gap-1">
          <p className="font-[var(--font-body)] text-[16px] font-semibold uppercase leading-[24px] tracking-[0.8px] text-[var(--color-primary)]">
            HIGHWAY INFRASTRUCTURE SAFETY
          </p>
          <h2
            id="road-signage-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Road Signs &amp; Traffic Signage
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Fully compliant with Uganda National Roads Authority (UNRA) and East African Community
            statutory highway guidelines.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Visual Column */}
          <FadeInView className="lg:col-span-6">
            <div className="relative h-[340px] overflow-hidden rounded-[16px] shadow-[var(--shadow-cta)] sm:h-[400px]">
              <img
                src={roadSignageImg}
                alt="UNRA compliant highway directional and regulatory road signage"
                width={596}
                height={400}
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-[8px] bg-[rgba(43,48,63,0.9)] p-4 backdrop-blur-[8px]">
                <div>
                  <p className="font-[var(--font-body)] text-[14px] font-bold leading-[20px] tracking-[0.28px] text-[#eef0ff]">
                    Class 1 &amp; Class 2 Reflective Sheeting
                  </p>
                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#d5d9ee]">
                    High-intensity microprismatic sheeting guaranteed for 10-year field durability.
                  </p>
                </div>
                <img
                  src={signReflectiveBadgeIcon}
                  alt=""
                  width={18.67}
                  height={23.33}
                  aria-hidden="true"
                  className="shrink-0"
                />
              </div>
            </div>
          </FadeInView>

          {/* Specifications Column */}
          <FadeInView delay={0.08} className="flex flex-col gap-4 lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ROAD_SIGNAGE_SPECS.map((spec) => (
                <article
                  key={spec.id}
                  className="flex flex-col gap-1 rounded-[8px] bg-[var(--color-surface-alt)] p-4 shadow-[var(--shadow-xs)]"
                >
                  <div className="flex size-[36px] items-center justify-center rounded-[4px] bg-[var(--color-on-dark)]">
                    <img
                      src={spec.icon}
                      alt=""
                      width={spec.iconWidth}
                      height={spec.iconHeight}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-ink-dark)]">
                    {spec.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    {spec.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#project-supply"
                className="inline-flex h-[44px] items-center justify-center gap-1.5 rounded-[4px] bg-[var(--color-primary)] px-4 font-[var(--font-body)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-[var(--color-white)] transition-colors hover:bg-[var(--color-primary-hover)]"
              >
                <span>Request Signage BOQ</span>
                <img
                  src={btnArrowRightIcon}
                  alt=""
                  width={12}
                  height={12}
                  aria-hidden="true"
                  className="shrink-0"
                />
              </a>
              <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                Bulk orders bundled with mounting hardware
              </span>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
