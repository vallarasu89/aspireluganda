import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import corporateOrdersImg from '../../assets/images/all images/corporate-orders.webp';
import heroIndustrialImg from '../../assets/images/all images/hero-industrial.webp';
import sourceTechImg from '../../assets/images/all images/source-technology1.webp';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SUPPLY_PILLARS } from '../../constants/aboutData';

const PILLAR_IMAGES = [sourceTechImg, heroIndustrialImg, corporateOrdersImg];

export function WhatWeDoSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="what-we-do"
      aria-labelledby="what-we-do-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb]/85 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView
          y={36}
          duration={0.68}
          className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div className="max-w-[620px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                OUR CAPABILITIES
              </p>
            </div>
            <h2
              id="what-we-do-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[34px] lg:text-[38px]"
            >
              Three Integrated Supply Pillars
            </h2>
          </div>
          <p className="max-w-[440px] font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#4b5563]">
            Direct manufacturer relationships paired with rigorous import clearance guarantee
            authenticity, rapid delivery cycles, and localized enterprise support.
          </p>
        </FadeInView>

        {/* 3 Image-Rich Pillar Cards (matching Home CoreBusinessAreasSection) */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SUPPLY_PILLARS.map((pillar, index) => {
            const cardImage = PILLAR_IMAGES[index % PILLAR_IMAGES.length];
            return (
              <FadeInView
                key={pillar.id}
                delay={index * 0.1}
                y={42}
                scale={0.96}
                duration={0.65}
                className="flex"
              >
                <motion.article
                  whileHover={prefersReducedMotion ? undefined : { y: -9, scale: 1.015 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="group flex w-full flex-col justify-between overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white shadow-xs transition-shadow duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_40px_-14px_rgba(17,37,135,0.2)]"
                >
                  <div>
                    {/* Card Photo */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0f172a]">
                      <img
                        src={cardImage}
                        alt={pillar.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/70 via-[#0f172a]/15 to-transparent"
                      />
                      <span className="absolute left-4 top-4 rounded-[4px] bg-[#0f172a]/80 px-2.5 py-1 font-[var(--font-heading)] text-[11.5px] font-bold tracking-[0.06em] text-[#e8c265] backdrop-blur-xs">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="p-6">
                      <h3 className="font-[var(--font-heading)] text-[20px] font-bold leading-[28px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                        {pillar.title}
                      </h3>

                      <p className="mt-2 font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                        {pillar.description}
                      </p>

                      <ul className="mt-4 flex flex-col gap-2 border-t border-[#e5e7eb] pt-4">
                        {pillar.items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2
                              size={15}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-[#112587]"
                            />
                            <span className="font-[var(--font-body)] text-[13.5px] leading-[20px] text-[#4b5563]">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-[#f1f5f9] px-6 py-4">
                    <Link
                      to={pillar.ctaHref}
                      className="inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[14px] font-semibold text-[#112587]"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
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
