import heroBgImg from '../../assets/images/hero-industrial-team.jpg';
import { HeroCarousel } from '../../components/common/HeroCarousel';

export function LegalHeroSection() {
  return (
    <HeroCarousel
      id="hero"
      ariaLabel="Privacy Policy, Cookies and Terms of Use"
      fullHeight
      overlayHeader
      align="center"
      images={heroBgImg}
      badge="Statutory Compliance & Legal Governance"
      headline="Privacy Policy, Cookies & Terms of Use"
      description="How Aspirel Uganda Limited collects, processes, and safeguards corporate and personal data submitted through our digital channels, our transparent cookie governance, and the commercial terms governing our supply and quotation ecosystem across East Africa."
      primaryCta={{
        label: 'Read Legal Framework',
        href: '#overview',
        showArrow: true,
      }}
      secondaryCta={{
        label: 'Submit Data Inquiry',
        href: '#rights-desk',
      }}
      trustText="Data Protection and Privacy Act, 2019 · Version 4.2 · PPDA Registered · URA Tax Compliant"
    />
  );
}
