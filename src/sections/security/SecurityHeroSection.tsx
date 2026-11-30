import { PageBanner } from '../../components/common/PageBanner';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';
import heroSecurityImg from '../../assets/images/security/hero-security.png';
import shieldIcon from '../../assets/icons/security/hero-badge-shield.svg';
import quoteIcon from '../../assets/icons/security/hero-quote.svg';
import whatsappIcon from '../../assets/icons/security/hero-whatsapp.svg';

export function SecurityHeroSection() {
  return (
    <PageBanner
      id="hero"
      headingId="security-hero-heading"
      contentClassName="flex max-w-[768px] flex-col items-start gap-4"
      backgroundImage={heroSecurityImg}
      backgroundImageClassName="h-full w-full object-cover opacity-25 mix-blend-overlay"
      backgroundOverlayClassName="absolute inset-y-0 left-0 w-full lg:w-3/4"
      backgroundOverlayStyle={{
        background:
          'linear-gradient(90deg, #112587 0%, rgba(17, 37, 135, 0.9) 50%, rgba(17, 37, 135, 0) 100%)',
      }}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Products', to: '/#products' },
        { label: 'Security & Communications' },
      ]}
      badge={{
        icon: shieldIcon,
        iconWidth: 14,
        iconHeight: 14,
        label: 'Enterprise Defense & Field Telemetry',
        className:
          'inline-flex items-center gap-1.5 rounded-[12px] bg-white/10 px-4 py-1 backdrop-blur-[4px]',
        labelClassName:
          'font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-accent-light)]',
      }}
      title="Security & Communications Equipment"
      description="Surveillance, access control, screening hardware, two-way radios, and satellite phones for sites, offices, and field operations across Uganda."
      descriptionClassName="max-w-[672px] font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-on-dark)] sm:text-[17px] sm:leading-[28px]"
      actions={
        <>
          <Button
            href="#security-rfp"
            variant="accent"
            className="!px-6 shadow-[var(--shadow-md)]"
          >
            <img src={quoteIcon} alt="" width={14} height={16} aria-hidden="true" className="shrink-0" />
            <span>Request a Quote</span>
          </Button>

          <Button
            href={`${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
              'Hello Aspirel, I would like to speak with a Security & Communications specialist.',
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            variant="glass"
            className="!px-6"
          >
            <img src={whatsappIcon} alt="" width={15} height={15} aria-hidden="true" className="shrink-0" />
            <span>WhatsApp Specialist</span>
          </Button>
        </>
      }
    />
  );
}
