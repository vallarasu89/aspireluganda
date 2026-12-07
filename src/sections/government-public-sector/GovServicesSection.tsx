import { FileSpreadsheet, ShieldCheck } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';

const SERVICES = [
  {
    id: 'tender-desk',
    icon: FileSpreadsheet,
    title: 'Tender & RFQ Desk',
    subtitle: 'Strict Deadline Adherence',
    description:
      'Our permanent institutional bid management desk prepares compliant, audit-ready submissions for formal Expression of Interest (EOI), Request for Quotation (RFQ), and national open competitive tenders. We maintain active compliance files including Tax Clearance Certificates, NSSF certificates, and audited balance sheets.',
    metricLabel: 'Typical turnaround for formal RFQs',
    metricValue: '24 – 48 Hours',
  },
  {
    id: 'software-compliance',
    icon: ShieldCheck,
    title: 'Software Licensing & Institutional Compliance',
    subtitle: 'Audit Protection & Capacity Building',
    description:
      'We manage genuine Autodesk, Microsoft, and specialty engineering software licensing portfolios for governmental directorates. Avoid institutional software audit liabilities while accessing certified on-site onboarding trainers for civil engineers, quantity surveyors, and CAD operators.',
    metricLabel: 'Official Partner Status',
    metricValue: 'Authorized Autodesk Reseller',
  },
];

export function GovServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="gov-services-heading"
      className="border-b border-[#e5e7eb] bg-[#f4f5fc] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="max-w-[672px]">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              PUBLIC BUYER CAPABILITIES
            </p>
          </div>
          <h2
            id="gov-services-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
          >
            Specialized Institutional Services
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
            Dedicated internal teams structured around the administrative and legal timelines of
            Ugandan government procurement.
          </p>
        </FadeInView>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <FadeInView key={service.id} delay={idx * 0.08}>
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#e5e7eb] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:shadow-md sm:p-8">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div>
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[#eaedff] text-[#112587] transition-colors duration-300 group-hover:bg-[#112587] group-hover:text-white">
                        <Icon size={22} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-[var(--font-heading)] text-[20px] font-bold leading-[28px] text-[#161b2a] sm:text-[22px]">
                          {service.title}
                        </h3>
                        <p className="mt-0.5 font-[var(--font-body)] text-[12px] font-semibold tracking-[0.02em] text-[#4c59a1]">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 font-[var(--font-body)] text-[15px] leading-[26px] text-[#555b6e]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-[#f4f5fc] px-4 py-3.5">
                    <span className="font-[var(--font-body)] text-[12px] font-semibold text-[#161b2a]">
                      {service.metricLabel}
                    </span>
                    <span className="font-[var(--font-heading)] text-[15px] font-bold text-[#112587]">
                      {service.metricValue}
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
