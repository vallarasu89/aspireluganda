import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Globe2, PackageCheck, ShieldCheck, Truck } from 'lucide-react';
import { useState } from 'react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { LOGISTICS_CAPABILITIES } from '../../constants/logisticsData';

const CAPABILITY_ICONS = [Globe2, PackageCheck, Truck, ShieldCheck];

export function LogisticsCapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeItem = LOGISTICS_CAPABILITIES[activeIndex] ?? LOGISTICS_CAPABILITIES[0];
  const ActiveIcon = CAPABILITY_ICONS[activeIndex % CAPABILITY_ICONS.length];

  return (
    <section
      id="logistics-capabilities"
      aria-labelledby="logistics-capabilities-heading"
      className="scroll-mt-24 border-b border-[#e5e7eb] bg-[#f8f9fb]/90 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[680px] flex-col items-center gap-2.5 text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              LOGISTICS CAPABILITIES
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="logistics-capabilities-heading"
            className="font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            End-to-end fulfillment &amp; dispatch
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Structured logistics coordination tailored to institutional tenders, civil projects, and
            multi-line corporate requisitions.
          </p>
        </FadeInView>

        {/* Interactive 5 / 7 Split Showcase */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Interactive Capability Selector */}
          <div className="flex flex-col gap-3.5 lg:col-span-5">
            {LOGISTICS_CAPABILITIES.map((capability, idx) => {
              const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
              const isActive = idx === activeIndex;
              return (
                <button
                  key={capability.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`group relative flex w-full cursor-pointer items-center gap-4 overflow-hidden rounded-[14px] border p-4 text-left transition-all duration-300 sm:p-5 ${
                    isActive
                      ? 'border-[#112587]/40 bg-white shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]'
                      : 'border-[#e5e7eb] bg-white/80 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.06)] hover:border-[#112587]/40 hover:bg-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 z-10 h-[3px] origin-left bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />

                  <div
                    className={`flex size-11 shrink-0 items-center justify-center rounded-[12px] transition-colors duration-300 ${
                      isActive
                        ? 'bg-[#112587] text-white'
                        : 'bg-[#112587]/8 text-[#112587] group-hover:bg-[#112587] group-hover:text-white'
                    }`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1px] text-[#112587]">
                      {String(idx + 1).padStart(2, '0')} · {capability.category}
                    </span>
                    <h3 className="mt-0.5 font-[var(--font-heading)] text-[17px] font-bold leading-[24px] text-[#161b2a]">
                      {capability.title}
                    </h3>
                  </div>

                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className={`shrink-0 transition-all duration-200 ${
                      isActive
                        ? 'translate-x-0 text-[#112587]'
                        : '-translate-x-1 text-[#94a3b8] group-hover:translate-x-0 group-hover:text-[#112587]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Live Dark Detail Panel */}
          <div className="lg:col-span-7">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-white/10 bg-gradient-to-br from-[#0f172a] via-[#111c3d] to-[#0b1644] p-7 text-white shadow-[0_24px_50px_-20px_rgba(15,23,42,0.45)] sm:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-[#e8c265]/10 blur-3xl"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="relative z-10 flex h-full flex-col justify-between gap-8"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-[#e8c265]/15 text-[#e8c265] ring-1 ring-[#e8c265]/30">
                        <ActiveIcon size={22} aria-hidden="true" />
                      </div>
                      <span className="rounded-full border border-[#e8c265]/35 bg-[#e8c265]/15 px-3.5 py-1 font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[0.8px] text-[#e8c265]">
                        {activeItem.category}
                      </span>
                    </div>

                    <h3 className="font-[var(--font-heading)] text-[24px] font-bold leading-[1.25] text-white sm:text-[28px]">
                      {activeItem.title}
                    </h3>

                    <p className="font-[var(--font-body)] text-[15.5px] leading-[26px] text-[#cbd5e1]">
                      {activeItem.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-6">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {activeItem.highlights.map((highlight) => (
                        <div
                          key={highlight}
                          className="flex items-start gap-2.5 rounded-[12px] border border-white/10 bg-white/[0.04] p-3.5"
                        >
                          <CheckCircle2
                            size={16}
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-[#e8c265]"
                          />
                          <span className="font-[var(--font-body)] text-[13.5px] leading-[20px] text-[#f1f5f9]">
                            {highlight}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <span className="font-[var(--font-body)] text-[13px] text-[#94a3b8]">
                        Kampala Consolidation Hub · Regional Dispatch
                      </span>
                      <Button to="/request-quote" variant="accent" size="md" shape="pill">
                        <span>Request Dispatch Quote</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
