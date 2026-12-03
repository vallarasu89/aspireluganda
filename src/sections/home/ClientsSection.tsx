import { ClientPartnerCard } from '../../components/common/ClientPartnerCard';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CLIENTS_LIST } from '../../constants/homeData';

export function ClientsSection() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-10 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-1.5">
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#112587]">
              Proven Track Record
            </p>
            <h2
              id="clients-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[1.24] tracking-[-0.02em] text-[#161b2a] sm:text-[34px] lg:text-[36px]"
            >
              Trusted by organisations across Uganda
            </h2>
          </div>

          <p className="max-w-[448px] font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
            Delivering dependable technical supplies and engineering software to leading
            national utilities, international consultancies, and ministries.
          </p>
        </FadeInView>

        <FadeInView delay={0.06}>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[6px] border border-[#e5e7eb] bg-[#e5e7eb] sm:grid-cols-3 lg:grid-cols-6">
            {CLIENTS_LIST.map((client) => (
              <ClientPartnerCard
                key={client.id}
<<<<<<< HEAD
                name={client.name}
                subtitle={client.sector}
                size="sm"
                disableAnimation
              />
=======
                className="flex h-[96px] flex-col items-center justify-center bg-white p-3 text-center transition-colors hover:bg-[#f8f9fb]"
              >
                <p className="font-[var(--font-heading)] text-[15px] font-bold leading-[22px] text-[#161b2a] sm:text-[16px]">
                  {client.name}
                </p>
                <p className="mt-0.5 font-[var(--font-body)] text-[11.5px] font-medium leading-[16px] text-[#4b5563]">
                  {client.sector}
                </p>
              </div>
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0
            ))}
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
