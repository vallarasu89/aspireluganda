import { ChevronRight, ShieldCheck } from 'lucide-react';
import productCivilWaterImg from '../../assets/images/government-public-sector/product-civil-water.png';
import productElectricalPowerImg from '../../assets/images/government-public-sector/product-electrical-power.png';
import productEngineeringCadImg from '../../assets/images/government-public-sector/product-engineering-cad.png';
import productFurnitureFittingsImg from '../../assets/images/government-public-sector/product-furniture-fittings.png';
import productItOfficeImg from '../../assets/images/government-public-sector/product-it-office.png';
import { FadeInView } from '../../components/common/MotionPrimitives';

const TOP_PRODUCTS = [
  {
    id: 'it-systems',
    tag: 'IT & Enterprise',
    image: productItOfficeImg,
    title: 'IT, Software & Custom Systems',
    description:
      'Enterprise desktop fleets, licensed business software stacks, biometric time & attendance scanners, and customized public database infrastructure.',
    items: [
      'Tier-1 Workstations & Laptops',
      'Biometric Enrollment Terminals',
      'Enterprise Autodesk & Database Seats',
    ],
  },
  {
    id: 'lab-analytical',
    tag: 'Quality & Testing',
    image: productEngineeringCadImg,
    title: 'Laboratory & Analytical Equipment',
    description:
      'Specialized materials testing gear, municipal water analysis meters, certified laboratory glassware, and PPE kits for national research bodies.',
    items: [
      'Digital Spectrophotometers & Meters',
      'Calibration Grade Glassware',
      'ISO/UNBS Aligned Testing Equipment',
    ],
  },
  {
    id: 'civil-supplies',
    tag: 'Civil Works',
    image: productCivilWaterImg,
    title: 'Infrastructure & Civil Supplies',
    description:
      'UNRA-compliant highway signage, AASHTO M180 W-beam galvanized guardrails, galvanized gabion boxes, and industrial pressure drainage pipes.',
    items: [
      'UNRA Standard Reflective Signs',
      'Heavy Hot-Dip Galvanized Guardrails',
      'Gabion Baskets & Geo-Textile Fabrics',
    ],
  },
];

const OFFICE_FURNITURE_CARD = {
  id: 'office-furniture',
  tag: 'Institutional Assets',
  image: productElectricalPowerImg,
  title: 'Office Furniture & Consumables',
  description:
    'Turnkey ergonomic office suites, ministerial conference facilities, high-density secure steel archival storage, and bulk recurring paper supplies.',
  items: [
    'Heavy Steel Compactor Storage Units',
    'Ergonomic High-Back Executive Chairs',
    'Bulk Security Document Consumables',
  ],
};

const SECURITY_FEATURED_CARD = {
  id: 'security-comms',
  tag: 'Security Infrastructure',
  image: productFurnitureFittingsImg,
  title: 'Security & Mission Communications',
  description:
    'Multi-zone walk-through metal detection arches, x-ray inspection systems, facility CCTV matrix setups, and ruggedized field radio networks built for continuous utility operations.',
  items: [
    '33-Zone Metal Detectors',
    'PTZ IP Surveillance',
    'VHF Repeater Hardware',
    'Access Turnstiles',
  ],
  footer: 'Certified OEM Warranty Guaranteed',
};

export function GovProductsSection() {
  return (
    <section
      id="products"
      aria-labelledby="gov-products-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-[640px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                CATALOG OVERVIEW
              </p>
            </div>
            <h2
              id="gov-products-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
            >
              Products for Public Institutions
            </h2>
          </div>
          <p className="max-w-[448px] font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#555b6e]">
            Pre-qualified equipment manufactured to international specifications with full local
            manufacturer warranty coverage.
          </p>
        </FadeInView>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TOP_PRODUCTS.map((card, idx) => (
            <FadeInView key={card.id} delay={idx * 0.05}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:shadow-md">
                <div className="relative h-[192px] w-full overflow-hidden bg-[#eaedff]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-[4px] bg-[#112587] px-2.5 py-1 font-[var(--font-body)] text-[11.5px] font-semibold tracking-[0.03em] text-white shadow-xs">
                    {card.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[#161b2a]">
                      {card.title}
                    </h3>
                    <p className="mt-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[#555b6e]">
                      {card.description}
                    </p>
                  </div>
                  <ul className="mt-5 space-y-1.5 border-t border-[#f1f5f9] pt-4">
                    {card.items.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-1.5 font-[var(--font-body)] text-[12px] font-semibold text-[#454652]"
                      >
                        <ChevronRight size={13} aria-hidden="true" className="shrink-0 text-[#112587]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </FadeInView>
          ))}

          {/* Row 2 Left: Office Furniture & Consumables */}
          <FadeInView delay={0.15}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:shadow-md">
              <div className="relative h-[192px] w-full overflow-hidden bg-[#eaedff]">
                <img
                  src={OFFICE_FURNITURE_CARD.image}
                  alt={OFFICE_FURNITURE_CARD.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-[4px] bg-[#112587] px-2.5 py-1 font-[var(--font-body)] text-[11.5px] font-semibold tracking-[0.03em] text-white shadow-xs">
                  {OFFICE_FURNITURE_CARD.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[#161b2a]">
                    {OFFICE_FURNITURE_CARD.title}
                  </h3>
                  <p className="mt-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[#555b6e]">
                    {OFFICE_FURNITURE_CARD.description}
                  </p>
                </div>
                <ul className="mt-5 space-y-1.5 border-t border-[#f1f5f9] pt-4">
                  {OFFICE_FURNITURE_CARD.items.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-1.5 font-[var(--font-body)] text-[12px] font-semibold text-[#454652]"
                    >
                      <ChevronRight size={13} aria-hidden="true" className="shrink-0 text-[#112587]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </FadeInView>

          {/* Row 2 Right (2 cols): Security & Mission Communications */}
          <FadeInView delay={0.2} className="lg:col-span-2">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:shadow-md md:flex-row">
              <div className="relative h-[220px] w-full shrink-0 overflow-hidden bg-[#eaedff] md:h-auto md:w-1/2">
                <img
                  src={SECURITY_FEATURED_CARD.image}
                  alt={SECURITY_FEATURED_CARD.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-[4px] bg-[#112587] px-2.5 py-1 font-[var(--font-body)] text-[11.5px] font-semibold tracking-[0.03em] text-white shadow-xs">
                  {SECURITY_FEATURED_CARD.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[#161b2a]">
                    {SECURITY_FEATURED_CARD.title}
                  </h3>
                  <p className="mt-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[#555b6e]">
                    {SECURITY_FEATURED_CARD.description}
                  </p>
                  <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2">
                    {SECURITY_FEATURED_CARD.items.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-1.5 font-[var(--font-body)] text-[12px] font-semibold text-[#454652]"
                      >
                        <ShieldCheck size={13} aria-hidden="true" className="shrink-0 text-[#112587]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#f1f5f9] pt-4">
                  <span className="font-[var(--font-body)] text-[12px] font-semibold text-[#112587]">
                    {SECURITY_FEATURED_CARD.footer}
                  </span>
                  <ShieldCheck size={18} aria-hidden="true" className="text-[#112587]" />
                </div>
              </div>
            </article>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
