import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import whoWeAreImg from '../../assets/images/who-we-are.png';
import { FadeInView } from '../../components/common/MotionPrimitives';

export function WhoWeAreSection() {
  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Image Column */}
        <FadeInView className="lg:col-span-5">
          <div className="overflow-hidden rounded-[6px] border border-[#e5e7eb] bg-white">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={whoWeAreImg}
                alt="Aspirel Uganda engineering and procurement team"
                width={596}
                height={447}
                loading="lazy"
                className="h-full w-full object-cover"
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
          <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
            Enterprise Lineage
          </p>

          <h2
            id="who-we-are-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[28px] font-bold leading-[1.24] tracking-[-0.02em] text-[#161b2a] sm:text-[34px] lg:text-[36px]"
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
              className="inline-flex items-center gap-2 font-[var(--font-heading)] text-[14.5px] font-semibold text-[#112587] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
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
    </section>
  );
}
