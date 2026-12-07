import { ArrowRight, CheckCircle2, ClipboardCheck, ShieldCheck } from 'lucide-react';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';

const SERVICES = [
  {
    id: 'consolidated-procurement',
    icon: ClipboardCheck,
    title: 'Multi-Category Consolidated Procurement',
    description:
      'Send one comprehensive annual budget or quarterly requisition list; receive one structured proforma quotation with transparent unit costs, itemized shipping to regional field offices, and single-point accountability.',
    checklist: [
      'Combined VAT & EFRIS e-receipting for accounting simplicity',
      'Volume pricing tier locks over 12-month framework periods',
      'Pre-shipment verification and custom serial asset tagging',
    ],
    ctaLabel: 'Submit Multi-Category Schedule',
    ctaHref: '#requisition-desk',
  },
  {
    id: 'it-lifecycle',
    icon: ShieldCheck,
    title: 'IT Asset Lifecycle & Software License Management',
    description:
      'Proactive scheduled software renewals, centralized user seat allocations, and rapid local workstation troubleshooting across East Africa to protect operational uptime and regulatory adherence.',
    checklist: [
      'Automated 60-day renewal countdown notifications',
      'Hardware staging, imaging, and security agent enrollment',
      'On-site depot repair SLAs backed by warranty guarantees',
    ],
    ctaLabel: 'Inquire on SLA Contracts',
    ctaHref: '#requisition-desk',
  },
];

export function CorporateNgoServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="corporate-ngo-services-heading"
      className="border-b border-[#e5e7eb] bg-white/90 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              ENGINEERED EFFICIENCY
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="corporate-ngo-services-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Value-Added Enterprise Services
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Beyond individual deliveries, we engineer turnkey fulfillment ecosystems that empower
            organizational finance and operations teams.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <MotionCard
                key={service.id}
                delay={index * 0.08}
                hoverY={-5}
                className="group flex flex-col justify-between rounded-[16px] border border-[#e5e7eb] border-t-4 border-t-[#e8c265] bg-[#f8f9fd] p-7 shadow-xs transition-all duration-300 hover:border-t-[#112587] hover:bg-white hover:shadow-md sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#112587] text-[#e8c265] shadow-xs">
                      <Icon size={21} aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-[#112587]/20 bg-white px-3 py-1 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.8px] text-[#112587]">
                      Service 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-[var(--font-heading)] text-[21px] font-bold leading-[29px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 font-[var(--font-body)] text-[15px] leading-[24.5px] text-[#4b5563]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 rounded-[12px] border border-[#e5e7eb] bg-white p-4">
                    {service.checklist.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[#334155]"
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

                <div className="mt-6">
                  <Button href={service.ctaHref} variant="primary" size="md" shape="pill">
                    <span>{service.ctaLabel}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Button>
                </div>
              </MotionCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
