import breadcrumbChevronIcon from '../../assets/icons/about/breadcrumb-chevron.svg';
import heroBadgeShieldIcon from '../../assets/icons/about/hero-badge-shield.svg';
import heroDownloadIcon from '../../assets/icons/about/hero-download.svg';
import { PageBanner } from '../../components/common/PageBanner';
import { Button } from '../../components/ui/Button';

export function AboutHeroSection() {
  return (
    <PageBanner
      id="hero"
      headingId="about-hero-heading"
      sectionClassName="relative overflow-hidden bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-[var(--color-white)] shadow-[var(--shadow-cta)]"
      containerClassName="relative z-10 mx-auto flex min-h-[380px] max-w-[var(--container-width)] flex-col justify-center px-4 py-16 sm:px-8 lg:py-[96px]"
      backgroundOverlayClassName="absolute inset-0 bg-[rgba(17,37,135,0.4)] mix-blend-multiply"
      breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Aspirel' }]}
      breadcrumbClassName="mb-4"
      breadcrumbCurrentClassName="text-[var(--color-accent-light)]"
      breadcrumbSeparator={
        <img
          src={breadcrumbChevronIcon}
          alt=""
          width={4.32}
          height={7}
          className="shrink-0"
        />
      }
      badge={{
        icon: heroBadgeShieldIcon,
        iconWidth: 12,
        iconHeight: 15,
        label: 'UGANDAN LICENSED ENTERPRISE • INC. NO. 96353',
        className:
          'inline-flex items-center gap-1.5 rounded-[12px] bg-white/10 px-4 py-1 backdrop-blur-[4px]',
        labelClassName:
          'font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-on-dark)]',
      }}
      title="About Aspirel Uganda Limited"
      description="Software, industrial supplies and corporate procurement for organisations across Uganda and East Africa, delivered by a team that knows both the technology and the job site."
      descriptionClassName="font-[var(--font-body)] text-[16px] leading-[28px] text-[var(--color-on-dark)] sm:text-[17px]"
      actions={
        <>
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
        </>
      }
    />
  );
}
