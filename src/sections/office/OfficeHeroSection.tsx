import heroHireIcon from '../../assets/icons/office/hero-hire.svg';
import heroQuoteIcon from '../../assets/icons/office/hero-quote.svg';
import heroOfficeEventImg from '../../assets/images/office/hero-office-event.png';
import { PageBanner } from '../../components/common/PageBanner';
import { Button } from '../../components/ui/Button';

export function OfficeHeroSection() {
  return (
    <PageBanner
      id="hero"
      headingId="office-hero-heading"
      contentClassName="flex max-w-[672px] flex-col items-start gap-2.5"
      breadcrumbClassName="mb-4"
      backgroundImage={heroOfficeEventImg}
      backgroundImageClassName="h-full w-full object-cover opacity-30 mix-blend-overlay"
      backgroundOverlayStyle={{
        background:
          'linear-gradient(90deg, #112587 0%, rgba(17, 37, 135, 0.9) 50%, rgba(17, 37, 135, 0) 100%)',
      }}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Products', to: '/#products' },
        { label: 'Office, Home & Event Supplies' },
      ]}
      title="Office, Home & Event Supplies"
      titleClassName="font-[var(--font-heading)] text-[32px] font-bold leading-[40px] tracking-[-0.9px] text-[var(--color-white)] sm:text-[36px] sm:leading-[44px]"
      description="Aspirel equips offices, homes, institutions and events: office stationery, home and office furniture, kitchenware, gym and fitness equipment, and tents, tables and chairs for events and hire."
      actions={
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Button
            href="#corporate-orders"
            variant="accent"
            className="!bg-[var(--color-accent-light)] !px-6 shadow-[var(--shadow-md)] hover:!bg-[var(--color-accent)]"
          >
            <img
              src={heroQuoteIcon}
              alt=""
              width={13.33}
              height={16.67}
              aria-hidden="true"
              className="shrink-0"
            />
            <span>Request a quote</span>
          </Button>

          <Button href="#event-hire" variant="glass" className="!px-6">
            <img
              src={heroHireIcon}
              alt=""
              width={15}
              height={16.67}
              aria-hidden="true"
              className="shrink-0"
            />
            <span>Check hire availability</span>
          </Button>
        </div>
      }
    />
  );
}
