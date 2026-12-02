import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SectionHeader } from '../../components/common/SectionHeader';
import { HOME_CASE_STUDIES } from '../../constants/homeData';

export function CaseStudiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const totalStudies = HOME_CASE_STUDIES.length;
  const activeStudy = HOME_CASE_STUDIES[activeIndex] ?? HOME_CASE_STUDIES[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalStudies) % totalStudies);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalStudies);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  if (!activeStudy) return null;

  return (
    <section
      id="case-studies"
      aria-label="Case Studies & Delivery Highlights"
      onKeyDown={handleKeyDown}
      className="bg-[var(--color-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-10 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-center gap-6 text-center">
          <SectionHeader
            eyebrow="PROVEN PROJECT IMPACT"
            title="Case Studies"
            description="Representative software deployments, industrial supply chains, and turnkey engineering deliveries across Uganda and East Africa."
            align="center"
            maxWidthClass="max-w-[640px]"
          />

          {/* Quick Sector Tabs */}
          <div
            role="tablist"
            aria-label="Select case study by sector"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-[12px] bg-[var(--color-surface-tint)] p-1.5 shadow-[var(--shadow-xs)]"
          >
            {HOME_CASE_STUDIES.map((study, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={study.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`case-study-panel-${study.id}`}
                  onClick={() => setActiveIndex(index)}
                  className={`cursor-pointer rounded-[8px] px-4 py-2 font-[var(--font-body)] text-[12.5px] font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] ${
                    isSelected
                      ? 'bg-[var(--color-primary)] text-white shadow-sm'
                      : 'text-[var(--color-muted)] hover:text-[var(--color-primary)]'
                  }`}
                >
                  {study.sector}
                </button>
              );
            })}
          </div>
        </FadeInView>

        {/* Spotlight Carousel Container */}
        <div className="relative">
          <div className="overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-6 shadow-[var(--shadow-sm)] sm:p-10 lg:p-12">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeStudy.id}
                id={`case-study-panel-${activeStudy.id}`}
                role="tabpanel"
                initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -18 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                {/* Left Column: Story & CTA */}
                <div className="flex flex-col items-start lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-[var(--color-primary)] px-3 py-1 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.8px] text-white">
                      {activeStudy.sector}
                    </span>
                    <span className="font-[var(--font-body)] text-[12px] font-semibold uppercase tracking-[0.8px] text-[var(--color-eyebrow)]">
                      {activeStudy.clientType}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[var(--font-heading)] text-[24px] font-bold leading-[32px] tracking-[-0.3px] text-[var(--color-heading)] sm:text-[28px] sm:leading-[36px]">
                    {activeStudy.title}
                  </h3>

                  <p className="mt-4 font-[var(--font-body)] text-[15px] leading-[24px] text-[var(--color-muted)]">
                    {activeStudy.summary}
                  </p>

                  <ul className="mt-5 flex flex-col gap-2">
                    {activeStudy.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-center gap-2.5 font-[var(--font-body)] text-[13.5px] font-semibold text-[var(--color-heading)]"
                      >
                        <CheckCircle2
                          size={16}
                          aria-hidden="true"
                          className="shrink-0 text-[#1e8e5a]"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      to={activeStudy.href}
                      className="inline-flex items-center gap-2 rounded-[8px] bg-[var(--color-accent)] px-5 py-3 font-[var(--font-heading)] text-[14px] font-semibold text-[var(--color-accent-text)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                    >
                      <span>{activeStudy.ctaLabel}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>

                    <Link
                      to="/request-quote"
                      className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--color-primary)]/20 bg-white px-5 py-3 font-[var(--font-heading)] text-[14px] font-semibold text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-tint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                    >
                      <span>Request Similar Solution</span>
                    </Link>
                  </div>
                </div>

                {/* Right Column: Large Project Image */}
                <div className="lg:col-span-6">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-tint)] shadow-[var(--shadow-md)]">
                    <img
                      src={activeStudy.image}
                      alt={activeStudy.imageAlt}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0b1963]/20 via-transparent to-transparent"
                    />
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Carousel Controls: Prev / Dots / Next */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous case study"
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[var(--color-primary)] shadow-[var(--shadow-xs)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-tint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2" aria-label="Case study pagination">
              {HOME_CASE_STUDIES.map((study, index) => {
                const isCurrent = index === activeIndex;
                return (
                  <button
                    key={study.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to case study ${index + 1}: ${study.sector}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`h-2.5 cursor-pointer rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] ${
                      isCurrent
                        ? 'w-7 bg-[var(--color-primary)]'
                        : 'w-2.5 bg-[var(--color-border)] hover:bg-[var(--color-primary)]/40'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next case study"
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[var(--color-primary)] shadow-[var(--shadow-xs)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-tint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
