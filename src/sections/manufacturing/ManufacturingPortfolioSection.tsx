import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import portfolioChemicalsImg from '../../assets/images/manufacturing/portfolio-chemicals-lab.png';
import portfolioPdmcImg from '../../assets/images/manufacturing/portfolio-pdmc.png';
import portfolioPpeImg from '../../assets/images/manufacturing/portfolio-ppe-safety.png';
import portfolioPumpsImg from '../../assets/images/manufacturing/portfolio-pumps-valves.png';
import portfolioSwitchgearImg from '../../assets/images/manufacturing/portfolio-switchgear.png';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';

const PORTFOLIO_CARDS = [
  {
    id: 'ppe-safety',
    image: portfolioPpeImg,
    imageAlt: 'Certified industrial PPE and plant safety equipment',
    title: 'Industrial PPE & Plant Safety',
    description:
      'Certified steel-toe boots, chemical gloves, eye & face protection, gas masks, and spill containment kits.',
    specs: 'EN ISO 20345 boots, ANSI Z87.1 eye protection, 4-gas atmospheric monitors.',
    ctaLabel: 'View Safety Spec Catalog',
    href: '/industrial-supplies',
  },
  {
    id: 'pumps-valves',
    image: portfolioPumpsImg,
    imageAlt: 'Industrial centrifugal pumps, ductile valves and bearings',
    title: 'Engineering Parts, Pumps & Valves',
    description:
      'Centrifugal water & chemical pumps, ductile iron valves, industrial bearings, seals, and high-tensile fasteners.',
    specs: 'DIN/ANSI flange classes 150-600, SKF & Timken bearings, Hastelloy mechanical seals.',
    ctaLabel: 'Request Spare Sourcing',
    href: '#quote-desk',
  },
  {
    id: 'switchgear',
    image: portfolioSwitchgearImg,
    imageAlt: 'Industrial electrical switchgear and critical power equipment',
    title: 'Electrical Switchgear & Critical Power',
    description:
      'Industrial distribution boards, armored power cables, backup batteries, converters, and explosion-proof lighting.',
    specs: '415V/11kV panels, ATEX Zone 1 rated luminaires, deep cycle industrial VRLA systems.',
    ctaLabel: 'Inquire Switchgear Units',
    href: '#quote-desk',
  },
  {
    id: 'chemicals-lab',
    image: portfolioChemicalsImg,
    imageAlt: 'Industrial cleaning chemicals and quality control laboratory instruments',
    title: 'Cleaning Chemicals & QC Lab',
    description:
      'Industrial degreasers, sanitizing chemicals with SDS, precision microscopes, and pH measuring meters.',
    specs: 'Food-grade sanitizers, multi-point calibration meters, binocular lab optics.',
    ctaLabel: 'View Chemical & Lab List',
    href: '/industrial-supplies',
  },
];

export function ManufacturingPortfolioSection() {
  return (
    <section
      id="products"
      aria-labelledby="manufacturing-products-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb]/90 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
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

        {/* 5-Card Mosaic Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: Autodesk PDMC (Spans 2 cols on lg) */}
          <MotionCard
            delay={0}
            hoverY={-4}
            className="group relative flex flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)] md:col-span-2 lg:grid lg:grid-cols-2"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
            />

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0f172a] lg:aspect-auto lg:min-h-[380px]">
              <img
                src={portfolioPdmcImg}
                alt="Autodesk Product Design and Manufacturing Collection workstation"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="absolute left-3.5 top-3.5 rounded-[6px] bg-[#112587] px-2.5 py-1 font-[var(--font-body)] text-[11.5px] font-semibold tracking-[0.48px] text-white shadow-xs">
                Tier-1 Autodesk Partner
              </span>
            </div>

            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
              <div>
                <h3 className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                  Autodesk PDMC
                </h3>
                <p className="mt-2 font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                  Inventor, AutoCAD Mechanical, Fusion, Inventor Nastran, Factory Design Utilities,
                  and Vault Basic for complete product and plant design.
                </p>

                <ul className="mt-4 flex flex-col gap-2.5">
                  {[
                    'Parametric 3D mechanical simulation & FEA stress testing',
                    'Integrated 5-axis CNC CAM toolpath generation',
                    'Full factory layout design & collision detection tools',
                  ].map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#161b2a]"
                    >
                      <CheckCircle2
                        size={16}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-[#112587]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/autodesk-software"
                className="inline-flex items-center gap-2 font-[var(--font-body)] text-[15px] font-semibold text-[#112587] transition-colors hover:text-[#0d1d6b]"
              >
                <span>Request Software Licensing</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </MotionCard>

          {/* Cards 2–5 */}
          {PORTFOLIO_CARDS.map((card, index) => (
            <MotionCard
              key={card.id}
              delay={(index + 1) * 0.06}
              hoverY={-5}
              className="group relative flex flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />

              <div className="relative h-[196px] w-full overflow-hidden bg-[#0f172a]">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                <div>
                  <h3 className="font-[var(--font-heading)] text-[18.5px] font-bold leading-[26px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                    {card.title}
                  </h3>
                  <p className="mt-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[#4b5563]">
                    {card.description}
                  </p>
                  <div className="mt-3.5 rounded-[8px] border border-[#e5e7eb] bg-[#f8f9fb] p-3 text-[13px] leading-[20px] text-[#4b5563]">
                    <strong className="font-semibold text-[#161b2a]">Specs:</strong> {card.specs}
                  </div>
                </div>

                {card.href.startsWith('#') ? (
                  <a
                    href={card.href}
                    className="inline-flex items-center justify-between border-t border-[#e5e7eb] pt-3.5 font-[var(--font-body)] text-[13.5px] font-semibold text-[#112587] transition-colors hover:text-[#0d1d6b]"
                  >
                    <span>{card.ctaLabel}</span>
                    <ChevronRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </a>
                ) : (
                  <Link
                    to={card.href}
                    className="inline-flex items-center justify-between border-t border-[#e5e7eb] pt-3.5 font-[var(--font-body)] text-[13.5px] font-semibold text-[#112587] transition-colors hover:text-[#0d1d6b]"
                  >
                    <span>{card.ctaLabel}</span>
                    <ChevronRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                )}
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
