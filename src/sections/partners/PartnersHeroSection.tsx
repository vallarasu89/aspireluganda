import { Link } from 'react-router-dom';
import heroPattern from '../../assets/icons/partners/hero-pattern.svg';
import heroBadgeShield from '../../assets/icons/partners/hero-badge-shield.svg';
import heroArrow from '../../assets/icons/partners/hero-arrow.svg';
import heroQuote from '../../assets/icons/partners/hero-quote.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';

export function PartnersHeroSection() {
  return (
    <section
      aria-labelledby="partners-hero-heading"
      className="relative overflow-hidden bg-[#112587] py-16 text-white md:py-24"
    >
      <img
        src={heroPattern}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0b1963]/90 via-[#112587]/85 to-[#1b33a8]/90"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-white/75">
            <Link to="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/about" className="transition-colors hover:text-white">
              About
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#e8c265]" aria-current="page">
              Business Partners
            </span>
          </nav>

          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#2e3f9e]/80 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[#e8c265] uppercase">
              <img src={heroBadgeShield} alt="" aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Authorized Alliances &amp; OEM Network</span>
            </div>

            <h1
              id="partners-hero-heading"
              className="font-['Poppins'] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[48px] lg:leading-[1.15]"
            >
              Our Business Partners
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Connecting Uganda and East Africa with leading global technology, industrial,
              electrical, water treatment, and engineering brands — backed by genuine
              manufacturer warranties and direct technical support.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#partner-directory"
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#e8c265] px-6 py-3.5 text-sm font-semibold text-[#112587] shadow-sm transition-all hover:bg-[#dfb54d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c265]"
              >
                <span>Explore Partner Brands</span>
                <img src={heroArrow} alt="" aria-hidden="true" className="h-3.5 w-3.5" />
              </a>

              <Link
                to="/request-quote"
                className="inline-flex items-center gap-2.5 rounded-lg border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <img src={heroQuote} alt="" aria-hidden="true" className="h-4 w-4" />
                <span>Request a Partner Quote</span>
              </Link>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
