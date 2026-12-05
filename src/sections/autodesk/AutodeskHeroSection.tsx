import heroDownloadIcon from '../../assets/icons/autodesk/hero-download.svg';
import autodeskHeroBg from '../../assets/images/autodesk/autodesk-hero-bg.png';
import { HeroCarousel } from '../../components/common/HeroCarousel';

export function AutodeskHeroSection() {
  return (
    <HeroCarousel
      id="top"
      ariaLabel="Autodesk Software in Uganda"
      fullHeight={false}
      overlayHeader
      align="center"
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Products', to: '/#products' },
        { label: 'Autodesk Software' },
      ]}
      images={autodeskHeroBg}
      badge="Official Autodesk Reseller & Implementation Partner in Uganda"
      headline="Autodesk Software in Uganda"
      description="Empowering Uganda's premier engineering consultancies, architects, civil infrastructure teams, and manufacturers with genuine Autodesk licensing, localized procurement, and expert technical onboarding."
      primaryCta={{
        label: 'Get an Autodesk quote',
        href: '#autodesk-quote-form',
        showArrow: true,
      }}
      secondaryCta={{
        label: 'Download brochures',
        href: '#brochures',
        icon: heroDownloadIcon,
      }}
      trustText="PPDA Registered · Authorized Autodesk Reseller · Kampala HQ"
    />
  );
}
