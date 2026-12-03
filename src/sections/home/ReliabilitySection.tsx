import { motion, useReducedMotion } from 'framer-motion';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { RELIABILITY_STATS } from '../../constants/homeData';

export function ReliabilitySection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="reliability"
      aria-labelledby="reliability-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#091235] to-[#0f172a] py-20 text-white lg:py-28"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-[#112587]/35 blur-[110px]"
      />

      <div className="relative z-10 mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
                Institutional Provenance
              </p>
            </div>
            <h2
              id="reliability-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[40px]"
            >
              Supplying over 240,000 km² of Uganda&apos;s national territory
            </h2>
          </div>

          <blockquote className="rounded-r-[10px] border-l-2 border-[#e8c265] bg-white/[0.04] p-5 font-[var(--font-body)] text-[15.5px] italic leading-[26px] text-[#cbd5e1] backdrop-blur-xs lg:col-span-5">
            “Our commitment is simple: eliminate procurement bottlenecks so Uganda&apos;s
            engineers, project leaders, and institutions can build the future without delay.”
          </blockquote>
        </FadeInView>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RELIABILITY_STATS.map((stat, index) => (
            <FadeInView key={stat.id} delay={index * 0.06} className="flex">
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group relative flex w-full flex-col justify-between overflow-hidden rounded-[12px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-colors duration-300 hover:border-[#e8c265]/50 hover:bg-white/[0.08]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <p className="font-[var(--font-heading)] text-[38px] font-bold leading-[44px] tracking-[-0.03em] text-[#e8c265] sm:text-[44px]">
                  {stat.value}
                </p>
                <div className="mt-4">
                  <p className="font-[var(--font-heading)] text-[16px] font-bold leading-[24px] text-white">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#94a3b8]">
                    {stat.sublabel}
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
