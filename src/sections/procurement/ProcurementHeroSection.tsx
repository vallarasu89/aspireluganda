import heroArrowDownIcon from '../../assets/icons/procurement/hero-arrow-down.svg';
import heroBadgeShieldIcon from '../../assets/icons/procurement/hero-badge-shield.svg';
import heroTrustCheckIcon from '../../assets/icons/procurement/hero-trust-check.svg';
import heroUploadRfqIcon from '../../assets/icons/procurement/hero-upload-rfq.svg';
import heroLogisticsImg from '../../assets/images/procurement/hero-logistics.png';
import { PageBanner } from '../../components/common/PageBanner';
import { Button } from '../../components/ui/Button';

export function ProcurementHeroSection() {
  return (
    <PageBanner
      id="hero"
      headingId="procurement-hero-heading"
      contentClassName="flex max-w-[672px] flex-col items-start gap-4"
      backgroundImage={heroLogisticsImg}
      backgroundImageClassName="h-full w-full object-cover"
      backgroundImageWrapperClassName="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58.33%]"
      backgroundOverlayStyle={{
        background:
          'linear-gradient(90deg, #112587 0%, rgba(17, 37, 135, 0.8) 50%, rgba(17, 37, 135, 0) 100%)',
      }}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Services', to: '/#services' },
        { label: 'Corporate & General Procurement' },
      ]}
      badge={{
        icon: heroBadgeShieldIcon,
        iconWidth: 10.67,
        iconHeight: 13.33,
        label: 'End-to-End Enterprise Procurement Operations',
        className: 'inline-flex items-center gap-1.5 rounded-[12px] bg-[var(--color-secondary)] px-3 py-1',
        labelClassName:
          'font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-hero-chip)]',
      }}
      title="Corporate & General Procurement"
      description="One partner for organizations that need many items from many sources. Send us your list, BOQ or tender specification."
      actions={
        <>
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
        </>
      }
      footerContent={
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
      }
    />
  );
}
