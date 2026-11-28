import surveyCalibrationIcon from '../../assets/icons/construction/survey-calibration.svg';
import surveyIntegrationIcon from '../../assets/icons/construction/survey-integration.svg';
import surveyingEngineerImg from '../../assets/images/construction/surveying-engineer.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SURVEYING_ITEMS } from '../../constants/constructionData';

export function ConstructionSurveyingSection() {
  return (
    <section
      id="surveying"
      aria-labelledby="surveying-heading"
      className="scroll-mt-36 bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-10 px-4 sm:px-8">
        <FadeInView className="flex max-w-[680px] flex-col gap-2">
          <p className="font-[var(--font-body)] text-[16px] font-semibold uppercase leading-[24px] tracking-[0.8px] text-[var(--color-primary)]">
            FIELD PRECISION &amp; GEODETIC INSTRUMENTS
          </p>
          <h2
            id="surveying-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Construction Surveying Equipment
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Optical and electronic measurement instrumentation pre-calibrated in Kampala for
            earthworks setting-out, road alignment, and structural leveling.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left 4 Surveying Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {SURVEYING_ITEMS.map((item, idx) => (
              <FadeInView
                key={item.id}
                delay={idx * 0.05}
                className="flex flex-col justify-between gap-4 rounded-[16px] border border-[var(--color-surface-tint)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)]"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex size-12 items-center justify-center rounded-[10px] bg-[var(--color-surface-tint)]">
                    <img
                      src={item.icon}
                      alt=""
                      width={item.iconWidth}
                      height={item.iconHeight}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                    {item.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>
                <span className="inline-block w-fit rounded-[8px] bg-[var(--color-cream)] px-3 py-1 font-[var(--font-body)] text-[12px] font-semibold leading-[18px] text-[var(--color-badge-amber)]">
                  {item.highlight}
                </span>
              </FadeInView>
            ))}
          </div>

          {/* Right Engineer Image & Support Callouts */}
          <FadeInView delay={0.12} className="flex flex-col gap-4 lg:col-span-5">
            <div className="overflow-hidden rounded-[20px] shadow-[var(--shadow-md)]">
              <img
                src={surveyingEngineerImg}
                alt="Site surveyor operating a Topcon total station on a civil construction site"
                className="aspect-[480/340] w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-[12px] border border-[var(--color-surface-tint)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-xs)]">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-[8px] bg-[var(--color-surface-tint)]">
                  <img
                    src={surveyCalibrationIcon}
                    alt=""
                    width={18}
                    height={18}
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-[var(--font-heading)] text-[14px] font-semibold leading-[20px] text-[var(--color-ink-dark)]">
                    Local Calibration
                  </h3>
                  <p className="font-[var(--font-body)] text-[12px] leading-[18px] text-[var(--color-muted)]">
                    Certificate of calibration &amp; local servicing
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-[12px] border border-[var(--color-surface-tint)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-xs)]">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-[8px] bg-[var(--color-surface-tint)]">
                  <img
                    src={surveyIntegrationIcon}
                    alt=""
                    width={18}
                    height={18}
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-[var(--font-heading)] text-[14px] font-semibold leading-[20px] text-[var(--color-ink-dark)]">
                    CAD Integration
                  </h3>
                  <p className="font-[var(--font-body)] text-[12px] leading-[18px] text-[var(--color-muted)]">
                    Direct DXF &amp; CSV export to AutoCAD Civil 3D
                  </p>
                </div>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
