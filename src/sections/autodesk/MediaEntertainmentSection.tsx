import { FadeInView } from '../../components/common/MotionPrimitives';
import { ME_PRODUCTS } from '../../constants/autodeskData';
import { SoftwareProductTileCard } from './SoftwareProductTileCard';

export function MediaEntertainmentSection() {
  return (
    <section
      id="media-entertainment"
      aria-labelledby="me-heading"
      className="bg-[var(--color-surface-tint-soft)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="flex max-w-[768px] flex-col gap-1.5">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
            VFX, ANIMATION &amp; GAME DESIGN
          </p>
          <h2
            id="me-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Media &amp; Entertainment Collection
          </h2>
          <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-muted)]">
            World-class visual effects, 3D character animation, and film post-production
            creative software trusted by East African media studios and advertising
            agencies.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ME_PRODUCTS.map((product, index) => (
            <FadeInView key={product.id} delay={(index % 4) * 0.04} className="flex">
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
