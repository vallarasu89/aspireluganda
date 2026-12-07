import { ArrowRight, MessageSquareText } from 'lucide-react';
import heroManufacturingImg from '../../assets/images/manufacturing/hero-manufacturing.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';

export function ManufacturingClosingCtaSection() {
  return (
    <section
      id="get-a-quote"
      aria-labelledby="manufacturing-cta-heading"
      className="border-b border-[#e2e8f0] bg-[#f8fafc] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView
          y={36}
          scale={0.97}
          duration={0.7}
          className="relative overflow-hidden rounded-[20px] bg-[#0b1644] px-6 py-12 text-center text-white shadow-[0_20px_50px_-20px_rgba(11,22,68,0.5)] sm:px-12 lg:py-16"
        >
          <img
            src={heroManufacturingImg}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0f172a]/92 via-[#0b1644]/85 to-[#0f172a]/92"
          />

          <div className="relative z-10 mx-auto flex max-w-[680px] flex-col items-center">
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              INDUSTRIAL PROCUREMENT DESK
            </p>
            <h2
              id="manufacturing-cta-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-[36px]"
            >
              Keep your plant operating at peak productivity
            </h2>
            <p className="mt-3 font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#e2e8f0]">
              Connect with Aspirel&apos;s dedicated manufacturing procurement desk today for
              official technical licensing, scheduled MRO supply contracts, and mission-critical
              components.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Button href="#quote-desk" variant="accent" shape="pill">
                <span>Request a Quote</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>

              <Button href={CONTACT_INFO.whatsappHref} variant="glass" shape="pill">
                <MessageSquareText size={15} aria-hidden="true" />
                <span>WhatsApp Industrial Desk</span>
              </Button>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
