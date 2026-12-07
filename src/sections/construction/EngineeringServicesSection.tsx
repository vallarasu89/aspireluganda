import { ArrowRight, CheckCircle2, Headset, Receipt } from 'lucide-react';
import portfolioAecFormaImg from '../../assets/images/engneering/portfolio-aec-forma.jpg';
import portfolioCivilMaterialsImg from '../../assets/images/engneering/portfolio-civil-materials.jpg';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';

const SERVICES = [
  {
    id: 'software-licensing',
    icon: Headset,
    eyebrow: 'DIGITAL ENABLEMENT',
    image: portfolioAecFormaImg,
    imageAlt: 'Engineering team using Autodesk BIM and CAD software',
    title: 'Software licensing & support',
    description:
      'Licences, renewals and technical support, with onboarding training for our software customers on request. We manage multi-seat corporate cloud portals, preventing workflow stoppages and ensuring smooth annual transitions.',
    checklist: [
      'Named-user transition & SSO setup',
      'Instructor-led Civil 3D and Revit onboarding',
      'Rapid Kampala-based technical troubleshooting',
    ],
    ctaLabel: 'Speak with a CAD Specialist',
    ctaHref: '/contact#quotation-form-section',
  },
  {
    id: 'procurement-boq',
    icon: Receipt,
    eyebrow: 'TURNKEY CONSOLIDATION',
    image: portfolioCivilMaterialsImg,
    imageAlt: 'Consolidated road and civil construction materials supply',
    title: 'Procurement & BOQ Consolidation',
    description:
      'One unified quotation and delivery for your Bill of Quantities. Eliminate invoice fatigue and coordinate line-item logistics across software, survey electronics, heavy hardware, and site consumables with one partner.',
    checklist: [
      'Full BOQ review within 24–48 hours',
      'Formal institution tax invoicing & TIN validation',
      'Consolidated freight logistics direct to job sites',
    ],
    ctaLabel: 'Submit your Project BOQ',
    ctaHref: '/contact#quotation-form-section',
  },
];

export function EngineeringServicesSection() {
  return (
    <section
      id="services-project-teams"
      aria-labelledby="services-project-teams-heading"
      className="border-b border-[#e5e7eb] bg-white/90 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        {/* Centered Header (Home Style) */}
        <FadeInView className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              ENGINEERED VALUE DELIVERY
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="services-project-teams-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Services for project teams
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Beyond physical distribution, Aspirel acts as an active engineering extension for your
            administrative and on-site technical teams.
          </p>
        </FadeInView>

        {/* 2-Column Top-Photo Service Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;

            return (
              <MotionCard
                key={service.id}
                delay={index * 0.08}
                hoverY={-5}
                className="group relative flex flex-col overflow-hidden rounded-[16px] border border-[#e5e7eb] bg-white shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                {/* Top Photo */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0f172a]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/80 via-[#0f172a]/20 to-transparent"
                  />
                  <div className="absolute bottom-4 left-5 flex items-center gap-2.5">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#e8c265] text-[#0f172a] shadow-sm">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-white/20 bg-[#0f172a]/75 px-3 py-1 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.2px] text-[#e8c265] backdrop-blur-sm">
                      {service.eyebrow}
                    </span>
                  </div>
                </div>

                {/* Service Details */}
                <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
                  <div>
                    <h3 className="font-[var(--font-heading)] text-[21px] font-bold leading-[28px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 font-[var(--font-body)] text-[14.5px] leading-[23.5px] text-[#4b5563]">
                      {service.description}
                    </p>

                    <ul className="mt-5 flex flex-col gap-2.5 border-t border-[#e5e7eb] pt-5">
                      {service.checklist.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 font-[var(--font-body)] text-[14px] leading-[21px] text-[#334155]"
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
                    <Button to={service.ctaHref} variant="primary" size="md" shape="pill">
                      <span>{service.ctaLabel}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Button>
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
