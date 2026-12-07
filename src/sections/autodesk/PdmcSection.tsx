import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { PDMC_PRODUCTS } from '../../constants/autodeskData';

export function PdmcSection() {
  const prefersReducedMotion = useReducedMotion();
  const flagshipProducts = PDMC_PRODUCTS.slice(0, 2);
  const specializedProducts = PDMC_PRODUCTS.slice(2);

  return (
    <section
      id="pdmc-collection"
      aria-labelledby="pdmc-heading"
      className="relative overflow-hidden border-b border-[#1e293b] bg-[#0b1120] py-12 text-white lg:py-16"
    >
      {/* Precision CAD Concentric Circle & Crosshair Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Primary Orbital Mechanical Ring Assembly (Right) */}
        <motion.svg
          viewBox="0 0 640 640"
          fill="none"
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 120, repeat: Infinity, ease: 'linear' }
          }
          className="absolute -right-28 top-1/2 h-[540px] w-[540px] -translate-y-1/2 sm:-right-16 sm:h-[640px] sm:w-[640px] lg:-right-8 lg:h-[720px] lg:w-[720px]"
        >
          <circle cx="320" cy="320" r="300" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <circle
            cx="320"
            cy="320"
            r="252"
            stroke="rgba(232,194,101,0.16)"
            strokeWidth="1.25"
            strokeDasharray="8 10"
          />
          <circle cx="320" cy="320" r="196" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
          <circle
            cx="320"
            cy="320"
            r="138"
            stroke="rgba(232,194,101,0.12)"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
          <circle cx="320" cy="320" r="76" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          {/* Precision Radial Axis Lines */}
          <line
            x1="320"
            y1="10"
            x2="320"
            y2="630"
            stroke="rgba(255,255,255,0.045)"
            strokeWidth="1"
          />
          <line
            x1="10"
            y1="320"
            x2="630"
            y2="320"
            stroke="rgba(255,255,255,0.045)"
            strokeWidth="1"
          />
          {/* Pivot Markers */}
          <circle cx="320" cy="68" r="4" fill="#e8c265" fillOpacity="0.35" />
          <circle cx="572" cy="320" r="4" fill="#e8c265" fillOpacity="0.35" />
          <circle cx="124" cy="320" r="3.5" fill="rgba(255,255,255,0.22)" />
        </motion.svg>

        {/* Secondary Concentric Corner Rings (Bottom-Left) */}
        <svg
          viewBox="0 0 420 420"
          fill="none"
          className="absolute -bottom-36 -left-32 h-[380px] w-[380px] sm:h-[440px] sm:w-[440px]"
        >
          <circle cx="210" cy="210" r="195" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          <circle
            cx="210"
            cy="210"
            r="145"
            stroke="rgba(232,194,101,0.11)"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle cx="210" cy="210" r="92" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8 lg:gap-10">
        {/* Centered Header + Primary CTA */}
        <FadeInView className="flex flex-col items-center border-b border-white/10 pb-6 text-center">
          <div className="mx-auto flex max-w-[720px] flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#e8c265]">
                INDUSTRIAL &amp; MECHANICAL ENGINEERING
              </p>
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
            </div>
            <h2
              id="pdmc-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-white sm:text-[34px] lg:text-[40px]"
            >
              Product Design &amp; Manufacturing Collection
            </h2>
            <p className="font-[var(--font-body)] text-[14.5px] font-normal leading-[24px] text-[#cbd5e1] sm:text-[16px] sm:leading-[27px]">
              Equip mechanical designers, industrial fabricators, and production plants in
              Uganda with world-class parametric 3D CAD, simulation, and tooling
              automation.
            </p>

            <a
              href="#autodesk-quote-form"
              className="group mt-2 inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#e8c265] px-6 font-[var(--font-heading)] text-[14px] font-semibold text-[#161b2a] shadow-sm transition-colors hover:bg-[#dfb54d] sm:w-auto"
            >
              <span>Get PD&amp;M Collection quote</span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
          </div>
        </FadeInView>

        {/* Top Row: 2 Wide Core Suite Pillars */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {flagshipProducts.map((product, index) => (
            <FadeInView key={product.id} delay={index * 0.06} className="flex">
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group relative flex w-full flex-col justify-between gap-4 overflow-hidden rounded-[14px] border border-white/15 bg-[#162038] p-5 transition-colors duration-300 hover:border-[#e8c265]/50 hover:bg-[#1a2642] sm:flex-row sm:items-center sm:gap-5 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#e8c265] to-[#112587] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="flex items-start gap-3.5 sm:gap-5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-white shadow-sm ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105">
                    <img
                      src={product.icon}
                      alt=""
                      width={product.iconWidth}
                      height={product.iconHeight}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {product.tag ? (
                      <span className="inline-flex w-fit items-center rounded-[4px] bg-[#e8c265]/15 px-2.5 py-0.5 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.8px] text-[#e8c265]">
                        {product.tag}
                      </span>
                    ) : null}
                    <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[25px] text-white transition-colors group-hover:text-[#ffdf96] sm:text-[20px] sm:leading-[27px]">
                      {product.name}
                    </h3>
                    <p className="font-[var(--font-body)] text-[14px] leading-[21px] text-[#cbd5e1] sm:text-[14.5px] sm:leading-[22px]">
                      {product.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            </FadeInView>
          ))}
        </div>

        {/* Bottom 2x4 Horizontal Engineering Module Strips */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {specializedProducts.map((product, index) => (
            <FadeInView key={product.id} delay={(index % 4) * 0.05} className="flex">
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="group relative flex w-full items-start gap-3.5 overflow-hidden rounded-[14px] border border-white/12 bg-[#141d34] p-4 transition-colors duration-200 hover:border-[#e8c265]/50 hover:bg-[#192440] sm:p-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#e8c265] to-[#112587] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-white shadow-xs transition-transform duration-200 group-hover:scale-105">
                  <img
                    src={product.icon}
                    alt=""
                    width={product.iconWidth}
                    height={product.iconHeight}
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  {product.tag ? (
                    <span className="font-[var(--font-body)] text-[10.5px] font-bold uppercase tracking-[0.9px] text-[#e8c265]">
                      {product.tag}
                    </span>
                  ) : null}
                  <h3 className="font-[var(--font-heading)] text-[16.5px] font-bold leading-[22px] text-white transition-colors group-hover:text-[#ffdf96]">
                    {product.name}
                  </h3>
                  <p className="font-[var(--font-body)] text-[13.5px] leading-[20px] text-[#cbd5e1]">
                    {product.description}
                  </p>
                </div>
              </motion.article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
