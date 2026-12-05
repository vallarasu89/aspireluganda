import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import surveyCalibrationIcon from '../../assets/icons/construction/survey-calibration.svg';
import surveyIntegrationIcon from '../../assets/icons/construction/survey-integration.svg';
import surveyingEngineerImg from '../../assets/images/construction/surveying-engineer.jpg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { SURVEYING_ITEMS } from '../../constants/constructionData';

export function ConstructionSurveyingSection() {
  const [activeId, setActiveId] = useState<string>(SURVEYING_ITEMS[0]?.id ?? '');
  const prefersReducedMotion = useReducedMotion();

  const activeItem =
    SURVEYING_ITEMS.find((item) => item.id === activeId) ?? SURVEYING_ITEMS[0];

  return (
    <section
      id="surveying"
      aria-labelledby="surveying-heading"
      className="scroll-mt-24 border-b border-[#d5dee7] bg-[#E6ECF1] py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        {/* Centered Redington-Style Header */}
        <FadeInView y={24} duration={0.65} className="mx-auto max-w-[680px] text-center">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase tracking-[1.6px] text-[#112587]">
            FIELD PRECISION &amp; GEODETIC INSTRUMENTS
          </p>
          <h2
            id="surveying-heading"
            className="mt-2 font-[var(--font-heading)] text-[30px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0f172a] sm:text-[36px] lg:text-[40px]"
          >
            Construction Surveying Equipment
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[26px] text-[#475569]">
            Optical and electronic measurement instrumentation pre-calibrated in Kampala for
            earthworks setting-out, road alignment, and structural leveling.
          </p>
        </FadeInView>

        {/* Redington "Our Solutions" Interactive Split Showcase */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Featured Image + Overlaid Gradient Card */}
          <FadeInView x={-24} y={16} duration={0.7} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[20px] bg-[#0f172a] shadow-[0_24px_50px_-20px_rgba(15,23,42,0.28)]">
              <img
                src={surveyingEngineerImg}
                alt="Site surveyor operating a Topcon total station on a civil construction site"
                className="aspect-[560/430] w-full object-cover opacity-80"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/55 to-transparent"
              />

              <div className="absolute inset-x-5 bottom-5 rounded-[16px] bg-gradient-to-br from-[#112587]/95 to-[#0f172a]/95 p-6 text-white backdrop-blur-md">
                <AnimatePresence mode="wait">
                  {activeItem && (
                    <motion.div
                      key={activeItem.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="inline-block rounded-full bg-[#e8c265] px-3 py-0.5 font-[var(--font-body)] text-[11px] font-bold text-[#0f172a]">
                        {activeItem.highlight}
                      </span>
                      <h3 className="mt-2.5 font-[var(--font-heading)] text-[20px] font-bold text-white">
                        {activeItem.title}
                      </h3>
                      <p className="mt-1.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1]">
                        {activeItem.description}
                      </p>
                      <div className="mt-4">
                        <Button href="#project-supply" variant="glass" size="sm" shape="pill">
                          Request Instrument Quote
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </FadeInView>

          {/* Right 4 Chamfered / Geometric Selector Tiles + Calibration Strip */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SURVEYING_ITEMS.map((item) => {
                const isActive = item.id === activeItem?.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    onMouseEnter={() => setActiveId(item.id)}
                    aria-pressed={isActive}
                    className={`flex cursor-pointer flex-col items-start gap-3 rounded-[16px] border p-5 text-left transition-all duration-200 ${isActive
                      ? 'border-[#112587] bg-white shadow-[0_16px_32px_-16px_rgba(17,37,135,0.22)] ring-1 ring-[#112587]/20'
                      : 'border-[#cbd5e1] bg-white/75 hover:border-[#112587]/50 hover:bg-white'
                      }`}
                  >
                    <div
                      className={`flex size-11 items-center justify-center rounded-[10px] transition-colors ${isActive ? 'bg-[#112587]' : 'bg-[#E6ECF1]'
                        }`}
                    >
                      <img
                        src={item.icon}
                        alt=""
                        width={item.iconWidth}
                        height={item.iconHeight}
                        aria-hidden="true"
                        className={isActive ? 'brightness-0 invert' : ''}
                      />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-heading)] text-[16px] font-bold text-[#0f172a]">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-[var(--font-body)] text-[12.5px] font-semibold text-[#112587]">
                        {item.highlight}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Calibration & CAD Integration Pills */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-[14px] border border-[#cbd5e1] bg-white p-4">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E6ECF1]">
                  <img
                    src={surveyCalibrationIcon}
                    alt=""
                    width={18}
                    height={18}
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h4 className="font-[var(--font-heading)] text-[14px] font-bold text-[#0f172a]">
                    Local Calibration
                  </h4>
                  <p className="font-[var(--font-body)] text-[12.5px] leading-[18px] text-[#475569]">
                    Certificate of calibration &amp; local servicing
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-[14px] border border-[#cbd5e1] bg-white p-4">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E6ECF1]">
                  <img
                    src={surveyIntegrationIcon}
                    alt=""
                    width={18}
                    height={18}
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h4 className="font-[var(--font-heading)] text-[14px] font-bold text-[#0f172a]">
                    CAD Integration
                  </h4>
                  <p className="font-[var(--font-body)] text-[12.5px] leading-[18px] text-[#475569]">
                    Direct DXF &amp; CSV export to AutoCAD Civil 3D
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
