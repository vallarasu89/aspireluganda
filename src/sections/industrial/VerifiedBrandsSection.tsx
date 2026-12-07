import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';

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

export function VerifiedBrandsSection() {
  const prefersReducedMotion = useReducedMotion();
  const marqueeLogos = [...PARTNER_LOGOS, ...PARTNER_LOGOS];

  return (
    <section
      id="brands"
      aria-labelledby="brands-heading"
      className="scroll-mt-24 overflow-hidden border-b border-[#e2e8f0] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col items-center gap-10 px-4 sm:px-8">
        <FadeInView y={24} duration={0.65} className="mx-auto max-w-[660px] text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              AUTHORIZED DISTRIBUTION
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="brands-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Verified Manufacturer Brands &amp; Global Partners
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Direct manufacturer tier agreements guarantee genuine spares, factory warranties, and
            authentic compliance documentation.
          </p>
        </FadeInView>

        {/* Original Partner Logo Marquee */}
        {prefersReducedMotion ? (
          <div className="flex w-full flex-wrap items-center justify-center gap-4">
            {PARTNER_LOGOS.map((partner) => (
              <Link
                key={partner.id}
                to="/partners"
                className="flex h-[84px] min-w-[160px] items-center justify-center rounded-[12px] border border-[#e2e8f0] bg-[#f8fafc] px-7 py-3.5 transition-all hover:border-[#112587] hover:bg-white"
              >
                <img
                  src={partner.src}
                  alt={partner.alt}
                  loading="lazy"
                  className="max-h-[42px] w-auto max-w-[130px] object-contain"
                />
              </Link>
            ))}
          </div>
        ) : (
          <div className="relative w-full overflow-hidden py-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-24"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-24"
            />

            <motion.div
              className="flex w-max gap-5 hover:[animation-play-state:paused]"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
            >
              {marqueeLogos.map((partner, idx) => (
                <Link
                  key={`${partner.id}-${idx}`}
                  to="/partners"
                  className="group flex h-[86px] min-w-[180px] shrink-0 items-center justify-center rounded-[12px] border border-[#e2e8f0] bg-[#f8fafc] px-8 py-4 transition-all duration-300 hover:border-[#112587] hover:bg-white hover:shadow-[0_14px_28px_-14px_rgba(17,37,135,0.16)]"
                >
                  <img
                    src={partner.src}
                    alt={partner.alt}
                    loading="lazy"
                    className="max-h-[44px] w-auto max-w-[136px] object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
              ))}
            </motion.div>
          </div>
        )}

        <Button to="/partners" variant="outline" size="md" shape="pill">
          Explore Partner Network
        </Button>
      </div>
    </section>
  );
}
