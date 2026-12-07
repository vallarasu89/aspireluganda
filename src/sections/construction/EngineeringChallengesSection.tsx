import {
  AlertTriangle,
  CheckCircle2,
  Crosshair,
  Laptop,
  ShieldCheck,
  Timer,
  Truck,
  Wrench,
} from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';

const CHALLENGES = [
  {
    step: '01',
    id: 'software',
    icon: Laptop,
    title: 'Up-to-date design software',
    risk: 'Audit halts, expired seats & lost CAD assets',
    description:
      'Genuine Autodesk (Revit, Civil 3D) and design software licences with local support and renewals.',
    outcomes: [
      'Official multi-seat & named-user licensing',
      'Local Kampala onboarding & renewal alerts',
    ],
    tagIcon: ShieldCheck,
    tagText: 'Authorized Partner Deployment',
  },
  {
    step: '02',
    id: 'survey',
    icon: Crosshair,
    title: 'Reliable survey equipment',
    risk: 'Millimeter drift & slow overseas repair delays',
    description:
      'Topcon total stations, GPS rovers and mapping drones supported locally with fast calibration.',
    outcomes: [
      'Pre-dispatch calibration in Uganda',
      'Zero drift on alignments, bridges & earthworks',
    ],
    tagIcon: Wrench,
    tagText: 'Factory Calibration in Uganda',
  },
  {
    step: '03',
    id: 'materials',
    icon: Truck,
    title: 'Materials on schedule',
    risk: 'Fragmented suppliers & missed site milestones',
    description:
      'PPE, gabions, signage, bitumen and guardrails sourced directly to your project timeline.',
    outcomes: [
      'Consolidated vendor list into one BOQ',
      'UNRA-compliant batch & safety documentation',
    ],
    tagIcon: Timer,
    tagText: 'Guaranteed Milestones Deliveries',
  },
];

export function EngineeringChallengesSection() {
  return (
    <section
      id="challenges"
      aria-labelledby="challenges-heading"
      className="border-b border-[#e5e7eb] bg-white/90 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        {/* Centered Header */}
        <FadeInView className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              INSTITUTIONAL ENGINEERING CONTINUITY
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="challenges-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Challenges we help you solve
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Eliminating fragmented supply chains, unverified software licenses, and site bottlenecks
            across commercial and civil works.
          </p>
        </FadeInView>

        {/* Unified 3-Pillar Risk -> Solution Matrix */}
        <FadeInView delay={0.08}>
          <div className="grid grid-cols-1 divide-y divide-[#e5e7eb] overflow-hidden rounded-[20px] border border-[#e5e7eb] bg-white shadow-[0_20px_50px_-22px_rgba(15,23,42,0.12)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {CHALLENGES.map((item) => {
              const Icon = item.icon;
              const TagIcon = item.tagIcon;

              return (
                <article
                  key={item.id}
                  className="group relative flex flex-col justify-between gap-6 p-7 transition-colors duration-300 hover:bg-[#f8f9fb]/70 sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />

                  <div className="flex flex-col gap-5">
                    {/* Top Row: Icon + Number */}
                    <div className="flex items-center justify-between">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 text-[#112587] transition-colors duration-300 group-hover:bg-[#112587] group-hover:text-white">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <span className="font-[var(--font-heading)] text-[26px] font-bold leading-none text-[#e2e8f0] transition-colors duration-300 group-hover:text-[#112587]/25">
                        {item.step}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-[var(--font-heading)] text-[20px] font-bold leading-[27px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                      {item.title}
                    </h3>

                    {/* Risk Callout */}
                    <div className="flex items-start gap-2 rounded-[10px] border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5 text-[12.5px] leading-[18px] text-amber-950">
                      <AlertTriangle
                        size={14}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-amber-600"
                      />
                      <span>
                        <strong className="font-semibold">Risk:</strong> {item.risk}
                      </span>
                    </div>

                    {/* Aspirel Solution Box */}
                    <div className="flex flex-col gap-3 rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fb] p-4 transition-colors duration-300 group-hover:border-[#112587]/20 group-hover:bg-white">
                      <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#4b5563]">
                        {item.description}
                      </p>
                      <ul className="flex flex-col gap-2 border-t border-[#e5e7eb] pt-3">
                        {item.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="flex items-start gap-2 text-[13px] leading-[19px] text-[#334155]"
                          >
                            <CheckCircle2
                              size={14}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-[#112587]"
                            />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Bottom Verification */}
                  <div className="flex items-center gap-2 border-t border-[#e5e7eb] pt-4 text-[12.5px] font-semibold text-[#112587]">
                    <TagIcon size={14} aria-hidden="true" className="shrink-0" />
                    <span>{item.tagText}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
