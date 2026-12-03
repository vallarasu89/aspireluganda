import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { PRODUCT_LINES } from '../../constants/homeData';

type FilterTab = 'all' | 'high-availability';

export function ProductsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const visibleProducts =
    activeTab === 'all'
      ? PRODUCT_LINES
      : PRODUCT_LINES.filter((product) => product.highAvailability);

  const featuredProduct = activeTab === 'all' ? visibleProducts[0] : null;
  const gridProducts = activeTab === 'all' ? visibleProducts.slice(1) : visibleProducts;

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[672px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                Product Catalog
              </span>
            </div>
            <h2
              id="products-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
            >
              Specialized Lines Ready for Dispatch
            </h2>
            <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
              Sourced through authorized global manufacturing channels with full manufacturer
              warranties.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter product lines"
            className="inline-flex shrink-0 items-center gap-1 rounded-[8px] border border-[#e5e7eb] bg-[#f8f9fb] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
              className={`cursor-pointer rounded-[6px] px-4 py-1.5 font-[var(--font-body)] text-[12.5px] font-semibold transition-all ${
                activeTab === 'all'
                  ? 'bg-[#112587] text-white shadow-xs'
                  : 'text-[#4b5563] hover:text-[#161b2a]'
              }`}
            >
              All Lines
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'high-availability'}
              onClick={() => setActiveTab('high-availability')}
              className={`cursor-pointer rounded-[6px] px-4 py-1.5 font-[var(--font-body)] text-[12.5px] font-semibold transition-all ${
                activeTab === 'high-availability'
                  ? 'bg-[#112587] text-white shadow-xs'
                  : 'text-[#4b5563] hover:text-[#161b2a]'
              }`}
            >
              High Availability
            </button>
          </div>
        </FadeInView>

        {/* Featured Editorial Lead Product */}
        {featuredProduct && (
          <FadeInView>
            <Link
              to={featuredProduct.href.startsWith('/') ? featuredProduct.href : '/products'}
              className="group grid grid-cols-1 overflow-hidden rounded-[10px] border border-[#e5e7eb] bg-[#f8f9fb] shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#112587]/35 hover:shadow-[0_16px_32px_-12px_rgba(15,23,42,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587] lg:grid-cols-12"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-white lg:col-span-7 lg:aspect-auto lg:h-[340px]">
                <img
                  src={featuredProduct.image}
                  alt={featuredProduct.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-between bg-white p-7 sm:p-9 lg:col-span-5">
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#eaedff] px-3 py-1 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.8px] text-[#112587]">
                    Featured Division
                  </span>
                  <h3 className="mt-3 font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[#161b2a] transition-colors group-hover:text-[#112587] sm:text-[24px]">
                    {featuredProduct.title}
                  </h3>
                  <p className="mt-3 font-[var(--font-body)] text-[15px] leading-[25px] text-[#4b5563]">
                    {featuredProduct.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[14px] font-semibold text-[#112587]">
                  <span>View range</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </Link>
          </FadeInView>
        )}

        {/* Premium Product Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gridProducts.map((product, index) => (
            <FadeInView key={product.id} delay={index * 0.04} className="flex">
              <Link
                to={product.href.startsWith('/') ? product.href : '/products'}
                className="group flex w-full flex-col overflow-hidden rounded-[10px] border border-[#e5e7eb] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:shadow-[0_14px_28px_-10px_rgba(15,23,42,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f8f9fb]">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    width={389}
                    height={243}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  {product.highAvailability && (
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-2.5 py-1 font-[var(--font-body)] text-[10.5px] font-bold tracking-[0.4px] text-[#112587] shadow-xs backdrop-blur-xs">
                      In Stock
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 border-t border-[#f1f5f9] p-6">
                  <div>
                    <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                      {product.title}
                    </h3>
                    <p className="mt-1.5 font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563]">
                      {product.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[13.5px] font-semibold text-[#112587]">
                    <span>View range</span>
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
