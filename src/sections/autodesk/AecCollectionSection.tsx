import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { AEC_PRODUCTS } from '../../constants/autodeskData';
import { SoftwareProductTileCard } from './SoftwareProductTileCard';

export function AecCollectionSection() {
  return (
    <section
      id="aec-collection"
      aria-labelledby="aec-heading"
      className="bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-[672px] flex-col gap-1.5">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-primary)]">
              ARCHITECTURE, ENGINEERING &amp; CONSTRUCTION
            </p>
            <h2
              id="aec-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Autodesk AEC Collection
            </h2>
            <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-muted)]">
              The comprehensive BIM and CAD software suite for building design, civil
              infrastructure, and construction coordination across East Africa&apos;s
              leading commercial and public works projects.
            </p>
          </div>

          <Button
            href="#autodesk-quote-form"
            variant="accent"
            className="!px-6 shrink-0 shadow-[var(--shadow-xs)]"
          >
            Get an AEC Collection quote
          </Button>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AEC_PRODUCTS.map((product, index) => (
            <FadeInView key={product.id} delay={(index % 4) * 0.04} className="flex">
              <div className="w-full">
                <SoftwareProductTileCard
                  item={product}
                  iconBoxSize="md"
                  showArrow
                />
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
