import { Mail, Phone } from 'lucide-react';
import cyrilAteesaImg from '../../assets/images/contact/cyril-ateesa.png';
import oscarBwireImg from '../../assets/images/contact/oscar-bwire.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CONTACT_INFO } from '../../constants/navigation';

const CONCIERGE_MANAGERS = [
  {
    id: 'cyril',
    name: 'Cyril Ateesa',
    department: 'CUSTOMER SUCCESS & ACCOUNTS',
    role: 'Customer Success Officer · Contracts, Delivery Schedules & Re-orders',
    email: 'cyril@aspireluganda.com',
    extension: 'Switchboard Ext. 104',
    photo: cyrilAteesaImg,
  },
  {
    id: 'oscar',
    name: 'Oscar Bwire',
    department: 'TECHNICAL & ENGINEERING SOLUTIONS',
    role: 'Technical Manager · Autodesk Deployment, Cloud SLAs & Diagnostics',
    email: 'oscar@aspireluganda.com',
    extension: 'Switchboard Ext. 208',
    photo: oscarBwireImg,
  },
];

export function ExistingCustomerConciergeSection() {
  return (
    <section
      id="customer-concierge"
      aria-labelledby="concierge-heading"
      className="bg-[#f8f9fd] pt-12 pb-3 sm:pt-16 sm:pb-4 lg:pt-18 lg:pb-5"
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeInView className="flex flex-col items-center text-center">
          <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.2px] text-[#2b4cc4]">
            ACCOUNT MANAGEMENT &amp; SUPPORT
          </p>

          <h2
            id="concierge-heading"
            className="mt-2 font-[var(--font-heading)] text-[22px] font-bold leading-tight text-[#0f2482] xs:text-[26px] sm:text-[32px] lg:text-[36px]"
          >
            Existing Customer Concierge
          </h2>

          <p className="mt-2 max-w-[650px] font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#555b6e] sm:mt-2.5 sm:text-[14.5px] sm:leading-[23px]">
            Already have an active procurement contract or software license? Contact your
            designated executive directly.
          </p>
        </FadeInView>

        {/* 2 Concierge Manager Cards */}
        <div className="mx-auto mt-7 grid max-w-[860px] grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2">
          {CONCIERGE_MANAGERS.map((person, index) => (
            <FadeInView
              key={person.id}
              delay={index * 0.1}
              className="flex flex-col xs:flex-row items-start gap-4 rounded-[12px] border border-[#e2e8f5] bg-white p-4.5 shadow-[0_4px_16px_rgba(17,37,135,0.04)] sm:p-6"
            >
              {/* Photo */}
              <img
                src={person.photo}
                alt={person.name}
                width={56}
                height={60}
                className="size-[58px] xs:size-[64px] shrink-0 rounded-[8px] object-cover shadow-xs"
              />

              {/* Details */}
              <div className="min-w-0 flex-1 flex flex-col">
                <p className="font-[var(--font-body)] text-[10.5px] font-bold uppercase tracking-[0.5px] text-[#112587]">
                  {person.department}
                </p>

                <h3 className="mt-0.5 font-[var(--font-heading)] text-[15.5px] font-bold leading-snug text-[#0f2482] sm:text-[16px]">
                  {person.name}
                </h3>

                <p className="mt-1 font-[var(--font-body)] text-[12px] leading-[18px] text-[#555b6e]">
                  {person.role}
                </p>

                {/* Direct Links */}
                <div className="mt-3 flex flex-col gap-1.5 font-[var(--font-body)] text-[12px]">
                  <a
                    href={`mailto:${person.email}`}
                    className="inline-flex min-w-0 items-center gap-1.5 text-[#112587] transition-colors hover:text-[#0b1a5e]"
                  >
                    <Mail className="size-3.5 shrink-0 text-[#112587]" />
                    <span className="truncate font-medium">{person.email}</span>
                  </a>

                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex min-w-0 items-center gap-1.5 text-[#112587] transition-colors hover:text-[#0b1a5e]"
                  >
                    <Phone className="size-3.5 shrink-0 text-[#112587]" />
                    <span className="truncate">{person.extension}</span>
                  </a>
                </div>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
