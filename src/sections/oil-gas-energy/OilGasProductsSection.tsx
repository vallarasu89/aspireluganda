import { ArrowRight, CheckCircle2 } from 'lucide-react';
import product1Img from '../../assets/images/oil-gas-energy/product-1.png';
import product2Img from '../../assets/images/oil-gas-energy/product-2.png';
import product3Img from '../../assets/images/oil-gas-energy/product-3.png';
import product4Img from '../../assets/images/oil-gas-energy/product-4.png';
import product5Img from '../../assets/images/oil-gas-energy/product-5.png';
import { FadeInView } from '../../components/common/MotionPrimitives';

const TOP_PRODUCTS = [
  {
    id: 'ppe-spill',
    tag: 'PPE & Marine Containment',
    image: product1Img,
    title: 'PPE, Lifting & Spill Containment',
    description:
      'Flame-retardant anti-static coveralls, EN ISO 20345 boots, heavy-duty HDPE dragline mats, rapid-deploy marine oil spill booms, and industrial absorbent kits.',
    bullets: [
      'EN ISO 11612 & EN 1149 Certified',
      'Tier-1 Spill Response Containment',
    ],
    cta: 'RFQ for Lifting & Spill Assets',
  },
  {
    id: 'flowline-mechanical',
    tag: 'Flowline & Mechanical',
    image: product2Img,
    title: 'Engineering Parts, Pumps & Flowlines',
    description:
      'Centrifugal slurry pumps, high-pressure ANSI/API 6D ball valves, seamless carbon steel line pipe fittings, spiral-wound graphite gaskets, and stud bolts.',
    bullets: [
      'API 6D, ANSI Class 150 - 2500',
      'EN 10204 3.1 Mill Certificates',
    ],
    cta: 'RFQ for Mechanical Valves & Pipes',
  },
  {
    id: 'hazardous-electrics',
    tag: 'Hazardous Area Electrics',
    image: product3Img,
    title: 'Electrical, Power & Zone Lighting',
    description:
      'ATEX/IECEx Zone 1 & 2 rated LED floodlights, steel wire armored (SWA) marine-grade power cabling, uninterruptible industrial power units, and solar arrays.',
    bullets: [
      'IECEx & ATEX Zone 1/2 Certified',
      'UV & Hydrocarbon Resistant Outer Sheaths',
    ],
    cta: 'RFQ for ATEX Electrical Systems',
  },
];

const GEOMATICS_CARD = {
  id: 'geomatics-drones',
  tag: 'Geomatics & Inspection',
  image: product4Img,
  title: 'Topcon Surveying & Drone Systems',
  description:
    'High-precision Topcon RTK GNSS receivers, robotic total stations, Autodesk Civil 3D workflows, and thermal inspection drones for pipeline rights-of-way.',
  bullets: [
    'Millimeter-Accurate Geodetic Mapping',
    'Autodesk AEC Collection Integrated',
  ],
  cta: 'RFQ for Surveying & Drones',
};

const TELECOM_FEATURED_CARD = {
  id: 'field-telemetry',
  tag: 'Critical Telecommunications',
  image: product5Img,
  title: 'Field Communications & Telemetry',
  description:
    'Iridium and Inmarsat satellite voice terminals, Motorola MOTOTRBO intrinsically safe digital hand radios, rugged repeater masts, and SCADA wireless links built to connect isolated Albertine wellpads back to central control centers.',
  bullets: [
    'UL / ATEX Intrinsically Safe',
    'Global Iridium PTT Satellite Network',
    'Solar Off-Grid Remote Repeaters',
    'UCC Licensed Frequency Ready',
  ],
  cta: 'RFQ for Field Radio & Satellite Comms',
};

export function OilGasProductsSection() {
  return (
    <section
      id="products"
      aria-labelledby="oil-gas-products-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-[672px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                CERTIFIED SPECIFICATIONS
              </p>
            </div>
            <h2
              id="oil-gas-products-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
            >
              Specialized Sector Supply Portfolio
            </h2>
            <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
              Pre-qualified mechanical, electrical, and safety equipment sourced from Tier-1
              manufacturers with full international certifications and traceability.
            </p>
          </div>
          <a
            href="#sector-rfq"
            className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[15px] font-semibold text-[#112587] transition-colors hover:text-[#1e3a8a]"
          >
            <span>Procure multiple lines</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </FadeInView>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TOP_PRODUCTS.map((card, idx) => (
            <FadeInView key={card.id} delay={idx * 0.05}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:shadow-md">
                <div className="relative h-[208px] w-full overflow-hidden bg-[#eaedff]">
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
                    <ul className="mt-4 space-y-1.5">
                      {card.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-center gap-1.5 font-[var(--font-body)] text-[12px] font-semibold text-[#454652]"
                        >
                          <CheckCircle2 size={13} aria-hidden="true" className="shrink-0 text-[#112587]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href="#sector-rfq"
                    className="mt-5 inline-flex w-full items-center justify-center rounded-[8px] bg-[#f2f3ff] px-4 py-2.5 text-center font-[var(--font-body)] text-[13.5px] font-semibold text-[#112587] transition-colors hover:bg-[#112587] hover:text-white"
                  >
                    {card.cta}
                  </a>
                </div>
              </article>
            </FadeInView>
          ))}

          {/* Row 2 Left: Topcon Surveying & Drone Systems */}
          <FadeInView delay={0.15}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:shadow-md">
              <div className="relative h-[208px] w-full overflow-hidden bg-[#eaedff]">
                <img
                  src={GEOMATICS_CARD.image}
                  alt={GEOMATICS_CARD.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-[4px] bg-[#112587] px-2.5 py-1 font-[var(--font-body)] text-[11.5px] font-semibold tracking-[0.03em] text-white shadow-xs">
                  {GEOMATICS_CARD.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[#161b2a]">
                    {GEOMATICS_CARD.title}
                  </h3>
                  <p className="mt-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[#555b6e]">
                    {GEOMATICS_CARD.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {GEOMATICS_CARD.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-1.5 font-[var(--font-body)] text-[12px] font-semibold text-[#454652]"
                      >
                        <CheckCircle2 size={13} aria-hidden="true" className="shrink-0 text-[#112587]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#sector-rfq"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-[8px] bg-[#f2f3ff] px-4 py-2.5 text-center font-[var(--font-body)] text-[13.5px] font-semibold text-[#112587] transition-colors hover:bg-[#112587] hover:text-white"
                >
                  {GEOMATICS_CARD.cta}
                </a>
              </div>
            </article>
          </FadeInView>

          {/* Row 2 Right (2 cols): Field Communications & Telemetry */}
          <FadeInView delay={0.2} className="lg:col-span-2">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:shadow-md md:flex-row">
              <div className="relative h-[220px] w-full shrink-0 overflow-hidden bg-[#eaedff] md:h-auto md:w-1/2">
                <img
                  src={TELECOM_FEATURED_CARD.image}
                  alt={TELECOM_FEATURED_CARD.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-[4px] bg-[#112587] px-2.5 py-1 font-[var(--font-body)] text-[11.5px] font-semibold tracking-[0.03em] text-white shadow-xs">
                  {TELECOM_FEATURED_CARD.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[#161b2a]">
                    {TELECOM_FEATURED_CARD.title}
                  </h3>
                  <p className="mt-2 font-[var(--font-body)] text-[14.5px] leading-[24px] text-[#555b6e]">
                    {TELECOM_FEATURED_CARD.description}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {TELECOM_FEATURED_CARD.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-1.5 font-[var(--font-body)] text-[12px] font-semibold text-[#454652]"
                      >
                        <CheckCircle2 size={13} aria-hidden="true" className="shrink-0 text-[#112587]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#sector-rfq"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-[8px] bg-[#112587] px-5 py-3 text-center font-[var(--font-body)] text-[14px] font-semibold text-white transition-colors hover:bg-[#1e3a8a]"
                >
                  {TELECOM_FEATURED_CARD.cta}
                </a>
              </div>
            </article>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
