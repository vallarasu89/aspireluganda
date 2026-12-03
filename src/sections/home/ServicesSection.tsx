import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import brochureAecImg from '../../assets/images/autodesk/brochure-aec.png';
import heroLogisticsImg from '../../assets/images/procurement/hero-logistics.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SERVICES_LIST } from '../../constants/homeData';

const SERVICE_IMAGES = [brochureAecImg, heroLogisticsImg];

const DEDICATED_SERVICE_PAGES = [
  {
    title: 'CAD & BIM Training',
    description: 'Instructor-led AutoCAD, Revit, Civil 3D, and custom enterprise workshops.',
    href: '/training',
  },
  {
    title: 'Custom Software Development',
    description: 'Tailored internal tools, portals, and enterprise system integrations.',
    href: '/custom-software-development',
  },
  {
    title: 'Logistics & Consolidation',
    description: 'Cross-border freight, customs clearance, and bonded Kampala distribution.',
    href: '/logistics-services',
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-14 px-4 sm:px-8">
        {/* Section Header */}
        <FadeInView className="flex flex-col items-start justify-between gap-6 border-b border-[#e5e7eb] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                End-to-End Delivery
              </span>
            </div>
            <h2
              id="services-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
            >
              Value-Added Professional Services
            </h2>
            <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
              We extend beyond simple transaction fulfillment to safeguard technical deployment
              and operational uptime.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-[6px] border border-[#d1d5db] bg-white px-5 py-2.5 font-[var(--font-heading)] text-[13.5px] font-semibold text-[#161b2a] transition-colors hover:border-[#112587] hover:text-[#112587]"
          >
            <span>Request Service Consultation</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </FadeInView>

        {/* Alternating Zig-Zag Editorial Rows */}
        <div className="flex flex-col gap-12 lg:gap-16">
          {SERVICES_LIST.map((service, index) => {
            const serviceImg = SERVICE_IMAGES[index % SERVICE_IMAGES.length];
            const isReversed = index % 2 === 1;

            return (
              <FadeInView key={service.id} delay={index * 0.08}>
                <article className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Image Column */}
                  <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[#e5e7eb] bg-white">
                      <img
                        src={serviceImg}
                        alt={service.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    <span className="font-[var(--font-heading)] text-[12px] font-bold uppercase tracking-[1.2px] text-[#112587]">
                      Service 0{index + 1}
                    </span>

                    <h3 className="mt-2 font-[var(--font-heading)] text-[24px] font-bold leading-[32px] text-[#161b2a] sm:text-[26px]">
                      {service.title}
                    </h3>

                    <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
                      {service.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-[#e5e7eb] pt-5 sm:grid-cols-2">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            size={15}
                            aria-hidden="true"
                            className="mt-1 shrink-0 text-[#112587]"
                          />
                          <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#374151]">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {service.href && (
                      <Link
                        to={service.href}
                        className="mt-6 inline-flex items-center gap-2 font-[var(--font-heading)] text-[14px] font-semibold text-[#112587] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
                      >
                        <span>Explore service</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              </FadeInView>
            );
          })}
        </div>

        {/* Dedicated Service Pages Strip */}
        <FadeInView delay={0.12}>
          <div className="grid grid-cols-1 gap-5 border-t border-[#e5e7eb] pt-10 md:grid-cols-3">
            {DEDICATED_SERVICE_PAGES.map((item, idx) => (
              <Link
                key={item.href}
                to={item.href}
                className="group flex flex-col justify-between gap-4 rounded-[10px] border border-[#e5e7eb] bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#112587]/40 hover:shadow-[0_12px_24px_-10px_rgba(15,23,42,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-[var(--font-heading)] text-[11px] font-bold uppercase tracking-[1px] text-[#112587]">
                      Specialty 0{idx + 1}
                    </span>
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="text-[#9ca3af] transition-all group-hover:translate-x-0.5 group-hover:text-[#112587]"
                    />
                  </div>
                  <h4 className="mt-2.5 font-[var(--font-heading)] text-[17px] font-bold text-[#161b2a] transition-colors group-hover:text-[#112587]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[#4b5563]">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
