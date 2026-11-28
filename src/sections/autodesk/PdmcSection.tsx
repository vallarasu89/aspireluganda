import { FadeInView } from '../../components/common/MotionPrimitives';
import { PDMC_PRODUCTS } from '../../constants/autodeskData';
import { SoftwareProductTileCard } from './SoftwareProductTileCard';

export function PdmcSection() {
  return (
    <section
      id="pdmc-collection"
      aria-labelledby="pdmc-heading"
      className="bg-[var(--color-surface-tint-soft)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="flex max-w-[768px] flex-col gap-1.5">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
            INDUSTRIAL &amp; MECHANICAL ENGINEERING
          </p>
          <h2
            id="pdmc-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Product Design &amp; Manufacturing Collection
          </h2>
          <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-muted)]">
            Equip mechanical designers, industrial fabricators, and production plants in
            Uganda with world-class parametric 3D CAD, simulation, and tooling
            automation.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {PDMC_PRODUCTS.map((product, index) => (
            <FadeInView key={product.id} delay={(index % 5) * 0.04} className="flex">
              <div className="w-full">
                <SoftwareProductTileCard item={product} iconBoxSize="sm" />
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
