import heroLogisticsImg from '../../assets/images/procurement/hero-logistics.png';
import { HeroCarousel } from '../../components/common/HeroCarousel';

export function ImportersHeroSection() {
  return (
    <HeroCarousel
      id="hero"
      ariaLabel="Importers & Regional Traders"
      fullHeight={false}
      overlayHeader
      align="center"
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Industries', to: '/#industries' },
        { label: 'Importers & Regional Traders' },
      ]}
      images={heroLogisticsImg}
      headline="Structured Sourcing & Wholesale Supply for Importers & Regional Traders"
      description="Source genuine industrial, electrical, safety, construction, and IT products from global manufacturers through one consolidated quotation and documentation desk."
      primaryCta={{
        label: 'Request Wholesale Quote',
        href: '#get-a-quote',
      }}
      secondaryCta={{
        label: 'Upload Stock List / BOQ',
        href: '#dispatch',
      }}
    />
  );
}

