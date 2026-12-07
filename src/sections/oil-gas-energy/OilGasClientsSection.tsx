import {
  Building2,
  Droplets,
  Flame,
  Fuel,
  Landmark,
  Zap,
} from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';

const CLIENTS = [
  {
    id: 'memd',
    icon: Landmark,
    name: 'MEMD',
    subtitle: 'Ministry of Energy Uganda',
  },
  {
    id: 'bujagali',
    icon: Droplets,
    name: 'Bujagali Energy',
    subtitle: 'Hydroelectric Operator',
  },
  {
    id: 'uetcl',
    icon: Zap,
    name: 'UETCL',
    subtitle: 'Uganda Transmission Co.',
  },
  {
    id: 'uedcl',
    icon: Building2,
    name: 'UEDCL',
    subtitle: 'Uganda Distribution Co.',
  },
  {
    id: 'totalenergies',
    icon: Flame,
    name: 'TotalEnergies EP',
    subtitle: 'Albertine Graben Tilenga',
  },
  {
    id: 'cnooc',
    icon: Fuel,
    name: 'CNOOC Uganda',
    subtitle: 'Kingfisher Project Area',
  },
];

export function OilGasClientsSection() {
  return (
    <section
      id="clients"
      aria-labelledby="oil-gas-clients-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[768px] text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              INSTITUTIONAL PROVEN TRACK RECORD
            </p>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="oil-gas-clients-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
          >
            Trusted by Energy Producers &amp; Infrastructure Authorities
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
            Aspirel delivers mission-critical supplies and engineering software to leading energy
            authorities and contractors across East Africa.
          </p>
        </FadeInView>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {CLIENTS.map((client, idx) => {
            const Icon = client.icon;
            return (
              <FadeInView key={client.id} delay={idx * 0.04}>
                <div className="group flex h-full flex-col items-center justify-center rounded-[14px] border border-[#e5e7eb] bg-[#f4f5fc] p-6 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-[#112587]/35 hover:bg-white hover:shadow-md">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#eaedff] text-[#112587] transition-colors duration-300 group-hover:bg-[#112587] group-hover:text-white">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <p className="mt-3 font-[var(--font-heading)] text-[15px] font-bold leading-[20px] text-[#161b2a]">
                    {client.name}
                  </p>
                  <p className="mt-1 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] text-[#555b6e]">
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
