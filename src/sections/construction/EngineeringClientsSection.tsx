import { BadgeCheck } from 'lucide-react';
import polatYolLogo from '../../assets/images/construction/clients/client-polat-yol.png';
import gulsanLogo from '../../assets/images/construction/clients/client-gulsan.png';
import dottServicesLogo from '../../assets/images/construction/clients/client-dott-services.png';
import nhccLogo from '../../assets/images/construction/clients/client-nhcc.png';
import gauffLogo from '../../assets/images/construction/clients/client-gauff.png';
import promeLogo from '../../assets/images/construction/clients/client-prome.png';
import emiLogo from '../../assets/images/construction/clients/client-emi.png';
import bujagaliLogo from '../../assets/images/construction/clients/client-bujagali.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { ClientPartnerCard } from '../../components/common/ClientPartnerCard';

const CLIENTS = [
  {
    id: 'polat-yol',
    logo: polatYolLogo,
    name: 'POLAT YOL',
    subtitle: 'Yapı Sanayi Ve Ticaret A.Ş',
  },
  {
    id: 'gulsan',
    logo: gulsanLogo,
    name: 'GÜLSAN',
    subtitle: 'İnşaat Sanayi Turizm',
  },
  {
    id: 'dott-services',
    logo: dottServicesLogo,
    name: 'DOTT SERVICES',
    subtitle: 'Limited Uganda',
  },
  {
    id: 'nhcc',
    logo: nhccLogo,
    name: 'NHCC',
    subtitle: 'National Housing & Constr.',
  },
  {
    id: 'gauff',
    logo: gauffLogo,
    name: 'GAUFF',
    subtitle: 'Consultants Engineers',
  },
  {
    id: 'prome',
    logo: promeLogo,
    name: 'PROME',
    subtitle: 'Consultants Ltd',
  },
  {
    id: 'emi',
    logo: emiLogo,
    name: 'EMI',
    subtitle: 'Engineering Ministries Intl.',
  },
  {
    id: 'bujagali',
    logo: bujagaliLogo,
    name: 'BUJAGALI',
    subtitle: 'Energy Ltd (BEL)',
  },
];

export function EngineeringClientsSection() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="bg-[#f4f5fc] pt-6 pb-12 sm:pt-8 sm:pb-14 lg:pt-8 lg:pb-16"
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeInView className="mx-auto max-w-[740px] text-center">
          <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.2px] text-[#2b4cc4] sm:text-[12px]">
            RECOGNIZED INDUSTRY TRACK RECORD
          </p>
          <h2
            id="clients-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[26px] font-bold leading-tight text-[#0f2482] xs:text-[30px] sm:text-[34px] lg:text-[38px]"
          >
            Trusted by contractors and engineering consultants
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[14px] leading-[24px] text-[#555b6e] sm:text-[15px]">
            Approved client partners rely on Aspirel for high-value tenders, turnkey civil ventures,
            and mission-critical engineering operations across Uganda.
          </p>
        </FadeInView>

        {/* 8 Client Cards Grid (4 cols x 2 rows on desktop) */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-4 md:gap-5 lg:gap-6">
          {CLIENTS.map((client, index) => (
            <ClientPartnerCard
              key={client.id}
              logo={client.logo}
              name={client.name}
              subtitle={client.subtitle}
              delay={index * 0.05}
            />
          ))}
        </div>

        {/* Bottom Compliance & Supplier Registration Banner */}
        <FadeInView delay={0.3} className="mt-8 sm:mt-10">
          <div className="flex flex-col gap-4 rounded-[14px] border border-[#d6def7] bg-[#eaedff] p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-6">
            {/* Left: Badge Icon & Registration Details */}
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-[#112587] text-white shadow-xs">
                <BadgeCheck className="size-6" strokeWidth={2.2} />
              </div>

              <div>
                <h3 className="font-[var(--font-heading)] text-[14.5px] font-bold text-[#0f2482] sm:text-[15.5px]">
                  Registered Public & Private Sector Supplier
                </h3>
                <p className="mt-0.5 font-[var(--font-body)] text-[12px] text-[#555b6e] sm:text-[12.5px]">
                  Compliant with Uganda National Bureau of Standards (UNBS), PPDA registration, and
                  formal URA e-Tax e-Receipt systems.
                </p>
              </div>
            </div>

            {/* Right: Institutional Tax & Incorporation Numbers */}
            <div className="flex shrink-0 items-center gap-4 border-t border-[#d0d9f5] pt-3 font-[var(--font-heading)] text-[12px] font-bold text-[#0f2482] sm:border-t-0 sm:pt-0 sm:text-[13px] sm:gap-6">
              <span>TIN: 1002634611</span>
              <span>Inc. No: 96353</span>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
