<<<<<<< HEAD
import { ClientPartnerCard } from '../../components/common/ClientPartnerCard';
=======
import { useReducedMotion } from 'framer-motion';
>>>>>>> 8d9032dd1d18f68e12edd8dc27aea7d324545f3a
import { FadeInView } from '../../components/common/MotionPrimitives';

const trusterModules = import.meta.glob<string>(
  '../../assets/images/trusters/*.{png,jpg,jpeg,webp,svg}',
  { eager: true, import: 'default' },
);

const TRUSTER_LOGOS = Object.entries(trusterModules).map(([path, src]) => {
  const filename = path.split('/').pop() ?? 'Client';
  const cleanName = filename
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]?logo[-_]?/gi, ' ')
    .replace(/[-_]+/g, ' ')
    .trim();
  return {
    id: filename,
    src,
    alt: cleanName || 'Trusted Client',
  };
});

export function ClientsSection() {
  const prefersReducedMotion = useReducedMotion();
  const marqueeClients = [...TRUSTER_LOGOS, ...TRUSTER_LOGOS];

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="overflow-hidden border-b border-[#e5e7eb] bg-[#f8f9fb] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-10 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#112587]">
                Proven Track Record
              </p>
            </div>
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
      </div>

<<<<<<< HEAD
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
=======
      {/* Smooth Infinite Client Logo Marquee */}
      <div className="relative mt-10 w-full overflow-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f8f9fb] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f8f9fb] to-transparent sm:w-28"
        />

        {prefersReducedMotion ? (
          <div className="mx-auto flex max-w-[var(--container-width)] flex-wrap items-center justify-center gap-5 px-4 sm:px-8">
            {TRUSTER_LOGOS.map((client) => (
              <div
                key={client.id}
                className="flex h-[96px] min-w-[150px] items-center justify-center rounded-[12px] border border-[#e5e7eb] bg-white px-6 py-4 shadow-xs"
>>>>>>> 8d9032dd1d18f68e12edd8dc27aea7d324545f3a
              >
                <img
                  src={client.src}
                  alt={client.alt}
                  loading="lazy"
                  className="max-h-12 w-auto max-w-[200px] object-contain sm:max-h-14"
                />
              </div>
>>>>>>> f3d74947d0b7c964c0da239644681dc645878ed0
            ))}
          </div>
        ) : (
          <div className="animate-marquee-left flex w-max items-center gap-5 px-2 will-change-transform hover:[animation-play-state:paused]">
            {marqueeClients.map((client, idx) => (
              <div
                key={`${client.id}-${idx}`}
                className="flex h-[96px] min-w-[150px] shrink-0 items-center justify-center rounded-[12px] border border-[#e5e7eb] bg-white px-6 py-4 shadow-[0_4px_14px_-6px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#112587]/40 hover:shadow-md"
              >
                <img
                  src={client.src}
                  alt={client.alt}
                  loading="lazy"
                  className="max-h-12 w-auto max-w-[200px] object-contain sm:max-h-14"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
