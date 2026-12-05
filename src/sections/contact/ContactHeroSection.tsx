import { Link } from 'react-router-dom';
import heroBadge from '../../assets/icons/contact/hero-badge.svg';
import heroChevron from '../../assets/icons/contact/hero-chevron.svg';
import heroBg from '../../assets/images/contact/hero-bg.png';
import { FadeInView } from '../../components/common/MotionPrimitives';

export function ContactHeroSection() {
  return (
    <section
      id="contact-hero"
      aria-labelledby="contact-hero-heading"
      className="relative overflow-hidden bg-[#112587] py-16 text-white md:py-20"
    >
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#112587] via-[#112587]/95 to-[#112587]/75"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8">
        <FadeInView>
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-2 text-sm text-[#e3e7fc]"
          >
            <Link to="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <img src={heroChevron} alt="" aria-hidden="true" className="h-2 w-1.5" />
            <span className="font-medium text-[#ffdf96]" aria-current="page">
              Contact &amp; Request a Quote
            </span>
          </nav>

          <div className="max-w-[768px]">
            <div className="mb-4 inline-flex items-center gap-2 rounded-[12px] bg-[#2e3f9e]/80 px-4 py-1 text-xs font-semibold tracking-[0.48px] text-white shadow-xs">
              <img src={heroBadge} alt="" aria-hidden="true" className="h-3.5 w-3" />
              <span>Official Institutional Procurement Portal · Uganda &amp; East Africa</span>
            </div>

            <h1
              id="contact-hero-heading"
              className="font-['Poppins'] text-3xl font-bold tracking-[-1.2px] text-white sm:text-4xl lg:text-[48px] lg:leading-[60px]"
            >
              Contact Us &amp; Request a Quote
            </h1>

            <p className="mt-4 max-w-[672px] text-base leading-[27px] text-[#e3e7fc] sm:text-[17px]">
              Tell us what you need. Send a list, BOQ or tender document through the form below, or
              call, WhatsApp or visit our office.
            </p>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
