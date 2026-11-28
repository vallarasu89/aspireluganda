import { Link } from 'react-router-dom';
import breadcrumbChevron from '../../assets/icons/autodesk/breadcrumb-chevron.svg';
import heroDownloadIcon from '../../assets/icons/autodesk/hero-download.svg';
import heroVerifiedIcon from '../../assets/icons/autodesk/hero-verified.svg';
import autodeskHeroBg from '../../assets/images/autodesk/autodesk-hero-bg.png';
import { Button } from '../../components/ui/Button';

export function AutodeskHeroSection() {
  return (
    <section
      id="top"
      aria-label="Autodesk Software in Uganda"
      className="relative flex min-h-[440px] w-full items-center overflow-hidden bg-[var(--color-primary)] py-16 lg:min-h-[480px] lg:py-20"
    >
      {/* Background Image & Gradient */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={autodeskHeroBg}
          alt=""
          width={1280}
          height={480}
          fetchPriority="high"
          className="h-full w-full object-cover opacity-30 mix-blend-overlay"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #112587 0%, rgba(46, 63, 158, 0.9) 50%, rgba(46, 63, 158, 0) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[var(--container-width)] flex-col items-start px-4 sm:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="pb-4">
          <ol className="flex flex-wrap items-center gap-1.5 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px]">
            <li>
              <Link
                to="/"
                className="text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <img src={breadcrumbChevron} alt="" width={4.32} height={7} />
            </li>
            <li>
              <Link
                to="/#products"
                className="text-[var(--color-on-dark)] transition-colors hover:text-[var(--color-white)]"
              >
                Products
              </Link>
            </li>
            <li aria-hidden="true">
              <img src={breadcrumbChevron} alt="" width={4.32} height={7} />
            </li>
            <li aria-current="page" className="text-[var(--color-accent)]">
              Autodesk Software
            </li>
          </ol>
        </nav>

        <div className="flex max-w-[768px] flex-col items-start gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-[12px] bg-white/10 px-3 py-1 backdrop-blur-[4px]">
            <img
              src={heroVerifiedIcon}
              alt=""
              width={14.67}
              height={14}
              aria-hidden="true"
            />
            <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-accent-light)]">
              Official Autodesk Reseller &amp; Implementation Partner in Uganda
            </span>
          </div>

          <h1 className="font-[var(--font-heading)] text-[32px] font-bold leading-[40px] tracking-[-0.8px] text-[var(--color-white)] sm:text-[42px] sm:leading-[52px] lg:text-[48px] lg:leading-[60px] lg:tracking-[-1.2px]">
            Autodesk Software in Uganda
          </h1>

          <p className="max-w-[672px] font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-on-dark)] sm:text-[17px] sm:leading-[28px]">
            Empowering Uganda&apos;s premier engineering consultancies, architects, civil
            infrastructure teams, and manufacturers with genuine Autodesk licensing,
            localized procurement, and expert technical onboarding.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-6">
            <Button href="#autodesk-quote-form" variant="accent" className="!px-6">
              Get an Autodesk quote
            </Button>
            <Button href="#brochures" variant="glass" className="!px-6">
              <img
                src={heroDownloadIcon}
                alt=""
                width={13.33}
                height={13.33}
                aria-hidden="true"
              />
              <span>Download brochures</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
