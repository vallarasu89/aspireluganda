import { Link } from 'react-router-dom';
import heroArrowDownIcon from '../../assets/icons/procurement/hero-arrow-down.svg';
import heroBadgeShieldIcon from '../../assets/icons/procurement/hero-badge-shield.svg';
import heroTrustCheckIcon from '../../assets/icons/procurement/hero-trust-check.svg';
import heroUploadRfqIcon from '../../assets/icons/procurement/hero-upload-rfq.svg';
import heroLogisticsImg from '../../assets/images/procurement/hero-logistics.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';

export function ProcurementHeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="procurement-hero-heading"
      className="relative flex min-h-[480px] items-center overflow-hidden bg-[var(--color-primary)] text-[var(--color-white)]"
    >
      {/* Asymmetric Right-Side Background Image & Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58.33%]"
      >
        <img
          src={heroLogisticsImg}
          alt=""
          width={1280}
          height={480}
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #112587 0%, rgba(17, 37, 135, 0.8) 50%, rgba(17, 37, 135, 0) 100%)',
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
                to="/#services"
                className="text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
              >
                Services
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#a2aefd]">
              ›
            </li>
            <li aria-current="page" className="font-medium text-[var(--color-accent-light)]">
              Corporate &amp; General Procurement
            </li>
          </ol>
        </nav>

        <FadeInView className="flex max-w-[672px] flex-col items-start gap-4">
          <div className="inline-flex items-center gap-1.5 rounded-[12px] bg-[var(--color-secondary)] px-3 py-1">
            <img
              src={heroBadgeShieldIcon}
              alt=""
              width={10.67}
              height={13.33}
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-hero-chip)]">
              End-to-End Enterprise Procurement Operations
            </span>
          </div>

          <h1
            id="procurement-hero-heading"
            className="font-[var(--font-heading)] text-[34px] font-bold leading-[42px] tracking-[-1.2px] text-[var(--color-white)] sm:text-[42px] sm:leading-[50px] lg:text-[48px] lg:leading-[56px]"
          >
            Corporate &amp; General Procurement
          </h1>

          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-on-dark)] sm:text-[17px] sm:leading-[27.63px]">
            One partner for organizations that need many items from many sources. Send us your list,
            BOQ or tender specification.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button
              href="#get-a-quote"
              variant="accent"
              className="!px-6 shadow-[var(--shadow-md)]"
            >
              <img
                src={heroUploadRfqIcon}
                alt=""
                width={13.33}
                height={16.67}
                aria-hidden="true"
                className="shrink-0"
              />
              <span>Upload your RFQ / BOQ</span>
            </Button>

            <a
              href="#what-we-source"
              className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[8px] bg-[var(--color-surface)] px-6 font-[var(--font-heading)] text-[16px] font-normal leading-[24px] tracking-[0.16px] text-[var(--color-primary)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-surface-alt)]"
            >
              <span>See what we source</span>
              <img
                src={heroArrowDownIcon}
                alt=""
                width={12}
                height={12}
                aria-hidden="true"
                className="shrink-0"
              />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-4">
            <div className="flex items-center gap-2">
              <img
                src={heroTrustCheckIcon}
                alt=""
                width={15}
                height={15}
                aria-hidden="true"
                className="shrink-0"
              />
              <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)]">
                Uganda PPDA Registered
              </span>
            </div>

            <div className="flex items-center gap-2">
              <img
                src={heroTrustCheckIcon}
                alt=""
                width={15}
                height={15}
                aria-hidden="true"
                className="shrink-0"
              />
              <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)]">
                Tax Compliant (TIN: 1002634611)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <img
                src={heroTrustCheckIcon}
                alt=""
                width={15}
                height={15}
                aria-hidden="true"
                className="shrink-0"
              />
              <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)]">
                Multi-Currency Bilateral Billing
              </span>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
