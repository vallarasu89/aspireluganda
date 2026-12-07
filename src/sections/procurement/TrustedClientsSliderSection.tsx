import { useRef } from 'react';
import sliderNextIcon from '../../assets/icons/procurement/slider-next.svg';
import sliderPrevIcon from '../../assets/icons/procurement/slider-prev.svg';
import makerereLogo from '../../assets/images/trusters/makerere.png';
import nwscLogo from '../../assets/images/trusters/nwsc.png';
import stanbicLogo from '../../assets/images/trusters/stanbic.png';
import totalEnergiesLogo from '../../assets/images/trusters/totalenergies-com-logo.png';
import { ClientPartnerCard } from '../../components/common/ClientPartnerCard';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { PROCUREMENT_CLIENTS } from '../../constants/procurementData';

export function TrustedClientsSliderSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const delta = direction === 'next' ? 240 : -240;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="scroll-mt-36 bg-[var(--color-surface-alt)] py-14"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-6 px-4 sm:px-8">
        <FadeInView className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
              TRACK RECORD
            </p>
            <h2
              id="clients-heading"
              className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]"
            >
              Trusted by Leading Organizations in Uganda &amp; East Africa
            </h2>
          </div>
        </FadeInView>

        <div className="relative w-full overflow-hidden py-2">
          <div className="animate-marquee-left flex w-max items-center gap-4 px-2 will-change-transform hover:[animation-play-state:paused]">
            {[...PROCUREMENT_CLIENTS, ...PROCUREMENT_CLIENTS].map((client, idx) => {
              const upper = client.name.toUpperCase();
              const isNwsc = upper.includes('NWSC');
              const logoSrc = upper.includes('TOTALENERGIES')
                ? totalEnergiesLogo
                : upper.includes('MAKERERE')
                  ? makerereLogo
                  : upper.includes('STANBIC')
                    ? stanbicLogo
                    : isNwsc
                      ? nwscLogo
                      : null;
              return logoSrc ? (
                <div
                  key={`${client.id}-${idx}`}
                  className={`flex w-[208px] shrink-0 flex-col items-center justify-center gap-1.5 rounded-[12px] border p-4 shadow-[var(--shadow-xs)] ${
                    isNwsc
                      ? 'border-[#112587] bg-[#112587] text-white'
                      : 'border-[var(--color-border)] bg-white'
                  }`}
                >
                  <img
                    src={logoSrc}
                    alt={client.name}
                    className="h-9 w-auto object-contain"
                  />
                  <span
                    className={`font-[var(--font-body)] text-[12px] font-medium ${
                      isNwsc ? 'text-white/80' : 'text-[var(--color-muted)]'
                    }`}
                  >
                    {client.subtitle}
                  </span>
                </div>
              ) : (
                <ClientPartnerCard
                  key={`${client.id}-${idx}`}
                  name={client.name}
                  subtitle={client.subtitle}
                  size="sm"
                  disableAnimation
                  className="w-[208px] shrink-0"
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
