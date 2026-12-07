import { useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SectionHeader } from '../../components/common/SectionHeader';

const partnerModules = import.meta.glob<string>(
  '../../assets/images/partners/*.{png,jpg,jpeg,webp,svg}',
  { eager: true, import: 'default' },
);

const PARTNER_LOGOS = Object.entries(partnerModules).map(([path, src]) => {
  const filename = path.split('/').pop() ?? 'Partner';
  const cleanName = filename
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]?logo[-_]?/gi, ' ')
    .replace(/[-_]+/g, ' ')
    .trim();
  return {
    id: filename,
    src,
    alt: cleanName || 'Global Partner',
  };
});

export function PartnersSection({ showCta = true }: { showCta?: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const marqueePartners = [...PARTNER_LOGOS, ...PARTNER_LOGOS];

  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="overflow-hidden border-b border-[#e5e7eb] bg-[#f8f9fb] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col items-center gap-10 px-4 sm:px-8">
        <FadeInView>
          <SectionHeader
            eyebrow="GLOBAL ALLIANCES"
            title="Genuine products from global partners"
            description="We bypass unauthorized gray-market channels through direct relationships with international OEMs."
            align="center"
            maxWidthClass="max-w-[605px]"
          />
        </FadeInView>
      </div>

      {/* Smooth Infinite Partner Logo Marquee */}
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
            {PARTNER_LOGOS.map((partner) => (
              <Link
                key={partner.id}
                to="/partners"
                className="flex h-[96px] min-w-[150px] items-center justify-center rounded-[12px] border border-[#e5e7eb] bg-white px-6 py-4 shadow-xs transition-all hover:border-[#112587]/40"
              >
                <img
                  src={partner.src}
                  alt={partner.alt}
                  loading="lazy"
                  className="max-h-12 w-auto max-w-[200px] object-contain sm:max-h-14"
                />
              </Link>
            ))}
          </div>
        ) : (
          <div className="animate-marquee-right flex w-max items-center gap-5 px-2 will-change-transform hover:[animation-play-state:paused]">
            {marqueePartners.map((partner, idx) => (
              <Link
                key={`${partner.id}-${idx}`}
                to="/partners"
                className="flex h-[96px] min-w-[150px] shrink-0 items-center justify-center rounded-[12px] border border-[#e5e7eb] bg-white px-6 py-4 shadow-[0_4px_14px_-6px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#112587] hover:shadow-[0_14px_26px_-10px_rgba(17,37,135,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
              >
                <img
                  src={partner.src}
                  alt={partner.alt}
                  loading="lazy"
                  className="max-h-12 w-auto max-w-[200px] object-contain sm:max-h-14"
                />
              </Link>
            ))}
          </div>
        )}
      </div>

      {showCta && (
        <div className="mt-10 flex justify-center px-4">
          <Link
            to="/partners"
            className="inline-flex items-center gap-2 rounded-full border border-[#d1d5db] bg-white px-6 py-2.5 font-[var(--font-heading)] text-[14px] font-semibold text-[#112587] transition-colors hover:border-[#112587] hover:bg-[#112587] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
          >
            <span>View Full Partner Directory</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      )}
    </section>
  );
}
