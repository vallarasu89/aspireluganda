import { Link } from 'react-router-dom';
import heroBadgeShieldIcon from '../../assets/icons/technology/hero-badge-shield.svg';
import heroQuoteDocIcon from '../../assets/icons/technology/hero-quote-doc.svg';
import heroArrowRightIcon from '../../assets/icons/technology/hero-arrow-right.svg';
import heroPartnerPinIcon from '../../assets/icons/technology/hero-partner-pin.svg';
import heroPartnerOfficeImg from '../../assets/images/technology/hero-partner-office.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { PageBanner } from '../../components/common/PageBanner';
import { Button } from '../../components/ui/Button';

export function TechHeroSection() {
  return (
    <PageBanner
      id="hero"
      headingId="tech-hero-heading"
      sectionClassName="relative overflow-hidden bg-[var(--color-primary)] text-[var(--color-white)]"
      containerClassName="mx-auto flex min-h-[480px] max-w-[var(--container-width)] flex-col justify-center px-4 pb-16 pt-12 sm:px-8 lg:min-h-[514px] lg:pb-[84px] lg:pt-[56px]"
      contentClassName="flex flex-col items-start lg:col-span-8"
      backgroundOverlayClassName=""
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Products', to: '/#products' },
        { label: 'Technology Solutions' },
      ]}
      badge={{
        icon: heroBadgeShieldIcon,
        iconWidth: 10.67,
        iconHeight: 13.33,
        label: 'Enterprise IT, Software Licences & Precision Field Tech in Uganda',
        className:
          'mb-4 inline-flex items-center gap-1.5 rounded-[12px] bg-[var(--color-secondary)] px-4 py-1 shadow-[var(--shadow-xs)]',
        labelClassName:
          'font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-hero-chip)]',
      }}
      title="Technology Solutions"
      titleClassName="mb-4 font-[var(--font-heading)] text-[34px] font-bold leading-[42px] tracking-[-1.2px] text-[var(--color-white)] sm:text-[42px] sm:leading-[50px] lg:text-[48px] lg:leading-[56px]"
      description="Aspirel supplies the technology Ugandan organisations use to design, run and manage their work: professional design and business software, customised management systems, computers and office devices, and Topcon surveying equipment and drones for site work."
      descriptionClassName="mb-4 max-w-[768px] font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-on-dark)] sm:text-[17px] sm:leading-[27.63px]"
      actions={
        <>
          <Button
            href="#tech-quote"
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
            <span>Request a technology quote</span>
          </Button>

          <Link
            to="/autodesk-software"
            className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[8px] bg-[var(--color-secondary)] px-6 font-[var(--font-heading)] text-[16px] font-normal leading-[24px] tracking-[0.16px] text-[var(--color-white)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-secondary)]/85"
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
        </>
      }
      rightContent={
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
      }
    />
  );
}
