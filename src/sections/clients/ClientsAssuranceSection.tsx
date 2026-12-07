import { Award, CheckCircle2, FileCheck2, Headset } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';

const BENEFITS = [
  {
    id: 'oem-sourcing',
    icon: Award,
    title: '100% Genuine OEM Sourcing',
    description:
      'Direct partnerships with authorized global manufacturers, backed by authentic warranty and batch test sheets. Zero compromise on substandard or gray-market equipment.',
    badge: 'Manufacturer Serial Authentication',
  },
  {
    id: 'statutory-efris',
    icon: FileCheck2,
    title: 'Statutory Compliance & EFRIS Ready',
    description:
      'Full URA tax compliance, VAT invoicing, and institutional audit trail on every transaction. Fast issuance of fiscal e-receipts and transparent delivery notes.',
    badge: 'Instant Electronic Fiscal Receipts',
  },
  {
    id: 'account-desk',
    icon: Headset,
    title: 'Dedicated Account & Technical Desk',
    description:
      'Dedicated Customer Success Officer and certified engineers supporting installation, onboarding, and replenishment so your projects maintain uninterrupted flow.',
    badge: 'Kampala-Based SLA Support Teams',
  },
];

export function ClientsAssuranceSection() {
  return (
    <section
      id="quality-assurance"
      aria-labelledby="clients-assurance-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[760px] text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              INSTITUTIONAL STANDARDS
            </p>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="clients-assurance-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
          >
            Why Leading Organisations Partner With Us
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
            Aspirel bridges international supply channels with local ground responsiveness,
            upholding complete statutory and technical accountability.
          </p>
        </FadeInView>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BENEFITS.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <FadeInView key={benefit.id} delay={idx * 0.06}>
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#e5e7eb] bg-[#f8fafc] p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:bg-white hover:shadow-md sm:p-8">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-[12px] bg-[#112587] text-white">
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[#161b2a]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 font-[var(--font-body)] text-[15px] leading-[25px] text-[#555b6e]">
                      {benefit.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 rounded-[8px] bg-[#eaedff] px-4 py-3">
                    <CheckCircle2 size={15} aria-hidden="true" className="shrink-0 text-[#112587]" />
                    <span className="font-[var(--font-body)] text-[12px] font-semibold text-[#454652]">
                      {benefit.badge}
                    </span>
                  </div>
                </article>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
