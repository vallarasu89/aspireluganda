import heroLicensingImg from '../../assets/images/software-licensing/hero-licensing.png';
import { PageBanner } from '../../components/common/PageBanner';
import { Button } from '../../components/ui/Button';

export function LicensingHeroSection() {
  return (
    <PageBanner
      id="hero"
      headingId="licensing-hero-heading"
      contentClassName="flex max-w-[672px] flex-col items-start gap-2"
      breadcrumbClassName="mb-2"
      backgroundImage={heroLicensingImg}
      backgroundImageClassName="h-full w-full object-cover opacity-50"
      backgroundOverlayClassName="absolute inset-y-0 left-0 w-full lg:w-[870px]"
      backgroundOverlayStyle={{
        background:
          'linear-gradient(90deg, #112587 0%, rgba(17, 37, 135, 0.95) 50%, rgba(17, 37, 135, 0) 100%)',
      }}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Services', to: '/#services' },
        { label: 'Software Licensing & Support' },
      ]}
      title={
        <>
          Software Licensing &amp;
          <br className="hidden sm:inline" /> Support
        </>
      }
      description="Buying software is only the start. Aspirel manages your licences and renewals, supports installation and troubleshooting, trains your team on request when you buy your software through us, and builds customised database, HR and sales management systems."
      descriptionClassName="max-w-[576px] font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-on-dark)]"
      actions={
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Button
            href="#closing-cta"
            variant="accent"
            className="!px-6 shadow-[var(--shadow-md)]"
          >
            Get a licensing quote
          </Button>
          <Button href="#technical-support" variant="glass" className="!px-6">
            Get support
          </Button>
        </div>
      }
    />
  );
}
