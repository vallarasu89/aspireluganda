import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import ourStoryCollabImg from '../../assets/images/about/our-story-collaboration.jpg';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { STORY_STATS } from '../../constants/aboutData';

export function OurStorySection() {
  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className="border-b border-[#e5e7eb] bg-white/85 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Framed Image Column (sticky until section ends) */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <FadeInView x={-28} y={28} duration={0.7}>
              <div className="group overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white shadow-[0_18px_40px_-16px_rgba(15,23,42,0.12)]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={ourStoryCollabImg}
                    alt="Aspirel engineers and procurement officers collaborating on site-ready specifications"
                    width={596}
                    height={447}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-[#e5e7eb] bg-white px-5 py-4">
                  <div>
                    <p className="font-[var(--font-heading)] text-[14px] font-bold text-[#161b2a]">
                      Registered Vendor — PPDA &amp; URA Fully Certified Entity
                    </p>
                    <p className="font-[var(--font-body)] text-[12.5px] text-[#4b5563]">
                      On-the-ground technical collaboration
                    </p>
                  </div>
                  <CheckCircle2 size={20} aria-hidden="true" className="shrink-0 text-[#112587]" />
                </div>
              </div>
            </FadeInView>
          </div>

          {/* Right Copy Column */}
          <div className="flex flex-col items-start lg:col-span-7">
            <FadeInView y={32} duration={0.65}>
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
                <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                  OUR EVOLUTION
                </p>
              </div>

              <h2
                id="our-story-heading"
                className="mt-2.5 font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[34px] lg:text-[38px]"
              >
                From ICT distributor to multi-line supplier
              </h2>
            </FadeInView>

            <FadeInView y={34} delay={0.1} duration={0.68}>
              <p className="mt-4 font-[var(--font-body)] text-[16px] leading-[26px] text-[#4b5563]">
                Aspirel Uganda Limited began as a focused ICT solutions provider and hardware
                reseller. Through our involvement in major civil works, national utility expansions,
                infrastructure developments, and corporate institutional projects across the region, we
                gained firsthand insight into a recurring challenge in the Ugandan marketplace:
                organizations and project managers often had to rely on multiple suppliers to meet
                their technology, equipment, and infrastructure needs.
              </p>

              <p className="mt-3.5 font-[var(--font-body)] text-[16px] leading-[26px] text-[#4b5563]">
                Recognizing this gap, we evolved our business to become a trusted multi-line
                institutional supplier, providing integrated solutions under one roof. Today, Aspirel
                bridges the gap between digital innovation and physical infrastructure by combining
                world-class design and engineering software, including Autodesk Forma, Revit, AutoCAD
                and Civil 3D, with a comprehensive range of industrial and mechanical equipment,
                surveying instruments, electrical supplies, construction supplies, and corporate
                office furnishings.
              </p>

              <p className="mt-3.5 font-[var(--font-body)] text-[16px] leading-[26px] text-[#4b5563]">
                Our approach is built on simplifying procurement, strengthening project delivery, and
                providing organizations with a reliable, technically capable partner who understands
                both the digital tools and physical resources required to bring projects to life.
              </p>
            </FadeInView>

            {/* Clean Modern Stat Cards */}
            <div className="mt-7 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
              {STORY_STATS.map((stat, idx) => (
                <MotionCard
                  key={stat.id}
                  delay={0.12 + idx * 0.1}
                  hoverY={-6}
                  className="flex flex-col rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fb] p-5 transition-colors hover:border-[#112587]/40 hover:bg-white hover:shadow-[0_14px_28px_-14px_rgba(17,37,135,0.18)]"
                >
                  <span
                    className={`font-[var(--font-heading)] text-[32px] font-bold leading-[1.15] tracking-[-0.02em] ${stat.valueColorClass}`}
                  >
                    {stat.value}
                  </span>
                  <span className="mt-1 font-[var(--font-body)] text-[13.5px] font-medium text-[#4b5563]">
                    {stat.label}
                  </span>
                </MotionCard>
              ))}
            </div>

            <FadeInView y={24} delay={0.22} duration={0.6} className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#what-we-do"
                className="inline-flex items-center gap-2 rounded-[6px] bg-[#112587] px-5 py-2.5 font-[var(--font-heading)] text-[14px] font-semibold text-white transition-colors hover:bg-[#0d1d6b]"
              >
                <span>Explore Supply Pillars</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[14px] font-semibold text-[#112587] transition-opacity hover:opacity-80"
              >
                <span>Contact Kampala Desk</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </FadeInView>
          </div>
        </div>
      </div>
    </section>
  );
}
