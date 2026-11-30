import heroBadgeShieldIcon from '../../assets/icons/construction/hero-badge-shield.svg';
import heroQuoteDocIcon from '../../assets/icons/construction/hero-quote-doc.svg';
import heroUploadBoqIcon from '../../assets/icons/construction/hero-upload-boq.svg';
import heroHighwayImg from '../../assets/images/construction/hero-highway.png';
import { PageBanner } from '../../components/common/PageBanner';
import { Button } from '../../components/ui/Button';

export function ConstructionHeroSection() {
  return (
    <PageBanner
      id="hero"
      headingId="construction-hero-heading"
      contentClassName="flex max-w-[672px] flex-col items-start gap-4"
      backgroundImage={heroHighwayImg}
      backgroundImageClassName="h-full w-full object-cover opacity-40 mix-blend-luminosity"
      backgroundOverlayClassName="absolute inset-y-0 left-0 w-full lg:w-3/4"
      backgroundOverlayStyle={{
        background:
          'linear-gradient(90deg, #112587 0%, rgba(17, 37, 135, 0.9) 50%, rgba(17, 37, 135, 0) 100%)',
      }}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Products', to: '/#products' },
        { label: 'Construction & Infrastructure Supplies' },
      ]}
      badge={{
        icon: heroBadgeShieldIcon,
        iconWidth: 14.67,
        iconHeight: 14,
        label: 'Institutional Civil Procurement · East Africa',
        className:
          'inline-flex items-center gap-1.5 rounded-[12px] bg-white/10 px-4 py-1 backdrop-blur-[8px]',
      }}
      title="Construction & Infrastructure Supplies"
      titleClassName="font-[var(--font-heading)] text-[34px] font-bold leading-[42px] tracking-[-1.2px] text-[var(--color-white)] sm:text-[42px] sm:leading-[52px] lg:text-[48px] lg:leading-[60px]"
      description="Road and infrastructure projects need dependable materials on time. Aspirel supplies road signage, bitumen, gabion boxes and mattresses, guardrails, water and engineering equipment, and construction surveying equipment to contractors and public authorities."
      actions={
        <>
          <Button
            href="#project-supply"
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
            <span>Request a project quote</span>
          </Button>

          <Button
            href="#project-supply"
            variant="glass"
            className="h-[48px] !border-0 !px-6 backdrop-blur-[8px]"
          >
            <img
              src={heroUploadBoqIcon}
              alt=""
              width={13.33}
              height={16.67}
              aria-hidden="true"
              className="shrink-0"
            />
            <span>Upload your BOQ</span>
          </Button>
        </>
      }
    />
  );
}
