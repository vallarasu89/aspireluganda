import { ArrowRight, Building2, Compass, Factory, HardHat, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';

const SECTORS = [
  {
    id: 'energy',
    icon: Zap,
    title: 'Energy, Power & Utilities',
    description:
      'Hydroelectric generation supplies, high-voltage transmission parts, substation switchgear, and utility distribution hardware.',
    cta: 'View Energy Scope',
    to: '/oil-gas-energy',
  },
  {
    id: 'civil',
    icon: HardHat,
    title: 'Civil Works & Construction',
    description:
      'High-grade road signage, bitumen modifiers, gabion wire boxes, heavy civil site safety gear, and testing probes.',
    cta: 'View Civil Scope',
    to: '/engineering-construction',
  },
  {
    id: 'consulting',
    icon: Compass,
    title: 'Engineering & Design Consulting',
    description:
      'Autodesk AEC collection licenses, BIM workflows, precision GNSS surveying instruments, and high-performance CAD workstations.',
    cta: 'Explore Tech Solutions',
    to: '/technology-solutions',
  },
  {
    id: 'manufacturing',
    icon: Factory,
    title: 'Manufacturing & Processing',
    description:
      'Industrial chemical pumps, factory automation components, mechanical MRO spare parts, and quality control metallurgical testers.',
    cta: 'View Industrial Supply',
    to: '/manufacturing-assembly',
  },
  {
    id: 'public',
    icon: Building2,
    title: 'Public Sector & Healthcare',
    description:
      'Statutory IT networking setups, heavy ergonomic furnishings, specialized healthcare laboratory cold chains, and backup power.',
    cta: 'View Institutional Scope',
    to: '/government-public-sector',
  },
];

export function ClientsSectorsSection() {
  return (
    <section
      id="sectors"
      aria-labelledby="clients-sectors-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="max-w-[760px]">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              SCOPE OF ENGAGEMENT
            </p>
          </div>
          <h2
            id="clients-sectors-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
          >
            Supplying Diverse Industry Verticals
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
            From multi-megawatt hydropower assets to large civil highways and statutory headquarters,
            Aspirel adapts procurement channels to the rigorous standards of each vertical.
          </p>
        </FadeInView>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SECTORS.map((sector, idx) => {
            const Icon = sector.icon;
            return (
              <FadeInView key={sector.id} delay={idx * 0.05}>
                <article className="group flex h-full flex-col justify-between rounded-[14px] border border-[#e5e7eb] bg-[#f8fafc] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:bg-white hover:shadow-md">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#112587] text-white">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-[var(--font-heading)] text-[17.5px] font-bold leading-[24px] text-[#161b2a]">
                      {sector.title}
                    </h3>
                    <p className="mt-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[#555b6e]">
                      {sector.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      to={sector.to}
                      className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[13.5px] font-semibold text-[#112587] transition-colors hover:text-[#1e3a8a]"
                    >
                      <span>{sector.cta}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
