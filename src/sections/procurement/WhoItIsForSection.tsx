import { useState } from 'react';
import { ArrowRight, Building2, Globe2, HardHat, Landmark } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { PROCUREMENT_AUDIENCES } from '../../constants/procurementData';

const AUDIENCE_ICONS = [Landmark, Building2, HardHat, Globe2];

export function WhoItIsForSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeItem = PROCUREMENT_AUDIENCES[activeIdx] ?? PROCUREMENT_AUDIENCES[0];
  const ActiveIcon = AUDIENCE_ICONS[activeIdx % AUDIENCE_ICONS.length];

  return (
    <section
      id="who-its-for"
      aria-labelledby="who-its-for-heading"
      className="scroll-mt-36 bg-[var(--color-background)] py-6 lg:py-8"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[672px] flex-col items-center gap-3 text-center">
          <div className="flex flex-col items-center gap-1.5">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
              TAILORED MANDATES
            </p>
            <h2
              id="who-its-for-heading"
              className="font-[var(--font-heading)] text-[28px] font-semibold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Who Aspirel Procurement Serves
            </h2>
          </div>

          <p className="max-w-[560px] font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Structured procurement frameworks engineered to meet rigorous compliance thresholds
            across public, commercial, and multinational sectors.
          </p>
        </FadeInView>

        <div className="mx-auto flex w-full max-w-[960px] flex-col gap-5">
          {/* Selector Tabs */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCUREMENT_AUDIENCES.map((item, idx) => {
              const Icon = AUDIENCE_ICONS[idx % AUDIENCE_ICONS.length];
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`flex items-center justify-center gap-2.5 rounded-full border px-4 py-3 text-left transition-all duration-200 ${
                    isActive
                      ? 'border-[#112587] bg-[#112587] text-white shadow-sm'
                      : 'border-[#112587]/20 bg-[#eef1fb]/70 text-[#112587] hover:border-[#112587]/50 hover:bg-[#eef1fb]'
                  }`}
                >
                  <Icon
                    size={18}
                    strokeWidth={1.9}
                    aria-hidden="true"
                    className={isActive ? 'shrink-0 text-[#e8c265]' : 'shrink-0 text-[#112587]'}
                  />
                  <span className="font-[var(--font-heading)] text-[13.5px] font-semibold leading-[18px]">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Spotlight Card */}
          <FadeInView className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#eef1fb] text-[#112587]">
                <ActiveIcon size={24} strokeWidth={1.9} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-[var(--font-heading)] text-[20px] font-bold leading-[28px] text-[var(--color-ink-dark)]">
                  {activeItem.title}
                </h3>
                <p className="mt-1.5 max-w-[560px] font-[var(--font-body)] text-[15px] leading-[24px] text-[var(--color-muted)]">
                  {activeItem.description}
                </p>
              </div>
            </div>

            <a
              href="#get-a-quote"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#e8c265] px-6 py-3 font-[var(--font-heading)] text-[14px] font-semibold text-[#161b2a] shadow-xs transition-colors hover:bg-[#dfb54d]"
            >
              <span>{activeItem.ctaLabel}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
