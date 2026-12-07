import { BadgeCheck } from 'lucide-react';
import { useState } from 'react';
import bujagaliLogo from '../../assets/images/construction/clients/client-bujagali.png';
import dottServicesLogo from '../../assets/images/construction/clients/client-dott-services.png';
import emiLogo from '../../assets/images/construction/clients/client-emi.png';
import gauffLogo from '../../assets/images/construction/clients/client-gauff.png';
import gulsanLogo from '../../assets/images/construction/clients/client-gulsan.png';
import nhccLogo from '../../assets/images/construction/clients/client-nhcc.png';
import polatYolLogo from '../../assets/images/construction/clients/client-polat-yol.png';
import promeLogo from '../../assets/images/construction/clients/client-prome.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import OrbitImages from '../../components/common/OrbitImages';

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
  const [selectedClientIdx, setSelectedClientIdx] = useState<number | null>(null);
  const selectedClient = selectedClientIdx !== null ? CLIENTS[selectedClientIdx] : null;

  const orbitItems = CLIENTS.map((client) => ({
    src: client.logo,
    alt: `${client.name} — ${client.subtitle}`,
  }));

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="overflow-hidden border-b border-[#e5e7eb] bg-[#f8f9fb]/90 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-10 px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[700px] flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#112587]">
              RECOGNIZED INDUSTRY TRACK RECORD
            </p>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="clients-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Trusted by contractors and engineering consultants
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#4b5563]">
            Approved client partners rely on Aspirel for high-value tenders, turnkey civil
            ventures, and mission-critical engineering operations across Uganda.
          </p>
        </FadeInView>

        {/* Interactive 3D Orbit Client Logo Showcase */}
        <div className="mx-auto w-full max-w-[1040px] py-2">
          <OrbitImages
            images={orbitItems}
            shape="ellipse"
            baseWidth={1200}
            radiusX={480}
            radiusY={155}
            rotation={-6}
            duration={32}
            itemSize={128}
            itemRadius={16}
            depth={0.55}
            shadow={0.28}
            hoverScale={1.1}
            hoverSpeed={0.2}
            showPath
            pathColor="rgba(17, 37, 135, 0.22)"
            pathWidth={2}
            pathDash={6}
            className="clients-orbit"
            onItemClick={(idx) => setSelectedClientIdx(idx)}
            centerContent={
              <div className="rounded-[16px] border border-[#112587]/15 bg-white/95 px-6 py-4 text-center shadow-[0_14px_34px_-14px_rgba(17,37,135,0.2)] backdrop-blur-sm">
                <p className="font-[var(--font-body)] text-[10.5px] font-bold uppercase tracking-[1.3px] text-[#112587]">
                  {selectedClient ? 'ACTIVE CLIENT PARTNER' : '8+ APPROVED PARTNERS'}
                </p>
                <p className="mt-1 font-[var(--font-heading)] text-[18px] font-bold text-[#161b2a] sm:text-[20px]">
                  {selectedClient ? selectedClient.name : 'Uganda & East Africa'}
                </p>
                <p className="mt-0.5 font-[var(--font-body)] text-[12px] text-[#64748b]">
                  {selectedClient
                    ? selectedClient.subtitle
                    : 'Drag or click any partner logo'}
                </p>
              </div>
            }
          />
        </div>

        {/* Compact Institutional Compliance Strip */}
        <FadeInView delay={0.12}>
          <div className="flex flex-col justify-between gap-4 rounded-[14px] border border-[#e5e7eb] bg-white px-5 py-4 shadow-[0_6px_20px_-10px_rgba(15,23,42,0.08)] sm:px-6 md:flex-row md:items-center">
            <div className="flex items-center gap-3.5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#112587]/8 text-[#112587]">
                <BadgeCheck size={20} strokeWidth={2.2} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-[var(--font-heading)] text-[14.5px] font-bold text-[#161b2a]">
                  Registered Public &amp; Private Sector Supplier
                </h3>
                <p className="font-[var(--font-body)] text-[12.5px] text-[#4b5563]">
                  UNBS compliant · PPDA registered · Formal URA e-Tax e-Receipt systems
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 border-t border-[#e5e7eb] pt-3 md:border-t-0 md:pt-0">
              <span className="rounded-full border border-[#112587]/15 bg-[#f8f9fb] px-3 py-1 font-[var(--font-heading)] text-[12px] font-bold text-[#112587]">
                TIN: 1002634611
              </span>
              <span className="rounded-full border border-[#112587]/15 bg-[#f8f9fb] px-3 py-1 font-[var(--font-heading)] text-[12px] font-bold text-[#112587]">
                Inc. No: 96353
              </span>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
