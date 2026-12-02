import { Link } from 'react-router-dom';
import ctaQuote from '../../assets/icons/partners/cta-quote.svg';
import ctaWhatsapp from '../../assets/icons/partners/cta-whatsapp.svg';
import { CONTACT_INFO } from '../../constants/navigation';
import { FadeInView } from '../../components/common/MotionPrimitives';

export function PartnersClosingCtaSection() {
  return (
    <section
      aria-labelledby="partners-cta-heading"
      className="bg-[#e8c265] py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2
                id="partners-cta-heading"
                className="font-['Poppins'] text-2xl font-bold tracking-tight text-[#112587] sm:text-3xl"
              >
                Looking for a certified brand or product line?
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[#112587]/85">
                Speak with our procurement team for genuine OEM quotations, batch certificates,
                and East Africa delivery timelines.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/request-quote"
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#112587] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0c1b66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
              >
                <img src={ctaQuote} alt="" aria-hidden="true" className="h-4 w-4" />
                <span>Request a Quote</span>
              </Link>

              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#112587] shadow-sm transition-all hover:bg-[#f4f6fc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
              >
                <img src={ctaWhatsapp} alt="" aria-hidden="true" className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
