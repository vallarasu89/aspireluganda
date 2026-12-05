import { FileUp, Phone } from 'lucide-react';
import heroHighwayImg from '../../assets/images/construction/hero-highway.jpg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';

export function ConstructionClosingCtaSection() {
  return (
    <section
      id="get-a-quote"
      aria-labelledby="construction-cta-heading"
      className="scroll-mt-24 border-b border-[#e5e7eb] bg-[#f8f9fb]/85 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView
          y={36}
          scale={0.97}
          duration={0.7}
          className="relative overflow-hidden rounded-[16px] bg-[#0b1644] px-6 py-12 text-center text-white shadow-[0_20px_50px_-20px_rgba(11,22,68,0.5)] sm:px-12 lg:py-16"
        >
          <img
            src={heroHighwayImg}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0f172a]/92 via-[#0b1644]/85 to-[#0f172a]/92"
          />

          <div className="relative z-10 mx-auto flex max-w-[660px] flex-col items-center">
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              CIVIL &amp; INFRASTRUCTURE DESK
            </p>
            <h2
              id="construction-cta-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-[34px]"
            >
              Planning a road or infrastructure project?
            </h2>
            <p className="mt-3 font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#e2e8f0]">
              Speak directly with our civil supply engineers in Kampala for bulk pricing, technical
              data sheets, and staged upcountry delivery schedules.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Button href="#project-supply" variant="accent" shape="pill">
                <FileUp size={15} aria-hidden="true" />
                <span>Upload Your BOQ</span>
              </Button>
              <Button href="tel:+256414580857" variant="glass" shape="pill">
                <Phone size={15} aria-hidden="true" />
                <span>Call +256 414 580 857</span>
              </Button>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
