import {
  Building2,
  Cpu,
  Droplets,
  Flame,
  HeartPulse,
  Landmark,
  Zap,
} from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';

const CLIENTS = [
  {
    id: 'memd',
    icon: Flame,
    name: 'MEMD',
    subtitle: 'Ministry of Energy & Mineral Dev.',
  },
  {
    id: 'nbrb',
    icon: Building2,
    name: 'NBRB',
    subtitle: 'National Building Review Board',
  },
  {
    id: 'uci',
    icon: HeartPulse,
    name: 'UCI',
    subtitle: 'Uganda Cancer Institute',
  },
  {
    id: 'uetcl',
    icon: Zap,
    name: 'UETCL',
    subtitle: 'Uganda Electricity Transmission Co.',
  },
  {
    id: 'uedcl',
    icon: Landmark,
    name: 'UEDCL',
    subtitle: 'Uganda Electricity Distribution Co.',
  },
  {
    id: 'edic',
    icon: Cpu,
    name: 'EDiC',
    subtitle: 'Eng. Development & Innovation Centre',
  },
  {
    id: 'bujagali',
    icon: Droplets,
    name: 'Bujagali Energy Ltd',
    subtitle: 'Hydroelectric Utility Operator',
    spanTwo: true,
  },
];

export function GovClientsSection() {
  return (
    <section
      id="clients"
      aria-labelledby="gov-clients-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[768px] text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              VERIFIED DEPLOYMENTS
            </p>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="gov-clients-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
          >
            Trusted by Leading Public Authorities &amp; Utilities
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
            Aspirel supplies high-stakes national entities with engineering software, industrial
            testing equipment, and mission-critical enterprise hardware.
          </p>
        </FadeInView>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLIENTS.map((client, idx) => {
            const Icon = client.icon;
            return (
              <FadeInView
                key={client.id}
                delay={idx * 0.04}
                className={client.spanTwo ? 'sm:col-span-2' : undefined}
              >
                <div className="group flex h-full min-h-[144px] flex-col items-center justify-center rounded-[14px] border border-[#e5e7eb] bg-[#f4f5fc] p-6 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-[#112587]/35 hover:bg-white hover:shadow-md">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#112587]/10 text-[#112587] transition-colors duration-300 group-hover:bg-[#112587] group-hover:text-white">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <p className="mt-2.5 font-[var(--font-heading)] text-[16px] font-bold leading-[24px] text-[#161b2a]">
                    {client.name}
                  </p>
                  <p className="mt-0.5 font-[var(--font-body)] text-[13.5px] leading-[20px] text-[#555b6e]">
                    {client.subtitle}
                  </p>
                </div>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
