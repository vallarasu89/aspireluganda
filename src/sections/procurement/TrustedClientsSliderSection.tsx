import { useRef } from 'react';
import sliderNextIcon from '../../assets/icons/procurement/slider-next.svg';
import sliderPrevIcon from '../../assets/icons/procurement/slider-prev.svg';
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

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByCard('prev')}
              aria-label="Previous client"
              className="inline-flex size-10 items-center justify-center rounded-[12px] bg-[var(--color-surface)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-surface-tint)] cursor-pointer"
            >
              <img
                src={sliderPrevIcon}
                alt=""
                width={13.33}
                height={13.33}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('next')}
              aria-label="Next client"
              className="inline-flex size-10 items-center justify-center rounded-[12px] bg-[var(--color-surface)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-surface-tint)] cursor-pointer"
            >
              <img
                src={sliderNextIcon}
                alt=""
                width={13.33}
                height={13.33}
                aria-hidden="true"
              />
            </button>
          </div>
        </FadeInView>

        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PROCUREMENT_CLIENTS.map((client) => (
            <div
              key={client.id}
              className="flex h-[96px] w-[208px] shrink-0 flex-col items-center justify-center rounded-[8px] bg-[var(--color-surface)] p-2 text-center shadow-[var(--shadow-xs)]"
            >
              <span className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] tracking-[0.9px] text-[var(--color-primary)]">
                {client.name}
              </span>
              <span className="pt-1 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                {client.subtitle}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
