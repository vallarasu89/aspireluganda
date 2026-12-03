import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import brochureAecImg from '../../assets/images/all images/brochure-aec.webp';
import heroLogisticsImg from '../../assets/images/all images/hero-logistics.webp';
import sourceTechnologyImg from '../../assets/images/all images/source-technology1.webp';
import customErpImg from '../../assets/images/all images/custom-erp-visual.webp';
import trainingImg from '../../assets/images/all images/training-onboarding.webp';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SERVICES_LIST } from '../../constants/homeData';

interface UnifiedServiceItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  href: string;
  image: string;
}

const UNIFIED_SERVICES: UnifiedServiceItem[] = [
  {
    id: SERVICES_LIST[0]?.id ?? 'licensing',
    tag: 'Licensing & Cloud',
    title: SERVICES_LIST[0]?.title ?? 'Software Licensing & Deployment',
    description:
      SERVICES_LIST[0]?.description ??
      'Authorized Autodesk licensing, compliance audits, and multi-seat institutional rollout.',
    href: SERVICES_LIST[0]?.href ?? '/software-licensing',
    image: brochureAecImg,
  },
  {
    id: SERVICES_LIST[1]?.id ?? 'logistics',
    tag: 'Supply & Freight',
    title: SERVICES_LIST[1]?.title ?? 'Logistics & Consolidation',
    description:
      SERVICES_LIST[1]?.description ??
      'Single-contract procurement, customs clearance, and direct site delivery across Uganda.',
    href: SERVICES_LIST[1]?.href ?? '/logistics-services',
  image: heroLogisticsImg,
  },
  {
    id: 'cad-bim-training',
    tag: 'Enablement',
    title: 'CAD & BIM Training',
    description: 'Instructor-led AutoCAD, Revit, Civil 3D, and custom enterprise workshops.',
    href: '/training',
    image: trainingImg,
  },
  {
    id: 'custom-software',
    tag: 'Engineering Tech',
    title: 'Custom Software Development',
    description: 'Tailored internal tools, portals, and enterprise system integrations.',
    href: '/custom-software-development',
    image: customErpImg,
  },
  {
    id: 'corporate-procurement',
    tag: 'Turnkey Supply',
    title: 'Corporate Procurement Desk',
    description: 'Consolidated multi-vendor sourcing with UGX or USD institutional billing.',
    href: '/corporate-procurement',
    image: sourceTechnologyImg,
  },
];

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const activeItem = UNIFIED_SERVICES[activeIndex] ?? UNIFIED_SERVICES[0];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        {/* Section Header */}
        <FadeInView className="flex flex-col items-start justify-between gap-6 border-b border-[#e5e7eb] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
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
            className="inline-flex shrink-0 items-center gap-2 rounded-[6px] bg-[#112587] px-5 py-2.5 font-[var(--font-heading)] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0d1d6b]"
          >
            <span>Request Service Consultation</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </FadeInView>

        {/* Interactive Service Index + Full-Height Live Visual Preview */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Interactive Service Rows */}
          <div className="flex flex-col justify-between divide-y divide-[#e5e7eb] border-b border-[#e5e7eb] lg:col-span-7">
            {UNIFIED_SERVICES.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={`group cursor-pointer py-5 transition-colors duration-200 ${
                    isActive ? 'bg-[#f8f9fb]/70 px-4' : 'px-1 hover:px-3'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 sm:gap-6">
                      <span
                        className={`font-[var(--font-heading)] text-[15px] font-bold transition-colors duration-200 ${
                          isActive ? 'text-[#112587]' : 'text-[#9ca3af] group-hover:text-[#112587]'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <div>
                        <span className="font-[var(--font-body)] text-[10.5px] font-bold uppercase tracking-[1px] text-[#112587]/75">
                          {service.tag}
                        </span>
                        <h3
                          className={`font-[var(--font-heading)] text-[19px] font-bold leading-[26px] transition-colors duration-200 sm:text-[22px] ${
                            isActive
                              ? 'text-[#112587]'
                              : 'text-[#161b2a] group-hover:text-[#112587]'
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <Link
                      to={service.href}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Explore ${service.title}`}
                      className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? 'rotate-45 border-[#112587] bg-[#112587] text-white'
                          : 'border-[#d1d5db] text-[#4b5563] group-hover:border-[#112587] group-hover:text-[#112587]'
                      }`}
                    >
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </Link>
                  </div>

                  {/* Expandable Description */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 pl-9 sm:pl-11">
                          <p className="font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                            {service.description}
                          </p>
                          <Link
                            to={service.href}
                            className="mt-3 inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[13px] font-semibold text-[#112587] hover:underline"
                          >
                            <span>Explore {service.title}</span>
                            <ArrowRight size={13} aria-hidden="true" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Live Visual Preview Frame (Matches Left List Height) */}
          <FadeInView className="flex lg:col-span-5">
            <div className="relative min-h-[360px] w-full flex-1 overflow-hidden rounded-[16px] bg-[#091235] shadow-[0_24px_54px_-18px_rgba(15,23,42,0.28)] lg:min-h-[520px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeItem.id}
                  src={activeItem.image}
                  alt={activeItem.title}
                  initial={prefersReducedMotion ? false : { opacity: 0.35, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0.35 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#091235]/90 via-[#091235]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                <span className="inline-flex rounded-full bg-[#e8c265] px-3 py-1 font-[var(--font-heading)] text-[10.5px] font-bold uppercase tracking-[0.8px] text-[#161b2a]">
                  0{activeIndex + 1} · {activeItem.tag}
                </span>
                <p className="mt-2.5 font-[var(--font-heading)] text-[20px] font-bold leading-[27px]">
                  {activeItem.title}
                </p>
                <Link
                  to={activeItem.href}
                  className="mt-3 inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[13px] font-semibold text-[#e8c265] hover:underline"
                >
                  <span>View details</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
