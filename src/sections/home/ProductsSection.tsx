import { useState } from 'react';
import { Link } from 'react-router-dom';
import productArrowIcon from '../../assets/icons/product-arrow.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SectionHeader } from '../../components/common/SectionHeader';
import { PRODUCT_LINES } from '../../constants/homeData';

type FilterTab = 'all' | 'high-availability';

export function ProductsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const visibleProducts =
    activeTab === 'all'
      ? PRODUCT_LINES
      : PRODUCT_LINES.filter((product) => product.highAvailability);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="PRODUCT CATALOG"
            title="Specialized Lines Ready for Dispatch"
            description="Sourced through authorized global manufacturing channels with full manufacturer warranties."
          />

          <div
            role="tablist"
            aria-label="Filter product lines"
            className="flex shrink-0 items-center gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
              className={`rounded-[12px] px-4 py-2 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] transition-colors cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[var(--color-primary)] text-[var(--color-white)]'
                  : 'bg-[var(--color-surface-tint)] text-[var(--color-body)] hover:bg-[var(--color-border)]'
              }`}
            >
              All Lines
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'high-availability'}
              onClick={() => setActiveTab('high-availability')}
              className={`rounded-[12px] px-4 py-2 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] transition-colors cursor-pointer ${
                activeTab === 'high-availability'
                  ? 'bg-[var(--color-primary)] text-[var(--color-white)]'
                  : 'bg-[var(--color-surface-tint)] text-[var(--color-body)] hover:bg-[var(--color-border)]'
              }`}
            >
              High Availability
            </button>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product, index) => (
            <FadeInView key={product.id} delay={index * 0.05} className="flex">
              <article className="flex w-full flex-col overflow-hidden rounded-[8px] bg-[var(--color-surface)] shadow-[var(--shadow-md)] transition-shadow duration-200 hover:shadow-[var(--shadow-lg)]">
                <div className="h-[192px] w-full overflow-hidden bg-[var(--color-surface-tint)]">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    width={389}
                    height={192}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-heading)]">
                      {product.title}
                    </h3>
                    <p className="font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-body)]">
                      {product.description}
                    </p>
                  </div>

                  {product.href.startsWith('/') ? (
                    <Link
                      to={product.href}
                      className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
                    >
                      <span>View range</span>
                      <img
                        src={productArrowIcon}
                        alt=""
                        width={10.67}
                        height={10.67}
                        aria-hidden="true"
                      />
                    </Link>
                  ) : (
                    <a
                      href={product.href}
                      className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
                    >
                      <span>View range</span>
                      <img
                        src={productArrowIcon}
                        alt=""
                        width={10.67}
                        height={10.67}
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
