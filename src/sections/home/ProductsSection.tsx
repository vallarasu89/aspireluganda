import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { PRODUCT_LINES } from '../../constants/homeData';

gsap.registerPlugin(ScrollTrigger);

type FilterTab = 'all' | 'high-availability';

export function ProductsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const prefersReducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const visibleProducts =
    activeTab === 'all'
      ? PRODUCT_LINES
      : PRODUCT_LINES.filter((product) => product.highAvailability);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!section || !viewport || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const getScrollDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

      if (getScrollDistance() <= 0) return;

      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          pin: section,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      mm.revert();
    };
  }, [activeTab]);

  const handleTabChange = (tab: FilterTab) => {
    setActiveTab(tab);
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  };

  return (
    <section
      ref={sectionRef}
      id="products"
      aria-labelledby="products-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-20 lg:flex lg:h-[100svh] lg:min-h-[620px] lg:flex-col lg:justify-start lg:pb-10 lg:pt-24"
    >
      <div className="mx-auto flex w-full max-w-[var(--container-width)] flex-col gap-7 px-4 sm:px-8">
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
              onClick={() => handleTabChange('all')}
              className={`relative cursor-pointer rounded-full px-4 py-1.5 font-[var(--font-body)] text-[12.5px] font-semibold transition-colors ${activeTab === 'all' ? 'text-white' : 'text-[#4b5563] hover:text-[#161b2a]'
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
              onClick={() => handleTabChange('high-availability')}
              className={`relative cursor-pointer rounded-full px-4 py-1.5 font-[var(--font-body)] text-[12.5px] font-semibold transition-colors ${activeTab === 'high-availability'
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

        {/* Desktop Scroll-Pinned Horizontal Track */}
        <div ref={viewportRef} className="hidden overflow-hidden py-2 lg:block">
          <div ref={trackRef} className="flex w-max gap-6 will-change-transform">
            {visibleProducts.map((product, index) => (
              <motion.div
                key={product.id}
                whileHover={prefersReducedMotion ? undefined : { y: -7 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="w-[380px] shrink-0 xl:w-[400px]"
              >
                <Link
                  to={product.href.startsWith('/') ? product.href : '/products'}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />

                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0f172a]">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      width={400}
                      height={250}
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

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[24px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
                        {product.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 font-[var(--font-body)] text-[14px] leading-[21px] text-[#4b5563]">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#f1f5f9] pt-3.5">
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
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
          {visibleProducts.map((product, index) => (
            <FadeInView key={product.id} delay={index * 0.04} className="flex">
              <Link
                to={product.href.startsWith('/') ? product.href : '/products'}
                className="group flex w-full flex-col overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white shadow-xs transition-all hover:border-[#112587]/40 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0f172a]">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  {product.highAvailability && (
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-0.5 font-[var(--font-body)] text-[10.5px] font-bold text-[#112587]">
                      In Stock
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-[var(--font-heading)] text-[17px] font-bold text-[#161b2a] group-hover:text-[#112587]">
                      {product.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 font-[var(--font-body)] text-[14px] leading-[21px] text-[#4b5563]">
                      {product.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[13px] font-semibold text-[#112587]">
                    <span>Explore range</span>
                    <ArrowRight size={13} aria-hidden="true" />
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
