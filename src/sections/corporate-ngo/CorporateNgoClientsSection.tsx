import careLogo from '../../assets/images/trusters/care.png';
import fbwLogo from '../../assets/images/trusters/fbw.jpg';
import stanbicLogo from '../../assets/images/trusters/stanbic.png';
import totalEnergiesLogo from '../../assets/images/trusters/totalenergies-com-logo.png';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';

const INSTITUTIONAL_CLIENTS: Array<{ name: string; logo?: string }> = [
  { name: 'EMI Uganda' },
  { name: 'UpEnergy' },
  { name: 'Stanbic Bank', logo: stanbicLogo },
  { name: 'FBW Group', logo: fbwLogo },
  { name: 'Southgate Ltd' },
  { name: 'TotalEnergies', logo: totalEnergiesLogo },
  { name: 'NGO Missions', logo: careLogo },
];

export function CorporateNgoClientsSection() {
  return (
    <section
      id="clients"
      aria-labelledby="corporate-ngo-clients-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb]/90 py-16 lg:py-20"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8">
        <FadeInView className="flex items-center justify-center gap-2.5 text-center">
          <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          <h2
            id="corporate-ngo-clients-heading"
            className="font-[var(--font-body)] text-[12px] font-bold uppercase tracking-[1.4px] text-[#112587]"
          >
            TRUSTED BY INSTITUTIONAL LEADERS ACROSS UGANDA
          </h2>
          <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
        </FadeInView>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {INSTITUTIONAL_CLIENTS.map((client, index) => (
            <MotionCard
              key={client.name}
              delay={index * 0.04}
              hoverY={-3}
              className="group relative flex h-[84px] items-center justify-center overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white px-4 text-center shadow-[0_6px_18px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              {client.logo ? (
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-h-10 w-auto object-contain"
                />
              ) : (
                <span className="font-[var(--font-heading)] text-[15px] font-bold tracking-[-0.02em] text-[#112587]">
                  {client.name}
                </span>
              )}
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
