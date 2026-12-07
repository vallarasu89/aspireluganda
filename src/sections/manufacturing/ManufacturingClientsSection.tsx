import { Factory, ShieldCheck } from 'lucide-react';
import logoHimaCement from '../../assets/images/manufacturing/logo-hima-cement.png';
import logoKakiraSugar from '../../assets/images/manufacturing/logo-kakira-sugar.png';
import logoTororoCement from '../../assets/images/manufacturing/logo-tororo-cement.png';
import logoUgandaBaati from '../../assets/images/manufacturing/logo-uganda-baati.png';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';

const INDUSTRIAL_CLIENTS = [
  {
    id: 'uganda-baati',
    name: 'UGANDA BAATI',
    subtitle: 'Steel & Roofing Systems',
    logo: logoUgandaBaati,
  },
  {
    id: 'tororo-cement',
    name: 'TORORO CEMENT',
    subtitle: 'Heavy Clinker & Building Materials',
    logo: logoTororoCement,
  },
  {
    id: 'kakira-sugar',
    name: 'KAKIRA SUGAR',
    subtitle: 'Agro-Processing & Power Generation',
    logo: logoKakiraSugar,
  },
  {
    id: 'hima-cement',
    name: 'HIMA CEMENT',
    subtitle: 'LafargeHolcim Group Partner',
    logo: logoHimaCement,
  },
];

export function ManufacturingClientsSection() {
  return (
    <section
      id="clients"
      aria-labelledby="manufacturing-clients-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb]/90 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              PROVEN SUPPLY RECORDS
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="manufacturing-clients-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Trusted by East Africa&apos;s Heavy Industry
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Empowering major manufacturing hubs, cement plants, steel roll formers, and industrial
            processors with uncompromised procurement execution.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIAL_CLIENTS.map((client, index) => (
            <MotionCard
              key={client.id}
              delay={index * 0.06}
              hoverY={-4}
              className="group relative flex min-h-[176px] flex-col items-center justify-center overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white p-6 text-center shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.18)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <div className="flex h-[76px] w-full items-center justify-center">
                <img
                  src={client.logo}
                  alt={client.name}
                  loading="lazy"
                  className="max-h-[68px] w-auto max-w-[180px] object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="mt-3 font-[var(--font-heading)] text-[14px] font-bold tracking-[0.02em] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                {client.name}
              </p>
              <p className="mt-0.5 font-[var(--font-body)] text-[12.5px] leading-[19px] text-[#4b5563]">
                {client.subtitle}
              </p>
            </MotionCard>
          ))}
        </div>

        {/* Regional Reference Banner */}
        <FadeInView delay={0.14}>
          <div className="flex flex-col justify-between gap-5 rounded-[14px] bg-[#112587] p-6 text-white shadow-[0_14px_34px_-14px_rgba(17,37,135,0.45)] sm:p-7 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-white/10 text-[#e8c265]">
                <Factory size={22} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-white">
                  Serving Regional Industrial Processors
                </h3>
                <p className="mt-1 font-[var(--font-body)] text-[14px] leading-[22px] text-[#e3e7fc]">
                  Active institutional fulfillment across Jinja industrial corridor, Namanve
                  Industrial Park, Tororo, and Albertine Graben processing facilities.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 font-[var(--font-body)] text-[14px] font-medium text-[#ffdf96]">
              <ShieldCheck size={17} aria-hidden="true" className="shrink-0" />
              <span>Compliant Institutional Vendor</span>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
