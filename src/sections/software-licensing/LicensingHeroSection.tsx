import heroLicensingImg from '../../assets/images/software-licensing/hero-licensing.png';
import { HeroCarousel } from '../../components/common/HeroCarousel';

export function LicensingHeroSection() {
  return (
    <HeroCarousel
      id="hero"
      ariaLabel="Software Licensing & Support"
      fullHeight={false}
      overlayHeader
      align="center"
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Services', to: '/#services' },
        { label: 'Software Licensing & Support' },
      ]}
      images={heroLicensingImg}
      headline="Software Licensing & Support"
      description="Buying software is only the start. Aspirel manages your licences and renewals, supports installation and troubleshooting, trains your team on request when you buy your software through us, and builds customised database, HR and sales management systems."
      primaryCta={{
        label: 'Get a licensing quote',
        href: '#closing-cta',
        showArrow: true,
      }}
      secondaryCta={{
        label: 'Get support',
        href: '#technical-support',
      }}
      trustText="PPDA Registered · Authorized Software Partner · Kampala HQ"
    />
  );
}
