import heroQuoteDocIcon from '../../assets/icons/technology/hero-quote-doc.svg';
import heroPartnerOfficeImg from '../../assets/images/technology/hero-partner-office.png';
import { HeroCarousel } from '../../components/common/HeroCarousel';

export function TechHeroSection() {
  return (
    <HeroCarousel
      id="hero"
      ariaLabel="Technology Solutions"
      fullHeight={false}
      overlayHeader
      align="center"
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Products', to: '/#products' },
        { label: 'Technology Solutions' },
      ]}
      images={heroPartnerOfficeImg}
      badge="Enterprise IT, Software Licences & Precision Field Tech in Uganda"
      headline="Technology Solutions"
      description="Aspirel supplies the technology Ugandan organisations use to design, run and manage their work: professional design and business software, customised management systems, computers and office devices, and Topcon surveying equipment and drones for site work."
      primaryCta={{
        label: 'Request a technology quote',
        href: '#tech-quote',
        icon: heroQuoteDocIcon,
      }}
      secondaryCta={{
        label: 'Looking for Autodesk?',
        to: '/autodesk-software',
        showArrow: true,
      }}
      trustText="Tier-1 Institutional Partner · Official Kampala Software Distribution & Support Desk"
      className="min-h-0 sm:!min-h-[460px] lg:!min-h-[500px]"
    />
  );
}
