import { ArrowRight } from 'lucide-react';
import sourceConstructionImg from '../../assets/images/procurement/source-construction.png';
import sourceIndustrialImg from '../../assets/images/procurement/source-industrial.png';
import sourceOfficeImg from '../../assets/images/procurement/source-office.png';
import sourceSecurityImg from '../../assets/images/procurement/source-security.png';
import sourceTechnologyImg from '../../assets/images/procurement/source-technology.png';
import sourceAutodeskImg from '../../assets/images/procurement/source-autodesk.png';
import { FadeInView } from '../../components/common/MotionPrimitives';

const WHOLESALE_CATEGORIES = [
  {
    id: 'electrical-lighting',
    title: 'Electrical & Lighting Equipment',
    description:
      'Switchgear, armored cables, transformers, and high-bay LED lighting for commercial and industrial projects.',
    image: sourceIndustrialImg,
  },
  {
    id: 'ppe-safety',
    title: 'PPE & Industrial Safety Gear',
    description:
      'EN/ANSI-certified helmets, high-vis workwear, safety footwear, respiratory protection, and fall arrest systems.',
    image: sourceAutodeskImg,
  },
  {
    id: 'construction-hardware',
    title: 'Construction & Hardware Supplies',
    description:
      'Heavy-duty power tools, fasteners, welding consumables, and structural hardware in bulk carton quantities.',
    image: sourceConstructionImg,
  },
  {
    id: 'pumps-valves',
    title: 'Pumps, Valves & Engineering Parts',
    description:
      'Centrifugal & submersible pumps, industrial valves, bearings, and mechanical spares for utilities and plants.',
    image: sourceIndustrialImg,
  },
  {
    id: 'corporate-it',
    title: 'Corporate IT & Office Equipment',
    description:
      'Enterprise laptops, servers, networking switches, UPS systems, and commercial printers with regional warranty.',
    image: sourceTechnologyImg,
  },
  {
    id: 'security-comms',
    title: 'Security & Communications Gear',
    description:
      'IP CCTV systems, biometric access control, perimeter alarms, and two-way radio communications hardware.',
    image: sourceSecurityImg,
  },
];

export function ImportersCategoriesSection() {
  return (
    <section
      id="wholesale-categories"
      aria-labelledby="importers-categories-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <h2
            id="importers-categories-heading"
            className="font-[var(--font-heading)] text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[32px]"
          >
            High-Demand Wholesale Categories
          </h2>
          <a
            href="#get-a-quote"
            className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[14px] font-semibold text-[#112587] transition-colors hover:text-[#1e3a8a]"
          >
            <span>Request Full Line Card</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </FadeInView>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHOLESALE_CATEGORIES.map((item, idx) => (
            <FadeInView key={item.id} delay={idx * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#112587]/35 hover:shadow-md">
                <div className="h-[190px] w-full overflow-hidden bg-[#eaedff]">
                  <img
                    src={item.image || sourceOfficeImg}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-[var(--font-heading)] text-[17.5px] font-bold leading-[24px] text-[#161b2a]">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[#555b6e]">
                      {item.description}
                    </p>
                  </div>
                  <a
                    href="#get-a-quote"
                    className="mt-5 inline-flex items-center gap-1.5 font-[var(--font-body)] text-[13.5px] font-semibold text-[#112587] transition-colors hover:text-[#1e3a8a]"
                  >
                    <span>Request Wholesale Quote</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
