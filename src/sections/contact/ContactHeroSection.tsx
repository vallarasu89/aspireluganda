import heroBg from '../../assets/images/contact/hero-bg.png';
import { HeroCarousel } from '../../components/common/HeroCarousel';

export function ContactHeroSection() {
  return (
    <HeroCarousel
      id="contact-hero"
      ariaLabel="Contact Us & Request a Quote"
      fullHeight={false}
      overlayHeader
      align="center"
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Contact & Request a Quote' },
      ]}
      images={heroBg}
      badge="Official Institutional Procurement Portal · Uganda & East Africa"
      headline="Contact Us & Request a Quote"
      description="Tell us what you need. Send a list, BOQ or tender document through the form below, or call, WhatsApp or visit our office."
      primaryCta={{
        label: 'Request a Quote',
        href: '#contact-quote',
        showArrow: true,
      }}
      secondaryCta={{
        label: 'Schedule Callback',
        href: '#request-callback',
      }}
      trustText="PPDA Registered · URA Tax Compliant · Kampala HQ"
    />
  );
}
