import { motion, useReducedMotion } from 'framer-motion';
import industryCorporateImg from '../../assets/images/all images/industry-corporate.webp';
import industryEnergyImg from '../../assets/images/all images/industry-energy.webp';
import industryEngineeringImg from '../../assets/images/all images/industry-engineering.webp';
import industryGovernmentImg from '../../assets/images/all images/industry-government.webp';
import industryManufacturingImg from '../../assets/images/all images/industry-manufacturing.webp';
import BounceCards from '../../components/common/BounceCards';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { GUIDING_TENETS, STRATEGIC_OBJECTIVES } from '../../constants/aboutData';

const VISION_CARDS = [
  { src: industryEngineeringImg, alt: 'Engineering and technical infrastructure operations' },
  { src: industryEnergyImg, alt: 'National utility and energy sector supply' },
  { src: industryGovernmentImg, alt: 'Institutional and government procurement delivery' },
  { src: industryManufacturingImg, alt: 'Industrial and mechanical equipment logistics' },
  { src: industryCorporateImg, alt: 'Corporate office fit-outs and enterprise IT' },
];

export function VisionMissionSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="vision-mission"
      aria-labelledby="vision-mission-heading"
      className="border-b border-[#e5e7eb] bg-white/85 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-14 px-4 sm:px-8">
        <FadeInView
          y={34}
          duration={0.68}
          className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div className="max-w-[620px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                GUIDING TENETS
              </p>
            </div>
            <h2
              id="vision-mission-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[34px] lg:text-[38px]"
            >
              Vision, Mission &amp; Values
            </h2>
          </div>
          <p className="max-w-[440px] font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#4b5563]">
            Built on disciplined accountability, transparency, and a relentless commitment to our
            clients&rsquo; critical execution timelines.
          </p>
        </FadeInView>

        {/* 2-Column Interactive BounceCards Showcase + Contrasting Guiding Tenet Cards */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Interactive BounceCards Visual Deck */}
          <FadeInView
            x={-28}
            y={24}
            duration={0.7}
            className="flex flex-col items-center justify-center overflow-visible lg:col-span-6"
          >
            <div className="flex w-full max-w-[560px] justify-center overflow-visible py-4">
              <BounceCards
                images={VISION_CARDS}
                containerWidth={540}
                containerHeight={390}
                cardSize={240}
                spread={78}
                rotation={10}
                arc={16}
                pushDistance={160}
                hoverScale={1.08}
                bounciness={0.62}
                animationDelay={0.25}
                animationStagger={0.07}
                borderWidth={5}
                borderColor="#ffffff"
                radius={22}
                shadow
                enableHover
                className="max-w-full"
              />
            </div>
            <p className="mt-2 text-center font-[var(--font-body)] text-[12.5px] font-medium text-[#64748b]">
              Hover across cards to explore our operational sectors
            </p>
          </FadeInView>

          {/* Right Vision, Mission, Philosophy Stacked Accent Cards */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            {GUIDING_TENETS.map((tenet, index) => {
              const isMission = index === 1;
              return (
                <motion.article
                  key={tenet.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 28, y: 16 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={prefersReducedMotion ? undefined : { x: 6, y: -2 }}
                  transition={{
                    duration: 0.62,
                    delay: index * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group relative overflow-hidden rounded-[12px] border p-6 transition-shadow duration-300 sm:p-7 ${
                    isMission
                      ? 'border-[#1e293b] border-l-4 border-l-[#e8c265] bg-[#0f172a] text-white shadow-[0_18px_36px_-18px_rgba(15,23,42,0.55)]'
                      : 'border-[#e5e7eb] border-l-4 border-l-[#112587] bg-[#f8f9fb] text-[#161b2a] hover:bg-white hover:shadow-[0_14px_30px_-16px_rgba(17,37,135,0.16)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute right-5 top-3 font-[var(--font-heading)] text-[44px] font-bold leading-none select-none ${
                      isMission ? 'text-white/[0.06]' : 'text-[#112587]/[0.06]'
                    }`}
                  >
                    0{index + 1}
                  </span>

                  <div className="relative flex items-start gap-4">
                    <div
                      className={`flex size-12 shrink-0 items-center justify-center rounded-[10px] transition-transform duration-300 group-hover:scale-105 ${
                        isMission ? 'bg-[#e8c265]' : 'bg-[#112587]'
                      }`}
                    >
                      <img
                        src={tenet.icon}
                        alt=""
                        width={tenet.iconWidth}
                        height={tenet.iconHeight}
                        aria-hidden="true"
                        className={`shrink-0 ${isMission ? '' : 'brightness-0 invert'}`}
                      />
                    </div>

                    <div className="min-w-0 flex-1 pr-8">
                      <p
                        className={`font-[var(--font-body)] text-[10.5px] font-bold uppercase tracking-[1.2px] ${
                          isMission ? 'text-[#e8c265]' : 'text-[#112587]'
                        }`}
                      >
                        PILLAR 0{index + 1}
                      </p>
                      <h3
                        className={`mt-0.5 font-[var(--font-heading)] text-[19px] font-bold ${
                          isMission ? 'text-white' : 'text-[#161b2a]'
                        }`}
                      >
                        {tenet.title}
                      </h3>
                      <p
                        className={`mt-2 font-[var(--font-body)] text-[15px] leading-[24px] ${
                          isMission ? 'text-[#cbd5e1]' : 'text-[#4b5563]'
                        }`}
                      >
                        {tenet.quote}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Corporate Strategic Objectives (Architectural Pillar Cards) */}
        <div className="border-t border-[#e5e7eb] pt-12">
          <FadeInView
            y={28}
            duration={0.65}
            className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-[2px] w-6 bg-[#112587]" />
                <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                  CORPORATE STRATEGIC OBJECTIVES
                </p>
              </div>
              <h3 className="mt-2 font-[var(--font-heading)] text-[22px] font-bold tracking-[-0.015em] text-[#161b2a] sm:text-[26px]">
                Four Commitments Driving Every Delivery
              </h3>
            </div>
            <p className="font-[var(--font-body)] text-[14px] text-[#64748b]">
              Operational standards upheld across every contract
            </p>
          </FadeInView>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STRATEGIC_OBJECTIVES.map((obj, idx) => {
              const isHighlighted = idx === 1;
              return (
                <motion.article
                  key={obj.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 38, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.015 }}
                  transition={{
                    duration: 0.62,
                    delay: idx * 0.09,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-[12px] border border-t-4 p-6 transition-all duration-300 ${
                    isHighlighted
                      ? 'border-[#1e293b] border-t-[#e8c265] bg-[#0f172a] text-white shadow-[0_18px_36px_-18px_rgba(15,23,42,0.5)]'
                      : 'border-[#e5e7eb] border-t-[#112587] bg-[#f8f9fb] text-[#161b2a] hover:border-t-[#e8c265] hover:bg-white hover:shadow-[0_18px_34px_-16px_rgba(17,37,135,0.18)]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex size-11 shrink-0 items-center justify-center rounded-[10px] transition-transform duration-300 group-hover:scale-105 ${
                          isHighlighted ? 'bg-[#e8c265]' : 'bg-[#112587]'
                        }`}
                      >
                        <img
                          src={obj.icon}
                          alt=""
                          width={obj.iconWidth}
                          height={obj.iconHeight}
                          aria-hidden="true"
                          className={`shrink-0 ${isHighlighted ? 'brightness-0' : ''}`}
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className={`font-[var(--font-heading)] text-[28px] font-bold leading-none tabular-nums ${
                          isHighlighted
                            ? 'text-white/15'
                            : 'text-[#112587]/15 group-hover:text-[#112587]/30'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <h4
                      className={`mt-5 font-[var(--font-heading)] text-[17.5px] font-bold leading-[24px] ${
                        isHighlighted
                          ? 'text-white'
                          : 'text-[#161b2a] group-hover:text-[#112587]'
                      }`}
                    >
                      {obj.title}
                    </h4>

                    <p
                      className={`mt-2 font-[var(--font-body)] text-[14px] leading-[22px] ${
                        isHighlighted ? 'text-[#cbd5e1]' : 'text-[#4b5563]'
                      }`}
                    >
                      {obj.description}
                    </p>
                  </div>

                  <div
                    className={`mt-5 border-t pt-3 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1px] ${
                      isHighlighted
                        ? 'border-white/10 text-[#e8c265]'
                        : 'border-[#e5e7eb] text-[#64748b] group-hover:text-[#112587]'
                    }`}
                  >
                    Standard 0{idx + 1}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
