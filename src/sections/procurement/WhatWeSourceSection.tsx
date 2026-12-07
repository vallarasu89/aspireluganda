import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import sourceChevronIcon from '../../assets/icons/procurement/source-chevron.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { PROCUREMENT_SOURCE_ITEMS } from '../../constants/procurementData';

export function WhatWeSourceSection() {
  return (
    <section
      id="what-we-source"
      aria-labelledby="what-we-source-heading"
      className="scroll-mt-36 bg-[var(--color-background)] py-6 lg:py-8"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-10 px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[672px] flex-col items-center gap-2 text-center">
          <div className="flex flex-col items-center gap-1.5">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
              CATALOG BREADTH
            </p>
            <h2
              id="what-we-source-heading"
              className="font-[var(--font-heading)] text-[28px] font-semibold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              What We Source
            </h2>
          </div>

          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Explore our primary institutional procurement verticals below
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {PROCUREMENT_SOURCE_ITEMS.map((item, idx) => (
            <FadeInView
              key={item.id}
              delay={idx * 0.04}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#112587]/35 hover:shadow-md sm:flex-row"
            >
              <div className="relative h-36 shrink-0 overflow-hidden bg-[var(--color-surface-tint)] sm:h-auto sm:w-[34%]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#eef1fb]">
                      <img
                        src={item.icon}
                        alt=""
                        width={item.iconWidth}
                        height={item.iconHeight}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[24px] text-[var(--color-ink-dark)] transition-colors group-hover:text-[#112587]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                  <span className="rounded-full bg-[#eef1fb] px-2.5 py-1 font-[var(--font-body)] text-[11.5px] font-semibold leading-[16px] tracking-[0.3px] text-[#112587]">
                    {item.brands}
                  </span>

                  {item.href.startsWith('/') ? (
                    <Link
                      to={item.href}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#f8f9fb] px-3 py-1.5 font-[var(--font-body)] text-[13px] font-semibold leading-[18px] text-[#112587] transition-colors hover:bg-[#eef1fb]"
                    >
                      <span>Browse line</span>
                      <img
                        src={sourceChevronIcon}
                        alt=""
                        width={4.93}
                        height={8}
                        aria-hidden="true"
                      />
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#f8f9fb] px-3 py-1.5 font-[var(--font-body)] text-[13px] font-semibold leading-[18px] text-[#112587] transition-colors hover:bg-[#eef1fb]"
                    >
                      <span>Browse line</span>
                      <img
                        src={sourceChevronIcon}
                        alt=""
                        width={4.93}
                        height={8}
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </div>
            </FadeInView>
          ))}
        </div>

        {/* Custom Sourcing Callout */}
        <FadeInView className="flex flex-col items-start justify-between gap-6 rounded-[16px] bg-[var(--color-surface-tint)] p-6 shadow-[var(--shadow-xs)] sm:p-8 lg:flex-row lg:items-center">
          <div className="flex items-start gap-5 sm:items-center">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-primary)] text-[var(--color-white)]">
              <Search size={24} aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-[var(--font-heading)] text-[20px] font-bold leading-[28px] text-[var(--color-ink-dark)] sm:text-[22px] sm:leading-[30px]">
                Can&apos;t find what you need? We source on request.
              </h3>
              <p className="font-[var(--font-body)] text-[15px] leading-[24px] text-[var(--color-muted)] sm:text-[16px] sm:leading-[26px]">
                From rare spare parts to specialized marine or mining hardware, our global desk
                handles bespoke ad-hoc line requests.
              </p>
            </div>
          </div>

          <Button href="#get-a-quote" variant="primary" className="shrink-0">
            Submit Custom Specification
          </Button>
        </FadeInView>
      </div>
    </section>
  );
}
