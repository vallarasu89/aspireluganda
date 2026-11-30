import { Headset, Receipt } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { ProjectServiceCard } from '../../components/common/ProjectServiceCard';

const SERVICES = [
  {
    id: 'software-licensing',
    accentColor: 'navy' as const,
    icon: Headset,
    iconBgColor: 'bg-[#edf2fc]',
    iconColor: 'text-[#112587]',
    title: 'Software licensing & support',
    description:
      'Licences, renewals and technical support, with onboarding training for our software customers on request. We manage multi-seat corporate cloud portals, preventing workflow stoppages and ensuring smooth annual transitions without surprise licensing penalties.',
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
    accentColor: 'amber' as const,
    icon: Receipt,
    iconBgColor: 'bg-[#edf2fc]',
    iconColor: 'text-[#78350f]',
    title: 'Procurement & BOQ Consolidation',
    description:
      'One unified quotation and delivery for your Bill of Quantities. Eliminate invoice fatigue and coordinate line-item logistics across software, survey electronics, heavy hardware, and site consumables with a single accountable partner.',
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
      className="bg-[#faf8ff] py-14 sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeInView className="max-w-[700px]">
          <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.2px] text-[#2b4cc4] sm:text-[12px]">
            ENGINEERED VALUE DELIVERY
          </p>
          <h2
            id="services-project-teams-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[26px] font-bold leading-tight text-[#0f2482] xs:text-[30px] sm:text-[34px] lg:text-[38px]"
          >
            Services for project teams
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[14px] leading-[24px] text-[#555b6e] sm:text-[15px]">
            Beyond physical distribution, Aspirel acts as an active engineering extension for your
            administrative and on-site technical teams.
          </p>
        </FadeInView>

        {/* 2 Service Cards Grid using Reusable ProjectServiceCard */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-2 md:gap-7 lg:gap-8">
          {SERVICES.map((service, index) => (
            <ProjectServiceCard
              key={service.id}
              accentColor={service.accentColor}
              icon={service.icon}
              iconBgColor={service.iconBgColor}
              iconColor={service.iconColor}
              title={service.title}
              description={service.description}
              checklist={service.checklist}
              ctaLabel={service.ctaLabel}
              ctaHref={service.ctaHref}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
