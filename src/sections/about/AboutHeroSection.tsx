import { Link } from 'react-router-dom';
import breadcrumbChevronIcon from '../../assets/icons/about/breadcrumb-chevron.svg';
import heroBadgeShieldIcon from '../../assets/icons/about/hero-badge-shield.svg';
import heroDownloadIcon from '../../assets/icons/about/hero-download.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';

export function AboutHeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-[var(--color-white)] shadow-[var(--shadow-cta)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[rgba(17,37,135,0.4)] mix-blend-multiply"
      />

      <div className="relative z-10 mx-auto flex min-h-[380px] max-w-[var(--container-width)] flex-col justify-center px-4 py-16 sm:px-8 lg:py-[96px]">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 font-[var(--font-body)] text-[14px] leading-[22px]">
            <li>
              <Link
                to="/"
                className="text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="flex items-center">
              <img
                src={breadcrumbChevronIcon}
                alt=""
                width={4.32}
                height={7}
                className="shrink-0"
              />
            </li>
            <li aria-current="page" className="text-[var(--color-accent-light)]">
              About Aspirel
            </li>
          </ol>
        </nav>

        <FadeInView className="flex max-w-[768px] flex-col items-start gap-4">
          <div className="inline-flex items-center gap-1.5 rounded-[12px] bg-white/10 px-4 py-1 backdrop-blur-[4px]">
            <img
              src={heroBadgeShieldIcon}
              alt=""
              width={12}
              height={15}
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-on-dark)]">
              UGANDAN LICENSED ENTERPRISE • INC. NO. 96353
            </span>
          </div>

          <h1
            id="about-hero-heading"
            className="font-[var(--font-heading)] text-[34px] font-bold leading-[42px] tracking-[-1.2px] text-[var(--color-white)] sm:text-[42px] sm:leading-[50px] lg:text-[48px] lg:leading-[56px]"
          >
            About Aspirel Uganda Limited
          </h1>

          <p className="font-[var(--font-body)] text-[16px] leading-[28px] text-[var(--color-on-dark)] sm:text-[17px]">
            Software, industrial supplies and corporate procurement for organisations across Uganda
            and East Africa, delivered by a team that knows both the technology and the job site.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Button
              href="#talk-to-us"
              variant="accent"
              className="h-[48px] !px-6 shadow-[var(--shadow-cta)]"
            >
              Talk to our team
            </Button>

            <a
              href="#company-details"
              className="inline-flex h-[48px] items-center justify-center gap-1.5 rounded-[8px] bg-white/10 px-6 font-[var(--font-heading)] text-[16px] font-normal leading-[24px] tracking-[0.16px] text-[var(--color-white)] backdrop-blur-[4px] transition-colors hover:bg-white/20"
            >
              <img
                src={heroDownloadIcon}
                alt=""
                width={13.33}
                height={13.33}
                aria-hidden="true"
                className="shrink-0"
              />
              <span>Download company profile (PDF)</span>
            </a>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
