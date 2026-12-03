import { FadeInView } from '../../components/common/MotionPrimitives';
import { RELIABILITY_STATS } from '../../constants/homeData';

export function ReliabilitySection() {
  return (
    <section
      id="reliability"
      aria-labelledby="reliability-heading"
      className="bg-[#0f172a] py-20 text-white lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              Institutional Provenance
            </p>
            <h2
              id="reliability-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[40px]"
            >
              Supplying over 240,000 km² of Uganda&apos;s national territory
            </h2>
          </div>

          <blockquote className="border-l-2 border-[#e8c265] pl-5 font-[var(--font-body)] text-[15.5px] italic leading-[26px] text-[#cbd5e1] lg:col-span-5">
            “Our commitment is simple: eliminate procurement bottlenecks so Uganda&apos;s
            engineers, project leaders, and institutions can build the future without delay.”
          </blockquote>
        </FadeInView>

        <div className="grid grid-cols-1 divide-y divide-[#1e293b] rounded-[6px] border border-[#1e293b] bg-[#1e293b]/40 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {RELIABILITY_STATS.map((stat, index) => (
            <FadeInView
              key={stat.id}
              delay={index * 0.05}
              className="flex flex-col gap-1.5 p-7"
            >
              <p className="font-[var(--font-heading)] text-[38px] font-bold leading-[44px] tracking-[-0.03em] text-[#e8c265] sm:text-[44px]">
                {stat.value}
              </p>
              <p className="font-[var(--font-heading)] text-[16px] font-bold leading-[24px] text-white">
                {stat.label}
              </p>
              <p className="font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#94a3b8]">
                {stat.sublabel}
              </p>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
