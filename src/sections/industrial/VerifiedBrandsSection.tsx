import { FadeInView } from '../../components/common/MotionPrimitives';
import { INDUSTRIAL_BRANDS } from '../../constants/industrialData';

export function VerifiedBrandsSection() {
  return (
    <section
      id="brands"
      aria-labelledby="brands-heading"
      className="scroll-mt-36 bg-[var(--color-surface-tint-soft)] py-14"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-6 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-0.5">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
              AUTHORIZED DISTRIBUTION
            </p>
            <h2
              id="brands-heading"
              className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]"
            >
              Verified Manufacturer Brands &amp; Global Partners
            </h2>
          </div>

          <p className="max-w-[448px] font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
            Direct manufacturer tier agreements guarantee genuine spares, factory warranties, and
            authentic compliance documentation.
          </p>
        </FadeInView>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {INDUSTRIAL_BRANDS.map((brand) => (
            <div
              key={brand.id}
              className="flex flex-col items-center justify-center rounded-[4px] bg-[var(--color-surface)] p-4 text-center shadow-[var(--shadow-xs)]"
            >
              <span className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] tracking-[-0.45px] text-[var(--color-primary)]">
                {brand.name}
              </span>
              <span className="pt-1 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                {brand.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
