import heroBadgeIcon from '../../assets/icons/industrial/hero-badge.svg';
import heroQuoteIcon from '../../assets/icons/industrial/hero-quote.svg';
import heroUploadIcon from '../../assets/icons/industrial/hero-upload.svg';
import heroIndustrialImg from '../../assets/images/industrial/hero-industrial.png';
import { PageBanner } from '../../components/common/PageBanner';
import { Button } from '../../components/ui/Button';

export function IndustrialHeroSection() {
  return (
    <PageBanner
      id="hero"
      headingId="industrial-hero-heading"
      backgroundImage={heroIndustrialImg}
      backgroundImageClassName="h-full w-full object-cover opacity-25 mix-blend-overlay"
      backgroundOverlayClassName="absolute inset-y-0 left-0 w-full lg:w-3/4"
      backgroundOverlayStyle={{
        background:
          'linear-gradient(90deg, #112587 0%, rgba(17, 37, 135, 0.9) 50%, rgba(17, 37, 135, 0) 100%)',
      }}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Products', to: '/#products' },
        { label: 'Industrial, Safety & Engineering Supplies' },
      ]}
      badge={{
        icon: heroBadgeIcon,
        iconWidth: 16.5,
        iconHeight: 15.75,
        label: 'CERTIFIED INSTITUTIONAL & FIELD PROCUREMENT',
        className:
          'inline-flex items-center gap-1.5 rounded-[12px] bg-[var(--color-secondary)]/80 px-4 py-1 shadow-[var(--shadow-sm)]',
        labelClassName:
          'font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-accent-light)]',
      }}
      title="Industrial, Safety & Engineering Supplies"
      titleClassName="font-[var(--font-heading)] text-[34px] font-bold leading-[42px] tracking-[-0.96px] text-[var(--color-white)] sm:text-[42px] sm:leading-[52px] lg:text-[48px] lg:leading-[60px]"
      description="Construction sites, factories, utilities, and facilities rely on Aspirel for safety equipment and PPE, engineering parts, electrical equipment, cleaning supplies, and laboratory gear sourced directly from globally vetted manufacturers."
      descriptionClassName="max-w-[672px] font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-on-dark)] sm:text-[17px] sm:leading-[28px]"
      actions={
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Button
            href="#get-a-quote"
            variant="accent"
            className="!px-6 shadow-[var(--shadow-md)]"
          >
            <img
              src={heroQuoteIcon}
              alt=""
              width={15}
              height={16.67}
              aria-hidden="true"
              className="shrink-0"
            />
            <span>Request an Industrial Quote</span>
          </Button>

          <Button href="#get-a-quote" variant="glass" className="!px-6 shadow-[var(--shadow-sm)]">
            <img
              src={heroUploadIcon}
              alt=""
              width={13.33}
              height={16.67}
              aria-hidden="true"
              className="shrink-0"
            />
            <span>Upload Your List</span>
          </Button>
        </div>
      }
    />
  );
}
