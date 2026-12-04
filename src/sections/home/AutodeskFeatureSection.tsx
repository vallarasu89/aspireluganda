import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import autodeskHeroBg from '../../assets/images/all images/autodesk-hero-bg.webp';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { AUTODESK_SUITES } from '../../constants/homeData';

export function AutodeskFeatureSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="autodesk"
      aria-labelledby="autodesk-heading"
      className="relative overflow-hidden border-b border-[#1e2d6e] bg-gradient-to-br from-[#091235] via-[#0f1d59] to-[#112587] py-20 text-white lg:py-28"
    >
      {/* Subtle Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <div className="relative z-10 mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Summary + Featured Image */}
          <FadeInView className="flex flex-col items-start lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
                Technology &amp; Software Solutions
              </span>
            </div>

            <h2
              id="autodesk-heading"
              className="mt-3 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[40px]"
            >
              Digital Engineering &amp; BIM Licensing for East Africa
            </h2>

            <p className="mt-4 font-[var(--font-body)] text-[16px] leading-[27px] text-[#dbe2f8]">
              Eliminate licensing audits, access regional currency settlement, and ensure
              immediate seat activation across your design engineering offices.
            </p>

            <div className="group mt-6 aspect-[16/9] w-full overflow-hidden rounded-[10px] border border-white/15 bg-[#091235] shadow-2xl">
              <img
                src={autodeskHeroBg}
                alt="Autodesk BIM and digital engineering workstation deployment"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/autodesk-software"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] bg-[#e8c265] px-5 font-[var(--font-heading)] text-[14px] font-semibold text-[#161b2a] shadow-md transition-colors hover:bg-[#dfb54d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c265]"
              >
                <span>Autodesk Portfolio</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to="/software-licensing"
                className="inline-flex h-11 items-center justify-center rounded-[6px] border border-white/30 bg-white/10 px-5 font-[var(--font-heading)] text-[14px] font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                Licensing Consultation
              </Link>
            </div>
          </FadeInView>

          {/* Right 2x2 Elevated Dark Glass Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {AUTODESK_SUITES.map((suite, idx) => (
              <FadeInView key={suite.id} delay={idx * 0.06} className="flex">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="flex w-full"
                >
                  <Link
                    to="/autodesk-software"
                    className="group relative flex w-full flex-col justify-between overflow-hidden rounded-[12px] border border-white/15 bg-white/[0.06] p-7 backdrop-blur-sm transition-colors duration-300 hover:border-[#e8c265]/60 hover:bg-white/[0.11] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#e8c265]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />
                    <div>
                      <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1px] text-[#e8c265]">
                        {suite.eyebrow}
                      </p>
                      <h3 className="mt-2 font-[var(--font-heading)] text-[19px] font-bold leading-[27px] text-white transition-colors group-hover:text-[#ffdf96]">
                        {suite.title}
                      </h3>
                      <p className="mt-2 font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#cbd5e1]">
                        {suite.description}
                      </p>
                    </div>

                    <span className="mt-6 inline-flex items-center gap-1.5 font-[var(--font-body)] text-[12.5px] font-semibold text-[#e8c265]">
                      <span>{suite.footerLabel}</span>
                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                </motion.div>
              </FadeInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
