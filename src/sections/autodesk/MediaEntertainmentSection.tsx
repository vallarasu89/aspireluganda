import { FadeInView } from '../../components/common/MotionPrimitives';
import { ProductTileCard } from '../../components/common/ProductTileCard';
import { ME_PRODUCTS } from '../../constants/autodeskData';

export function MediaEntertainmentSection() {
  return (
    <section
      id="media-entertainment"
      aria-labelledby="me-heading"
      className="relative overflow-hidden border-b border-[#1e293b] bg-[#0b1222] py-12 text-white lg:py-16"
    >

      <div className="relative z-10 mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8 lg:gap-10">
        <FadeInView className="flex flex-col items-center border-b border-white/10 pb-6 text-center">
          <div className="mx-auto flex max-w-[768px] flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#e8c265]">
                VFX, ANIMATION &amp; GAME DESIGN
              </p>
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#e8c265]" />
            </div>
            <h2
              id="me-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-white sm:text-[34px] lg:text-[40px]"
            >
              Media &amp; Entertainment Collection
            </h2>
            <p className="font-[var(--font-body)] text-[14.5px] font-normal leading-[24px] text-[#dbe2f8] sm:text-[16px] sm:leading-[27px]">
              World-class visual effects, 3D character animation, and film post-production
              creative software trusted by East African media studios and advertising
              agencies.
            </p>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ME_PRODUCTS.map((product, index) => (
            <FadeInView key={product.id} delay={(index % 4) * 0.05} className="flex">
              <div className="w-full">
                <ProductTileCard item={product} iconBoxSize="sm" variant="dark" />
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
