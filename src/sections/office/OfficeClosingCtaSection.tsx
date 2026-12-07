import ctaQuoteIcon from '../../assets/icons/office/cta-quote.svg';
import ctaWhatsappIcon from '../../assets/icons/office/cta-whatsapp.svg';
import heroOfficeEventImg from '../../assets/images/office/hero-office-event.jpg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';

export function OfficeClosingCtaSection() {
  return (
    <section
      id="get-a-quote"
      aria-labelledby="office-cta-heading"
      className="scroll-mt-24 border-b border-[#e2e8f0] bg-[#f8fafc] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView
          y={36}
          scale={0.97}
          duration={0.7}
          className="relative overflow-hidden rounded-[20px] bg-[#0b1644] px-6 py-12 text-center text-white shadow-[0_20px_50px_-20px_rgba(11,22,68,0.5)] sm:px-12 lg:py-16"
        >
          <img
            src={heroOfficeEventImg}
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
              CORPORATE &amp; EVENT DESK
            </p>
            <h2
              id="office-cta-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-[34px]"
            >
              Equip your office, home or event
            </h2>
            <p className="mt-3 font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#e2e8f0]">
              Tell us what you need, the quantities and your location, and we will send a quotation.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Button href="#corporate-orders" variant="accent" shape="pill">
                <img
                  src={ctaQuoteIcon}
                  alt=""
                  width={14}
                  height={16}
                  aria-hidden="true"
                  className="brightness-0"
                />
                <span>Request a Quote</span>
              </Button>
              <Button
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                shape="pill"
              >
                <img
                  src={ctaWhatsappIcon}
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </Button>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
