import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import enablementCheckIcon from '../../assets/icons/autodesk/enablement-check.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { ENABLEMENT_CARDS } from '../../constants/autodeskData';

export function EnablementSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="training-support"
      aria-labelledby="enablement-heading"
      className="border-b border-[#e5e7eb] bg-white py-12 lg:py-16"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8 lg:gap-10">
        <FadeInView className="mx-auto flex max-w-[672px] flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#112587]">
              END-TO-END ENABLEMENT
            </p>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="enablement-heading"
            className="font-[var(--font-heading)] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[#161b2a] sm:text-[34px] lg:text-[40px]"
          >
            Buy, Get Support &amp; Train Your Team
          </h2>
          <p className="font-[var(--font-body)] text-[14.5px] font-normal leading-[24px] text-[#4b5563] sm:text-[16px] sm:leading-[27px]">
            Aspirel Uganda provides licensed software backed by local engineering support,
            direct invoicing, and practical CAD/BIM workshops.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ENABLEMENT_CARDS.map((card, index) => {
            const isPrimary = card.ctaVariant === 'primary';
            return (
              <FadeInView
                key={card.id}
                delay={index * 0.08}
                className={`flex ${index === ENABLEMENT_CARDS.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <motion.article
                  whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="group relative flex w-full flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                  {/* Solid Matte Dark Navy Header Cap */}
                  <div className="relative overflow-hidden border-b-[2px] border-[#e8c265] bg-[#0f172a] px-5 py-5 text-white sm:px-7 sm:py-6">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:28px_28px]"
                    />
                    <div className="relative z-10 flex items-center">
                      <div className="flex size-[48px] items-center justify-center rounded-[12px] bg-white/95 shadow-md ring-2 ring-[#e8c265]/40 transition-transform duration-300 group-hover:scale-105 sm:size-[52px]">
                        <img
                          src={card.icon}
                          alt=""
                          width={card.iconWidth}
                          height={card.iconHeight}
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <h3 className="relative z-10 mt-4 font-[var(--font-heading)] text-[19px] font-bold leading-[26px] text-white transition-colors duration-200 group-hover:text-[#ffdf96] sm:mt-5 sm:text-[21px] sm:leading-[28px]">
                      {card.title}
                    </h3>
                  </div>

                  {/* Structured Content & Action Body */}
                  <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:gap-6 sm:p-7">
                    <div className="flex flex-col gap-4">
                      <p className="font-[var(--font-body)] text-[14.5px] font-normal leading-[24px] text-[#4b5563]">
                        {card.description}
                      </p>

                      {card.highlightBox ? (
                        <div className="rounded-[10px] border border-[#e5e7eb] border-l-[3px] border-l-[#112587] bg-[#f8f9fb] p-4 shadow-xs">
                          <p className="font-[var(--font-body)] text-[14px] font-bold leading-[20px] tracking-[0.28px] text-[#112587]">
                            {card.highlightBox.title}
                          </p>
                          <p className="mt-1 font-[var(--font-body)] text-[13.5px] font-normal leading-[21px] text-[#4b5563]">
                            {card.highlightBox.subtitle}
                          </p>
                        </div>
                      ) : null}

                      <ul className="flex flex-col gap-2.5 border-t border-[#f1f5f9] pt-4">
                        {card.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#eef1fb]">
                              <img
                                src={enablementCheckIcon}
                                alt=""
                                width={12}
                                height={12}
                                aria-hidden="true"
                              />
                            </span>
                            <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#374151]">
                              {bullet}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={card.ctaHref}
                      className={`inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-[8px] font-[var(--font-heading)] text-[14.5px] font-semibold leading-[22px] transition-all duration-200 ${
                        isPrimary
                          ? 'bg-[#e8c265] text-[#161b2a] shadow-sm hover:bg-[#dfb54d]'
                          : 'border border-[#112587]/20 bg-[#f8f9fb] text-[#112587] group-hover:border-[#112587] group-hover:bg-[#112587] group-hover:text-white hover:bg-[#0d1d6b]'
                      }`}
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </a>
                  </div>
                </motion.article>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
