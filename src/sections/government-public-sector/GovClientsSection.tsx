import { CheckCircle2 } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import memdLogo from '../../assets/images/government-public-sector/memd.jpg';
import nbrbLogo from '../../assets/images/government-public-sector/nbrb.jpg';
import uciLogo from '../../assets/images/government-public-sector/uci.jpg';
import edicLogo from '../../assets/images/government-public-sector/edic.png';
import uedclLogo from '../../assets/images/government-public-sector/uedcl.png';
import uetclLogo from '../../assets/images/trusters/uetcl_logo.jpg';
import bujagaliLogo from '../../assets/images/trusters/bajagali.png';

interface ClientItem {
  id: string;
  logo: string;
  sector: string;
  name: string;
  subtitle: string;
}

const CLIENTS: ClientItem[] = [
  {
    id: 'memd',
    logo: memdLogo,
    sector: 'Ministry',
    name: 'MEMD',
    subtitle: 'Ministry of Energy & Mineral Dev.',
  },
  {
    id: 'nbrb',
    logo: nbrbLogo,
    sector: 'Regulator',
    name: 'NBRB',
    subtitle: 'National Building Review Board',
  },
  {
    id: 'uci',
    logo: uciLogo,
    sector: 'Healthcare',
    name: 'UCI',
    subtitle: 'Uganda Cancer Institute',
  },
  {
    id: 'uetcl',
    logo: uetclLogo,
    sector: 'Transmission',
    name: 'UETCL',
    subtitle: 'Uganda Electricity Transmission Co.',
  },
  {
    id: 'uedcl',
    logo: uedclLogo,
    sector: 'Distribution',
    name: 'UEDCL',
    subtitle: 'Uganda Electricity Distribution Co.',
  },
  {
    id: 'edic',
    logo: edicLogo,
    sector: 'Innovation',
    name: 'EDiC',
    subtitle: 'Eng. Development & Innovation Centre',
  },
  {
    id: 'bujagali',
    logo: bujagaliLogo,
    sector: 'Power Generation',
    name: 'Bujagali Energy Ltd',
    subtitle: 'Hydroelectric Utility Operator',
  },
];

const MARQUEE_ITEMS = [...CLIENTS, ...CLIENTS];

export function GovClientsSection() {
  return (
    <section
      id="clients"
      aria-labelledby="gov-clients-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[760px] text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              VERIFIED DEPLOYMENTS
            </p>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>

          <h2
            id="gov-clients-heading"
            className="mt-3 font-[var(--font-heading)] text-[30px] font-bold leading-[1.16] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
          >
            Trusted by Leading Public Authorities &amp; Utilities
          </h2>

          <p className="mt-3.5 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
            Aspirel supplies high-stakes national entities with engineering software, industrial
            testing equipment, and mission-critical enterprise hardware.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-[var(--font-body)] text-[13px] font-medium text-[#161b2a]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-[#059669]" aria-hidden="true" />
              7+ National Entities
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-[#059669]" aria-hidden="true" />
              PPDA-Compliant Supply
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-[#059669]" aria-hidden="true" />
              Direct OEM Warranties
            </span>
          </div>
        </FadeInView>
      </div>

      {/* Infinite Logo Marquee */}
      <div className="relative mt-12 w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28"
        />

        <div className="flex w-max animate-marquee-left gap-6 py-2">
          {MARQUEE_ITEMS.map((client, idx) => (
            <div
              key={`${client.id}-${idx}`}
              aria-hidden={idx >= CLIENTS.length}
              title={`${client.name} — ${client.subtitle}`}
              className="group flex h-28 w-[200px] shrink-0 items-center justify-center rounded-[16px] border border-[#e3e7f2] bg-white px-6 py-4 shadow-[0_2px_10px_rgba(17,37,135,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#112587]/35 hover:shadow-[0_10px_24px_rgba(17,37,135,0.08)] sm:h-32 sm:w-[230px]"
            >
              <img
                src={client.logo}
                alt={`${client.name} — ${client.subtitle}`}
                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.06]"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
