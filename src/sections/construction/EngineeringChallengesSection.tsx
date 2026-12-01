import { Crosshair, Laptop, ShieldCheck, Timer, Truck, Wrench } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { StepCard } from '../../components/common/StepCard';

const CHALLENGES = [
  {
    id: 'software',
    icon: Laptop,
    title: 'Up-to-date design software',
    description:
      'Genuine Autodesk (Revit, Civil 3D) and design software licences with local support and renewals. Avoid project-stalling compliance audit halts and lost CAD assets.',
    tagIcon: ShieldCheck,
    tagText: 'Authorized Partner Deployment',
  },
  {
    id: 'survey',
    icon: Crosshair,
    title: 'Reliable survey equipment',
    description:
      'Topcon total stations, GPS rovers and mapping drones supported locally with fast calibration. Ensure zero millimeter drift on road alignments, bridges, and earthworks.',
    tagIcon: Wrench,
    tagText: 'Factory Calibration in Uganda',
  },
  {
    id: 'materials',
    icon: Truck,
    title: 'Materials on schedule',
    description:
      'PPE, gabions, signage, bitumen and guardrails sourced to your project timeline. Consolidate vendor lists directly into your primary mobilization milestone.',
    tagIcon: Timer,
    tagText: 'Guaranteed Milestones Deliveries',
  },
];

export function EngineeringChallengesSection() {
  return (
    <section
      id="challenges"
      aria-labelledby="challenges-heading"
      className="bg-[#f8f9fd] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        {/* Section Header: Left Eyebrow & Title, Right Subtitle */}
        <FadeInView className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.2px] text-[#2b4cc4] sm:text-[12px]">
              INSTITUTIONAL ENGINEERING CONTINUITY
            </p>
            <h2
              id="challenges-heading"
              className="mt-2 font-[var(--font-heading)] text-[26px] font-bold leading-tight text-[#0f2482] xs:text-[30px] sm:text-[34px] lg:text-[38px]"
            >
              Challenges we help you solve
            </h2>
          </div>

          <p className="max-w-[460px] font-[var(--font-body)] text-[13.5px] leading-[22px] text-[#555b6e] sm:text-[14.5px] sm:leading-[23px]">
            Eliminating fragmented supply chains, unverified software licenses, and site bottlenecks
            across commercial and civil works.
          </p>
        </FadeInView>

        {/* 3 Challenge Cards using Reusable StepCard Component */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CHALLENGES.map((item, index) => (
            <StepCard
              key={item.id}
              icon={item.icon}
              title={item.title}
              description={item.description}
              tagIcon={item.tagIcon}
              tagText={item.tagText}
              delay={index * 0.08}
              className={index === 2 ? 'md:col-span-2 lg:col-span-1' : ''}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
