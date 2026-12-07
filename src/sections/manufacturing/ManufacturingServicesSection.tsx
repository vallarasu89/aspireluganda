import { ArrowRight, CheckCircle2, GraduationCap, PackageCheck } from 'lucide-react';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';

const SERVICES = [
  {
    id: 'mro-procurement',
    icon: PackageCheck,
    title: 'Maintenance, Repair & Operations (MRO) Procurement',
    description:
      'Scheduled delivery contracts and consolidated supply schedules for recurring factory consumables. Eliminate spot-buying price gouging and ensure mission-critical spare inventory is always buffer-stocked in Kampala.',
    checklist: [
      'Vendor consolidation covering 1,000+ line items',
      'Guaranteed SLA response times for emergency line-down parts',
      'Custom warehousing buffer stock arrangements in Uganda',
    ],
    ctaLabel: 'Discuss MRO Framework',
    ctaHref: '#quote-desk',
  },
  {
    id: 'software-onboarding',
    icon: GraduationCap,
    title: 'Software Deployment & Technical Onboarding',
    description:
      'Hands-on setup of CAD/CAM software, network licensing, and customized workflow training for manufacturing engineers. Ensure rapid software adoption and immediate returns on engineering toolset investments.',
    checklist: [
      'Multi-seat network license server configuration & Vault setup',
      'Inventor to CNC milling & lathe post-processor validation',
      'On-site engineering team onboarding workshops in Uganda',
    ],
    ctaLabel: 'Schedule Engineering Training',
    ctaHref: '/training',
  },
];

export function ManufacturingServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="manufacturing-services-heading"
      className="border-b border-[#e5e7eb] bg-white/90 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              OPERATIONAL SERVICES
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="manufacturing-services-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Integrated Plant Services
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Beyond individual component supply, Aspirel provides long-term framework partnerships
            designed to stabilize supply lines and elevate internal technical capacity.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const isInternalRoute = service.ctaHref.startsWith('/');

            return (
              <MotionCard
                key={service.id}
                delay={index * 0.08}
                hoverY={-5}
                className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-[16px] border border-[#e5e7eb] bg-white p-7 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)] sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <div>
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-[#112587] text-white transition-colors duration-300 group-hover:bg-[#0d1d6b]">
                    <Icon size={22} aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-[var(--font-heading)] text-[21px] font-bold leading-[29px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 font-[var(--font-body)] text-[15px] leading-[24.5px] text-[#4b5563]">
                    {service.description}
                  </p>

                  <ul className="mt-5 flex flex-col gap-2.5 border-t border-[#e5e7eb] pt-5">
                    {service.checklist.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[#161b2a]"
                      >
                        <CheckCircle2
                          size={16}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-[#112587]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  {isInternalRoute ? (
                    <Button to={service.ctaHref} variant="primary" size="md" shape="pill">
                      <span>{service.ctaLabel}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Button>
                  ) : (
                    <Button href={service.ctaHref} variant="primary" size="md" shape="pill">
                      <span>{service.ctaLabel}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Button>
                  )}
                </div>
              </MotionCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
