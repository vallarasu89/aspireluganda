import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import autodeskHeroBg from '../../assets/images/autodesk/autodesk-hero-bg.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { AUTODESK_SUITES } from '../../constants/homeData';

export function AutodeskFeatureSection() {
  return (
    <section
      id="autodesk"
      aria-labelledby="autodesk-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Summary + Featured Image */}
          <FadeInView className="flex flex-col items-start lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                Technology &amp; Software Solutions
              </span>
            </div>

            <h2
              id="autodesk-heading"
              className="mt-3 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
            >
              Digital Engineering &amp; BIM Licensing for East Africa
            </h2>

            <p className="mt-4 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
              Eliminate licensing audits, access regional currency settlement, and ensure
              immediate seat activation across your design engineering offices.
            </p>

            <div className="mt-6 aspect-[16/9] w-full overflow-hidden rounded-[6px] border border-[#e5e7eb] bg-white">
              <img
                src={autodeskHeroBg}
                alt="Autodesk BIM and digital engineering workstation deployment"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/autodesk-software"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] bg-[#112587] px-5 font-[var(--font-heading)] text-[14px] font-semibold text-white transition-colors hover:bg-[#0d1d6b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
              >
                <span>Autodesk Portfolio</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to="/software-licensing"
                className="inline-flex h-11 items-center justify-center rounded-[6px] border border-[#d1d5db] bg-white px-5 font-[var(--font-heading)] text-[14px] font-semibold text-[#161b2a] transition-colors hover:border-[#112587] hover:text-[#112587]"
              >
                Licensing Consultation
              </Link>
            </div>
          </FadeInView>

          {/* Right 2x2 Hairline-Divided Matrix */}
          <FadeInView delay={0.08} className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-[#e5e7eb] bg-[#e5e7eb] sm:grid-cols-2">
              {AUTODESK_SUITES.map((suite) => (
                <Link
                  key={suite.id}
                  to="/autodesk-software"
                  className="group flex flex-col justify-between bg-white p-7 transition-colors duration-150 hover:bg-[#f8f9fb] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#112587]"
                >
                  <div>
                    <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1px] text-[#112587]">
                      {suite.eyebrow}
                    </p>
                    <h3 className="mt-2 font-[var(--font-heading)] text-[19px] font-bold leading-[27px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                      {suite.title}
                    </h3>
                    <p className="mt-2 font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                      {suite.description}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 font-[var(--font-body)] text-[12.5px] font-semibold text-[#112587]">
                    <span>{suite.footerLabel}</span>
                    <ArrowRight
                      size={13}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
