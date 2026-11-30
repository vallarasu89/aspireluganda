import breadcrumbChevron from '../../assets/icons/autodesk/breadcrumb-chevron.svg';
import heroDownloadIcon from '../../assets/icons/autodesk/hero-download.svg';
import heroVerifiedIcon from '../../assets/icons/autodesk/hero-verified.svg';
import autodeskHeroBg from '../../assets/images/autodesk/autodesk-hero-bg.png';
import { PageBanner } from '../../components/common/PageBanner';
import { Button } from '../../components/ui/Button';

export function AutodeskHeroSection() {
  return (
    <PageBanner
      id="top"
      ariaLabel="Autodesk Software in Uganda"
      sectionClassName="relative flex min-h-[440px] w-full items-center overflow-hidden bg-[var(--color-primary)] py-16 lg:min-h-[480px] lg:py-20"
      containerClassName="relative z-10 mx-auto flex w-full max-w-[var(--container-width)] flex-col items-start px-4 sm:px-8"
      contentClassName="flex max-w-[768px] flex-col items-start gap-2"
      animateContent={false}
      backgroundImage={autodeskHeroBg}
      backgroundOverlayStyle={{
        background:
          'linear-gradient(90deg, #112587 0%, rgba(46, 63, 158, 0.9) 50%, rgba(46, 63, 158, 0) 100%)',
      }}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Products', to: '/#products' },
        { label: 'Autodesk Software' },
      ]}
      breadcrumbClassName="pb-4"
      breadcrumbListClassName="flex flex-wrap items-center gap-1.5 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px]"
      breadcrumbCurrentClassName="text-[var(--color-accent)]"
      breadcrumbSeparator={<img src={breadcrumbChevron} alt="" width={4.32} height={7} />}
      badge={{
        icon: heroVerifiedIcon,
        iconWidth: 14.67,
        iconHeight: 14,
        label: 'Official Autodesk Reseller & Implementation Partner in Uganda',
        className:
          'inline-flex items-center gap-1.5 rounded-[12px] bg-white/10 px-3 py-1 backdrop-blur-[4px]',
      }}
      title="Autodesk Software in Uganda"
      titleClassName="font-[var(--font-heading)] text-[32px] font-bold leading-[40px] tracking-[-0.8px] text-[var(--color-white)] sm:text-[42px] sm:leading-[52px] lg:text-[48px] lg:leading-[60px] lg:tracking-[-1.2px]"
      description="Empowering Uganda's premier engineering consultancies, architects, civil infrastructure teams, and manufacturers with genuine Autodesk licensing, localized procurement, and expert technical onboarding."
      descriptionClassName="max-w-[672px] font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-on-dark)] sm:text-[17px] sm:leading-[28px]"
      actions={
        <div className="flex flex-wrap items-center gap-4 pt-4">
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
      }
    />
  );
}
