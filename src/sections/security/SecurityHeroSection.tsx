import { HeroCarousel } from '../../components/common/HeroCarousel';
import { CONTACT_INFO } from '../../constants/navigation';
import heroSecurityImg from '../../assets/images/security/hero-security.png';
import whatsappIcon from '../../assets/icons/security/hero-whatsapp.svg';

export function SecurityHeroSection() {
  return (
    <HeroCarousel
      id="hero"
      ariaLabel="Security & Communications Equipment"
      fullHeight={false}
      overlayHeader
      align="center"
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Products', to: '/#products' },
        { label: 'Security & Communications' },
      ]}
      images={heroSecurityImg}
      badge="Enterprise Defense & Field Telemetry"
      headline="Security & Communications Equipment"
      description="Surveillance, access control, screening hardware, two-way radios, and satellite phones for sites, offices, and field operations across Uganda."
      primaryCta={{
        label: 'Request a Quote',
        href: '#security-rfp',
        showArrow: true,
      }}
      secondaryCta={{
        label: 'WhatsApp Specialist',
        href: `${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
          'Hello Aspirel, I would like to speak with a Security & Communications specialist.',
        )}`,
        icon: whatsappIcon,
      }}
      trustText="PPDA Registered · UCC Type-Approved · Kampala HQ"
    />
  );
}
