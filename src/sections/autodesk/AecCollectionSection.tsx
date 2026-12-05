import { ProductTileCard } from '../../components/common/ProductTileCard';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { AEC_PRODUCTS } from '../../constants/autodeskData';

export function AecCollectionSection() {
  return (
    <section
      id="aec-collection"
      aria-labelledby="aec-heading"
      className="border-b border-[#e5e7eb] bg-white py-12 lg:py-16"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8 lg:gap-10">
        <FadeInView className="flex flex-col items-center border-b border-[#e5e7eb] pb-6 text-center">
          <div className="mx-auto flex max-w-[672px] flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#112587]">
                ARCHITECTURE, ENGINEERING &amp; CONSTRUCTION
              </p>
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            </div>
            <h2
              id="aec-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[#161b2a] sm:text-[34px] lg:text-[40px]"
            >
              Autodesk AEC Collection
            </h2>
            <p className="font-[var(--font-body)] text-[14.5px] font-normal leading-[24px] text-[#4b5563] sm:text-[16px] sm:leading-[27px]">
              The comprehensive BIM and CAD software suite for building design, civil
              infrastructure, and construction coordination across East Africa&apos;s
              leading commercial and public works projects.
            </p>

            <a
              href="#autodesk-quote-form"
              className="mt-2 inline-flex h-11 w-full shrink-0 items-center justify-center rounded-[6px] bg-[#e8c265] px-6 font-[var(--font-heading)] text-[14px] font-semibold text-[#161b2a] shadow-sm transition-colors hover:bg-[#dfb54d] sm:w-auto"
            >
              Get an AEC Collection quote
            </a>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AEC_PRODUCTS.map((product, index) => (
            <FadeInView key={product.id} delay={(index % 4) * 0.05} className="flex">
              <div className="w-full">
                <ProductTileCard
                  item={product}
                  iconBoxSize="md"
                  showArrow
                  variant="light"
                />
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
