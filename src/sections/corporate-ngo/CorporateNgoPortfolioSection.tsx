import { Armchair, Building2, Laptop, ShieldCheck, Zap } from 'lucide-react';
import portfolioEventsImg from '../../assets/images/corporate-ngo/portfolio-events.png';
import portfolioFurnitureImg from '../../assets/images/corporate-ngo/portfolio-furniture.png';
import portfolioItSoftwareImg from '../../assets/images/corporate-ngo/portfolio-it-software.png';
import portfolioPowerImg from '../../assets/images/corporate-ngo/portfolio-power.png';
import portfolioSecurityImg from '../../assets/images/corporate-ngo/portfolio-security.png';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';

const PORTFOLIO_ITEMS = [
  {
    id: 'corporate-it',
    icon: Laptop,
    eyebrow: 'TIER-1 HARDWARE',
    title: 'Corporate IT & Business Software',
    description:
      'Business laptops, desktop fleets, multifunction heavy-duty printers, Microsoft 365, Oracle database licenses, and bespoke enterprise management databases.',
    image: portfolioItSoftwareImg,
    imageAlt: 'Enterprise laptops, workstations and Microsoft 365 software deployment',
    tags: ['HP & Dell Fleets', 'Microsoft 365', 'Oracle DBMS'],
  },
  {
    id: 'ergonomic-furniture',
    icon: Armchair,
    eyebrow: 'INTERIOR FIT-OUT',
    title: 'Ergonomic Furniture & Workstations',
    description:
      'Turnkey office interior fit-outs, executive task chairs, modular conference tables, and acoustic dividers engineered for team productivity and longevity.',
    image: portfolioFurnitureImg,
    imageAlt: 'Modern corporate ergonomic office furniture and conference room',
    tags: ['Modular Desking', 'BIFMA Certified', 'Executive Suites'],
  },
  {
    id: 'power-continuity',
    icon: Zap,
    eyebrow: 'MISSION CRITICAL POWER',
    title: 'Power Continuity & Facility Electrical',
    description:
      'Zero-transfer online UPS, pure sine backup inverter systems, robust surge protection devices, and efficient commercial LED office illumination.',
    image: portfolioPowerImg,
    imageAlt: 'Online double-conversion UPS and facility power systems',
    tags: ['Online Double-Conversion', 'Surge Suppressors', 'Inverter Banks'],
  },
  {
    id: 'security-access',
    icon: ShieldCheck,
    eyebrow: 'ACCESS PROTECTION',
    title: 'Security, Access & Surveillance',
    description:
      'Biometric time-and-attendance terminals, smart RFID door access locks, HD CCTV camera networks, and walkthrough visitor screening arches.',
    image: portfolioSecurityImg,
    imageAlt: 'Commercial CCTV surveillance and biometric access security',
    tags: ['Hikvision & Dahua', 'Biometric Timeclock', 'Walkthrough Arches'],
  },
  {
    id: 'event-assets',
    icon: Building2,
    eyebrow: 'INSTITUTIONAL ASSETS',
    title: 'Corporate Event Hire & Facility Assets',
    description:
      'High-peak marquees, banquet tables, conference seating for annual general meetings, and heavy-duty gym equipment for staff wellness facilities.',
    image: portfolioEventsImg,
    imageAlt: 'Corporate summit marquees, conference seating and institutional event assets',
    tags: ['Summit Marquees', 'Conference Audio', 'Wellness Gym Setup'],
  },
];

export function CorporateNgoPortfolioSection() {
  return (
    <section
      id="products"
      aria-labelledby="corporate-ngo-portfolio-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb]/90 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-[640px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                CONSOLIDATED SOURCING
              </span>
            </div>
            <h2
              id="corporate-ngo-portfolio-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
            >
              Corporate Supply Portfolio
            </h2>
          </div>

          <p className="max-w-[448px] font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#4b5563]">
            Standardized enterprise-grade equipment and specialized products tested for long-term
            operational resilience.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <MotionCard
                key={item.id}
                delay={index * 0.06}
                hoverY={-5}
                className="group relative flex flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <div className="relative h-[196px] w-full overflow-hidden bg-[#0f172a]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div>
                    <div className="flex items-center gap-1.5 font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[0.8px] text-[#112587]">
                      <Icon size={15} aria-hidden="true" className="shrink-0" />
                      <span>{item.eyebrow}</span>
                    </div>
                    <h3 className="mt-2 font-[var(--font-heading)] text-[18.5px] font-bold leading-[26px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[#4b5563]">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#eaedff] px-2.5 py-1 font-[var(--font-body)] text-[11px] font-medium text-[#112587]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </MotionCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
