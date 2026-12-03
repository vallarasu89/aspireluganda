import { Link } from 'react-router-dom';
<<<<<<< HEAD
import heroBadgeShieldIcon from '../../assets/icons/procurement/hero-badge-shield.svg';
import heroBg from '../../assets/images/hero-bg.png';
=======
import heroBadge from '../../assets/icons/contact/hero-badge.svg';
import heroChevron from '../../assets/icons/contact/hero-chevron.svg';
import heroBg from '../../assets/images/contact/hero-bg.png';
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0
import { FadeInView } from '../../components/common/MotionPrimitives';

export function ContactHeroSection() {
  return (
    <section
<<<<<<< HEAD
      id="contact-hero"
      aria-labelledby="contact-hero-heading"
      className="relative flex min-h-[300px] w-full items-center overflow-hidden bg-[var(--color-primary)] text-[var(--color-white)] sm:min-h-[360px] lg:min-h-[420px]"
    >
      {/* Aerial Photography Background with Blue Overlays */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={heroBg}
          alt=""
          width={1280}
          height={700}
          fetchPriority="high"
          className="h-full w-full object-cover object-center opacity-65"
        />
        {/* Horizontal gradient for text readability while revealing landscape */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #0f227b 0%, rgba(17, 37, 135, 0.88) 45%, rgba(17, 37, 135, 0.7) 100%)',
          }}
        />
        {/* Soft top-down vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(17, 37, 135, 0.4) 0%, rgba(15, 34, 123, 0.75) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[var(--container-width)] px-4 py-8 sm:px-6 sm:py-14 md:px-8 lg:py-20">
        {/* Breadcrumb: Home > Contact & Request a Quote */}
        <nav aria-label="Breadcrumb" className="mb-3 sm:mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 font-[var(--font-body)] text-[13px] leading-[20px] sm:gap-2 sm:text-[14px] sm:leading-[22px]">
            <li>
              <Link
                to="/"
                className="text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-[var(--color-on-dark)]/70">
              &gt;
            </li>
            <li aria-current="page" className="font-medium text-[var(--color-white)]">
              Contact &amp; Request a Quote
            </li>
          </ol>
        </nav>

        <FadeInView className="flex max-w-[820px] flex-col items-start gap-3 sm:gap-4">
          {/* Badge: Official Institutional Procurement Portal · Uganda & East Africa */}
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 sm:px-3.5 backdrop-blur-[6px]">
            <img
              src={heroBadgeShieldIcon}
              alt=""
              width={12}
              height={14}
              aria-hidden="true"
              className="size-3 shrink-0 sm:size-3.5"
            />
            <span className="font-[var(--font-body)] text-[11px] font-semibold leading-[15px] tracking-[0.2px] text-[#a8b3ff] sm:text-[13px] sm:leading-[16px] sm:tracking-[0.3px]">
              Official Institutional Procurement Portal · Uganda &amp; East Africa
            </span>
          </div>

          {/* Heading (H1): Contact Us & Request a Quote */}
          <h1
            id="contact-hero-heading"
            className="font-[var(--font-heading)] text-[26px] font-bold leading-[34px] tracking-[-0.5px] text-[var(--color-white)] xs:text-[30px] xs:leading-[38px] sm:text-[40px] sm:leading-[48px] lg:text-[48px] lg:leading-[56px] lg:tracking-[-1px]"
          >
            Contact Us &amp; Request a Quote
          </h1>

          {/* Subtitle */}
          <p className="max-w-[760px] font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-on-dark)] sm:text-[16px] sm:leading-[25px] lg:text-[17.5px] lg:leading-[28px]">
            Tell us what you need. Send a list, BOQ or tender document through the form below, or
            call, WhatsApp or visit our office.
          </p>
=======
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
              Tell us what you need. Send a list, BOQ or tender document through the form below,
              or call, WhatsApp or visit our office.
            </p>
          </div>
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0
        </FadeInView>
      </div>
    </section>
  );
}
