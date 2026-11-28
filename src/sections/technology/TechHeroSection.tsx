import { Link } from 'react-router-dom';
import heroBadgeShieldIcon from '../../assets/icons/technology/hero-badge-shield.svg';
import heroQuoteDocIcon from '../../assets/icons/technology/hero-quote-doc.svg';
import heroArrowRightIcon from '../../assets/icons/technology/hero-arrow-right.svg';
import heroPartnerPinIcon from '../../assets/icons/technology/hero-partner-pin.svg';
import heroPartnerOfficeImg from '../../assets/images/technology/hero-partner-office.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';

export function TechHeroSection() {
  return (
    <section
      aria-labelledby="tech-hero-heading"
      className="relative overflow-hidden bg-[var(--color-primary)] text-[var(--color-white)]"
    >
      <div className="mx-auto flex min-h-[480px] max-w-[var(--container-width)] flex-col justify-center px-4 pb-16 pt-12 sm:px-8 lg:min-h-[514px] lg:pb-[84px] lg:pt-[56px]">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 font-[var(--font-body)] text-[14px] leading-[22px]">
            <li>
              <Link
                to="/"
                className="text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#a2aefd]">
              ›
            </li>
            <li>
              <Link
                to="/#products"
                className="text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
              >
                Products
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#a2aefd]">
              ›
            </li>
            <li
              aria-current="page"
              className="font-medium text-[var(--color-accent-light)]"
            >
              Technology Solutions
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Content */}
          <FadeInView className="flex flex-col items-start lg:col-span-8">
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-[12px] bg-[var(--color-secondary)] px-4 py-1 shadow-[var(--shadow-xs)]">
              <img
                src={heroBadgeShieldIcon}
                alt=""
                width={10.67}
                height={13.33}
                aria-hidden="true"
                className="shrink-0"
              />
              <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-hero-chip)]">
                Enterprise IT, Software Licences &amp; Precision Field Tech in Uganda
              </span>
            </div>

            <h1
              id="tech-hero-heading"
              className="mb-4 font-[var(--font-heading)] text-[34px] font-bold leading-[42px] tracking-[-1.2px] text-[var(--color-white)] sm:text-[42px] sm:leading-[50px] lg:text-[48px] lg:leading-[56px]"
            >
              Technology Solutions
            </h1>

            <p className="mb-6 max-w-[768px] font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-on-dark)] sm:text-[17px] sm:leading-[27.63px]">
              Aspirel supplies the technology Ugandan organisations use to design, run and manage
              their work: professional design and business software, customised management systems,
              computers and office devices, and Topcon surveying equipment and drones for site work.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button href="#tech-quote" variant="accent" className="h-[48px] !px-6 shadow-[var(--shadow-cta)]">
                <img
                  src={heroQuoteDocIcon}
                  alt=""
                  width={13.33}
                  height={16.67}
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span>Request a technology quote</span>
              </Button>

              <Link
                to="/autodesk-software"
                className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[8px] bg-[var(--color-secondary)] px-6 font-[var(--font-body)] text-[16px] font-semibold leading-[24px] tracking-[0.16px] text-[var(--color-white)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-secondary)]/85"
              >
                <span>Looking for Autodesk?</span>
                <img
                  src={heroArrowRightIcon}
                  alt=""
                  width={16}
                  height={12}
                  aria-hidden="true"
                  className="shrink-0"
                />
              </Link>
            </div>
          </FadeInView>

          {/* Right Partner Card */}
          <FadeInView delay={0.08} className="flex justify-start lg:col-span-4 lg:justify-end">
            <div className="relative h-[255px] w-full max-w-[340px] overflow-hidden rounded-[8px] bg-[var(--color-on-dark)] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">
              <img
                src={heroPartnerOfficeImg}
                alt="Aspirel Kampala software distribution and engineering support desk"
                width={340}
                height={255}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(17,37,135,0.8)] via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-1 rounded-[4px] bg-white/90 p-4 shadow-[var(--shadow-cta)] backdrop-blur-[12px]">
                <div className="flex items-center gap-2">
                  <img
                    src={heroPartnerPinIcon}
                    alt=""
                    width={10}
                    height={20}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <span className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-ink-dark)]">
                    TIER-1 INSTITUTIONAL PARTNER
                  </span>
                </div>
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  Official Kampala software distribution &amp; support desk.
                </p>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
