import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { PRODUCT_LINES } from '../../constants/homeData';

type FilterTab = 'all' | 'high-availability';

export function ProductsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const prefersReducedMotion = useReducedMotion();

  const visibleProducts =
    activeTab === 'all'
      ? PRODUCT_LINES
      : PRODUCT_LINES.filter((product) => product.highAvailability);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-20 lg:py-28"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-10 px-4 sm:px-8">
        {/* Header + Filter Pills */}
        <FadeInView className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[640px]">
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

          {/* Animated Segmented Filter */}
          <div
            role="tablist"
            aria-label="Filter product lines"
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#e5e7eb] bg-white p-1 shadow-2xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
              className={`relative cursor-pointer rounded-full px-4 py-1.5 font-[var(--font-body)] text-[12.5px] font-semibold transition-colors ${
                activeTab === 'all' ? 'text-white' : 'text-[#4b5563] hover:text-[#161b2a]'
              }`}
            >
              {activeTab === 'all' && (
                <motion.span
                  layoutId="products-filter-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#112587]"
                />
              )}
              <span className="relative z-10">All Lines ({PRODUCT_LINES.length})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'high-availability'}
              onClick={() => setActiveTab('high-availability')}
              className={`relative cursor-pointer rounded-full px-4 py-1.5 font-[var(--font-body)] text-[12.5px] font-semibold transition-colors ${
                activeTab === 'high-availability'
                  ? 'text-white'
                  : 'text-[#4b5563] hover:text-[#161b2a]'
              }`}
            >
              {activeTab === 'high-availability' && (
                <motion.span
                  layoutId="products-filter-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#112587]"
                />
              )}
              <span className="relative z-10">In Stock</span>
            </button>
          </div>
        </FadeInView>

        {/* Responsive Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product, index) => (
            <FadeInView key={product.id} delay={index * 0.05} className="flex">
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -7 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="flex w-full"
              >
                <Link
                  to={product.href.startsWith('/') ? product.href : '/products'}
                  className="group relative flex h-full w-full flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />

                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0f172a]">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      width={389}
                      height={243}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                      <span className="rounded-full bg-[#091235]/80 px-2.5 py-1 font-[var(--font-heading)] text-[10.5px] font-bold text-[#e8c265] backdrop-blur-xs">
                        0{index + 1}
                      </span>
                      {product.highAvailability && (
                        <span className="rounded-full bg-white/95 px-2.5 py-1 font-[var(--font-body)] text-[10.5px] font-bold tracking-[0.4px] text-[#112587] shadow-xs">
                          In Stock
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-[var(--font-heading)] text-[19px] font-bold leading-[26px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                        {product.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 font-[var(--font-body)] text-[14.5px] leading-[22px] text-[#4b5563]">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#f1f5f9] pt-4">
                      <span className="font-[var(--font-heading)] text-[13px] font-semibold text-[#112587]">
                        Explore range
                      </span>
                      <span className="inline-flex size-9 items-center justify-center rounded-full border border-[#112587]/25 text-[#112587] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#112587] group-hover:bg-[#112587] group-hover:text-white">
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
