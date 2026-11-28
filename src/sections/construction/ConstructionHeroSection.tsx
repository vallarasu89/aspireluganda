import { Link } from 'react-router-dom';
import heroBadgeShieldIcon from '../../assets/icons/construction/hero-badge-shield.svg';
import heroQuoteDocIcon from '../../assets/icons/construction/hero-quote-doc.svg';
import heroUploadBoqIcon from '../../assets/icons/construction/hero-upload-boq.svg';
import heroHighwayImg from '../../assets/images/construction/hero-highway.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';

export function ConstructionHeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="construction-hero-heading"
      className="relative flex min-h-[480px] items-center overflow-hidden bg-[var(--color-primary)] text-[var(--color-white)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={heroHighwayImg}
          alt=""
          width={1280}
          height={480}
          fetchPriority="high"
          className="h-full w-full object-cover opacity-40 mix-blend-luminosity"
        />
        <div
          className="absolute inset-y-0 left-0 w-full lg:w-3/4"
          style={{
            background:
              'linear-gradient(90deg, #112587 0%, rgba(17, 37, 135, 0.9) 50%, rgba(17, 37, 135, 0) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[var(--container-width)] px-4 py-14 sm:px-8">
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
            <li aria-current="page" className="font-medium text-[var(--color-accent-light)]">
              Construction &amp; Infrastructure Supplies
            </li>
          </ol>
        </nav>

        <FadeInView className="flex max-w-[672px] flex-col items-start gap-4">
          <div className="inline-flex items-center gap-1.5 rounded-[12px] bg-white/10 px-4 py-1 backdrop-blur-[8px]">
            <img
              src={heroBadgeShieldIcon}
              alt=""
              width={14.67}
              height={14}
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-accent-light)]">
              Institutional Civil Procurement · East Africa
            </span>
          </div>

          <h1
            id="construction-hero-heading"
            className="font-[var(--font-heading)] text-[34px] font-bold leading-[42px] tracking-[-1.2px] text-[var(--color-white)] sm:text-[42px] sm:leading-[52px] lg:text-[48px] lg:leading-[60px]"
          >
            Construction &amp; Infrastructure Supplies
          </h1>

          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-on-dark)] sm:text-[17px] sm:leading-[27.63px]">
            Road and infrastructure projects need dependable materials on time. Aspirel supplies
            road signage, bitumen, gabion boxes and mattresses, guardrails, water and engineering
            equipment, and construction surveying equipment to contractors and public authorities.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button
              href="#project-supply"
              variant="accent"
              className="h-[48px] !px-6 shadow-[var(--shadow-cta)]"
            >
              <img
                src={heroQuoteDocIcon}
                alt=""
                width={13.33}
                height={16.67}
                aria-hidden="true"
                className="shrink-0"
              />
              <span>Request a project quote</span>
            </Button>

            <Button
              href="#project-supply"
              variant="glass"
              className="h-[48px] !border-0 !px-6 backdrop-blur-[8px]"
            >
              <img
                src={heroUploadBoqIcon}
                alt=""
                width={13.33}
                height={16.67}
                aria-hidden="true"
                className="shrink-0"
              />
              <span>Upload your BOQ</span>
            </Button>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
