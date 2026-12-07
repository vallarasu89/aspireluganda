import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FlaskConical,
  HardHat,
  Settings,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import portfolioChemicalsImg from '../../assets/images/manufacturing/portfolio-chemicals-lab.jpg';
import portfolioPdmcImg from '../../assets/images/manufacturing/portfolio-pdmc.jpg';
import portfolioPpeImg from '../../assets/images/manufacturing/portfolio-ppe-safety.jpg';
import portfolioPumpsImg from '../../assets/images/manufacturing/portfolio-pumps-valves.jpg';
import portfolioSwitchgearImg from '../../assets/images/manufacturing/portfolio-switchgear.jpg';
import { FadeInView } from '../../components/common/MotionPrimitives';

interface PortfolioItem {
  id: string;
  number: string;
  badge: string;
  icon: typeof Cpu;
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  specs: string[];
  ctaLabel: string;
  to?: string;
  href?: string;
}

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'autodesk-pdmc',
    number: '01',
    badge: 'Tier-1 Autodesk Partner',
    icon: Cpu,
    image: portfolioPdmcImg,
    imageAlt: 'Autodesk Product Design and Manufacturing Collection workstation',
    title: 'Autodesk PDMC',
    description:
      'Inventor, AutoCAD Mechanical, Fusion, Inventor Nastran, Factory Design Utilities, and Vault Basic for complete product and plant design.',
    specs: [
      'Parametric 3D mechanical simulation & FEA stress testing',
      'Integrated 5-axis CNC CAM toolpath generation',
      'Full factory layout design & collision detection tools',
    ],
    ctaLabel: 'Request Software Licensing',
    to: '/autodesk-software',
  },
  {
    id: 'ppe-safety',
    number: '02',
    badge: 'Plant Safety & PPE',
    icon: HardHat,
    image: portfolioPpeImg,
    imageAlt: 'Certified industrial PPE and plant safety equipment',
    title: 'Industrial PPE & Plant Safety',
    description:
      'Certified steel-toe boots, chemical gloves, eye & face protection, gas masks, and spill containment kits.',
    specs: [
      'EN ISO 20345 steel-toe safety boots',
      'ANSI Z87.1 chemical & impact eye protection',
      '4-gas atmospheric monitors & spill containment kits',
    ],
    ctaLabel: 'View Safety Spec Catalog',
    to: '/industrial-supplies',
  },
  {
    id: 'pumps-valves',
    number: '03',
    badge: 'Fluid & Mechanical',
    icon: Settings,
    image: portfolioPumpsImg,
    imageAlt: 'Industrial centrifugal pumps, ductile valves and bearings',
    title: 'Engineering Parts, Pumps & Valves',
    description:
      'Centrifugal water & chemical pumps, ductile iron valves, industrial bearings, seals, and high-tensile fasteners.',
    specs: [
      'DIN/ANSI flange classes 150–600',
      'SKF & Timken precision industrial bearings',
      'Hastelloy mechanical seals & high-tensile fasteners',
    ],
    ctaLabel: 'Request Spare Sourcing',
    href: '#quote-desk',
  },
  {
    id: 'switchgear',
    number: '04',
    badge: 'Power & Control',
    icon: Zap,
    image: portfolioSwitchgearImg,
    imageAlt: 'Industrial electrical switchgear and critical power equipment',
    title: 'Electrical Switchgear & Critical Power',
    description:
      'Industrial distribution boards, armored power cables, backup batteries, converters, and explosion-proof lighting.',
    specs: [
      '415V / 11kV industrial distribution panels',
      'ATEX Zone 1 rated explosion-proof luminaires',
      'Deep-cycle industrial VRLA backup battery systems',
    ],
    ctaLabel: 'Inquire Switchgear Units',
    href: '#quote-desk',
  },
  {
    id: 'chemicals-lab',
    number: '05',
    badge: 'Quality Control',
    icon: FlaskConical,
    image: portfolioChemicalsImg,
    imageAlt: 'Industrial cleaning chemicals and quality control laboratory instruments',
    title: 'Cleaning Chemicals & QC Lab',
    description:
      'Industrial degreasers, sanitizing chemicals with SDS, precision microscopes, and pH measuring meters.',
    specs: [
      'Food-grade sanitizers & degreasers with full SDS',
      'Multi-point calibration pH & conductivity meters',
      'Binocular QC laboratory microscopes & optics',
    ],
    ctaLabel: 'View Chemical & Lab List',
    to: '/industrial-supplies',
  },
];

export function ManufacturingPortfolioSection() {
  return (
    <section
      id="products"
      aria-labelledby="manufacturing-products-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="flex flex-col justify-between gap-4 border-b border-[#e5e7eb] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-[640px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                ENGINEERING INVENTORY
              </span>
            </div>
            <h2
              id="manufacturing-products-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
            >
              Industrial Portfolio &amp; Technical Systems
            </h2>
          </div>

          <p className="max-w-[448px] font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#4b5563]">
            Consolidated technical supplies, licensed industrial toolsets, and plant machinery
            components engineered for demanding production loads.
          </p>
        </FadeInView>

        {/* Alternating Editorial Showcase Rows */}
        <div className="flex flex-col gap-10 lg:gap-14">
          {PORTFOLIO_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const imageOnRight = idx % 2 === 1;

            return (
              <FadeInView key={item.id} delay={0.04}>
                <article className="group grid grid-cols-1 items-center gap-8 rounded-[20px] border border-[#e5e7eb] bg-[#f8fafc] p-5 transition-all duration-300 hover:border-[#112587]/35 hover:bg-white hover:shadow-[0_20px_44px_-20px_rgba(17,37,135,0.18)] sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-8">
                  {/* Image Block */}
                  <div
                    className={`relative overflow-hidden rounded-[14px] bg-[#0f172a] lg:col-span-6 ${
                      imageOnRight ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="absolute left-4 top-4 flex items-center gap-2 rounded-[6px] bg-[#112587]/95 px-3 py-1.5 text-white backdrop-blur-sm">
                      <Icon size={14} aria-hidden="true" className="text-[#e8c265]" />
                      <span className="font-[var(--font-body)] text-[11.5px] font-semibold tracking-[0.03em]">
                        {item.badge}
                      </span>
                    </div>
                  </div>

                  {/* Content Block */}
                  <div
                    className={`flex flex-col justify-between lg:col-span-6 ${
                      imageOnRight ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#e8c265] font-[var(--font-heading)] text-[13px] font-bold text-[#251a00]">
                          {item.number}
                        </span>
                        <span className="h-px flex-1 bg-[#e2e8f0]" aria-hidden="true" />
                      </div>

                      <h3 className="mt-4 font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[#161b2a] transition-colors group-hover:text-[#112587] sm:text-[26px]">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#4b5563]">
                        {item.description}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-[#e5e7eb] pt-4">
                        {item.specs.map((spec) => (
                          <li
                            key={spec}
                            className="flex items-start gap-2.5 font-[var(--font-body)] text-[14px] font-medium leading-[21px] text-[#1e293b]"
                          >
                            <CheckCircle2
                              size={16}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-[#112587]"
                            />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-1">
                      {item.to ? (
                        <Link
                          to={item.to}
                          className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full bg-[#112587] px-6 font-[var(--font-body)] text-[14px] font-semibold text-white shadow-xs transition-colors hover:bg-[#1e3a8a]"
                        >
                          <span>{item.ctaLabel}</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full bg-[#112587] px-6 font-[var(--font-body)] text-[14px] font-semibold text-white shadow-xs transition-colors hover:bg-[#1e3a8a]"
                        >
                          <span>{item.ctaLabel}</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>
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
