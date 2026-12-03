import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import whoWeAreImg from '../../assets/images/who-we-are.jpg';
import { FadeInView } from '../../components/common/MotionPrimitives';

const IMPACT_METRICS = [
  { value: '150+', label: 'Institutional & Corporate Clients' },
  { value: '12+', label: 'Authorized Global OEM Alliances' },
  { value: '100%', label: 'PPDA & URA Tax Compliant' },
  { value: '48hr', label: 'Kampala Metro Dispatch SLA' },
];

export function WhoWeAreSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Image Column */}
          <FadeInView className="lg:col-span-5">
            <div className="group overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white shadow-[0_18px_40px_-16px_rgba(15,23,42,0.12)]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={whoWeAreImg}
                  alt="Aspirel Uganda engineering and procurement team"
                  width={596}
                  height={447}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-[#e5e7eb] bg-white px-5 py-4">
                <div>
                  <p className="font-[var(--font-heading)] text-[14px] font-bold text-[#161b2a]">
                    100% Institutional Compliance
                  </p>
                  <p className="font-[var(--font-body)] text-[12.5px] text-[#4b5563]">
                    Certified tax clearance &amp; national PPDA supplier registry
                  </p>
                </div>
                <CheckCircle2 size={20} aria-hidden="true" className="shrink-0 text-[#112587]" />
              </div>
            </div>
          </FadeInView>

          {/* Right Copy Column */}
          <FadeInView delay={0.08} className="flex flex-col items-start lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                Enterprise Lineage
              </p>
            </div>

            <h2
              id="who-we-are-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[34px] lg:text-[38px]"
            >
              A Trusted Ugandan Partner for Engineering, Technology, and Industrial Supply
            </h2>

            <p className="mt-4 font-[var(--font-body)] text-[16px] leading-[26px] text-[#4b5563]">
              Aspirel Uganda Limited bridges the gap between global technology manufacturers and
              regional project execution. Operating from Kampala, we serve as a single-source
              partner for engineering firms, infrastructure contractors, and enterprise clients
              delivering advanced software solutions like Autodesk alongside industrial hardware,
              electrical equipment, and safety supplies.
            </p>

            <p className="mt-3.5 font-[var(--font-body)] text-[16px] leading-[26px] text-[#4b5563]">
              From our strategic coordination hub in Kampala, we streamline multi-vendor
              procurement pipelines into transparent, single-contract purchase orders. Whether
              delivering certified industrial instrumentation or genuine institutional software
              deployments, our focus remains absolute reliability.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-[#e5e7eb] pt-5">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-[6px] bg-[#112587] px-5 py-2.5 font-[var(--font-heading)] text-[14px] font-semibold text-white transition-colors hover:bg-[#0d1d6b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
              >
                <span>Learn more about Aspirel</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>

              <Link
                to="/partners"
                className="inline-flex items-center gap-2 font-[var(--font-heading)] text-[14.5px] font-semibold text-[#161b2a] transition-colors hover:text-[#112587] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
              >
                <span>Explore OEM Partners</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </FadeInView>
        </div>

        {/* 4-Column Enterprise Impact Strip */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {IMPACT_METRICS.map((metric, idx) => (
            <FadeInView key={metric.label} delay={idx * 0.05}>
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="flex flex-col justify-between rounded-[10px] border border-[#e5e7eb] bg-white p-5 shadow-xs transition-shadow hover:border-[#112587]/35 hover:shadow-md sm:p-6"
              >
                <span className="font-[var(--font-heading)] text-[28px] font-bold leading-none tracking-[-0.03em] text-[#112587] sm:text-[34px]">
                  {metric.value}
                </span>
                <span className="mt-2 font-[var(--font-body)] text-[13px] font-medium leading-[19px] text-[#4b5563]">
                  {metric.label}
                </span>
              </motion.div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
