import heroLogisticsImg from '../../assets/images/procurement/hero-logistics.png';
import { HeroCarousel } from '../../components/common/HeroCarousel';

export function ProcurementHeroSection() {
  return (
    <HeroCarousel
      id="hero"
      ariaLabel="Corporate & General Procurement"
      fullHeight={false}
      overlayHeader
      align="center"
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Services', to: '/#services' },
        { label: 'Corporate & General Procurement' },
      ]}
      images={heroLogisticsImg}
      badge="End-to-End Enterprise Procurement Operations"
      headline="Corporate & General Procurement"
      description="One partner for organizations that need many items from many sources. Send us your list, BOQ or tender specification."
      primaryCta={{
        label: 'Upload your RFQ / BOQ',
        href: '#get-a-quote',
        showArrow: true,
      }}
      secondaryCta={{
        label: 'See what we source',
        href: '#what-we-source',
      }}
      trustText="PPDA Registered · URA Tax Compliant · Kampala HQ"
    />
  );
}
