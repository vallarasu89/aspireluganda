import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import autodeskHeroBg from '../../assets/images/autodesk/autodesk-hero-bg.png';
import heroCadEngineer from '../../assets/images/hero-cad-engineer.jpg';
import heroIndustrial from '../../assets/images/industrial/hero-industrial.png';
import { HERO_SLIDES } from '../../constants/homeData';

const HERO_SLIDE_IMAGES = [heroCadEngineer, autodeskHeroBg, heroIndustrial];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeSlide] ?? HERO_SLIDES[0];
  const currentImage =
    HERO_SLIDE_IMAGES[activeSlide % HERO_SLIDE_IMAGES.length] ?? heroCadEngineer;

  return (
    <section
      id="top"
      aria-label="Hero"
      className="relative flex min-h-[560px] w-full flex-col justify-between overflow-hidden bg-[#0f172a] text-white lg:min-h-[640px]"
    >
      {/* Clear Full-Bleed Background Photography with Left-Focused Readability Scrim */}
      <div className="pointer-events-none absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide.id}
            src={currentImage}
            alt=""
            width={1280}
            height={640}
            fetchPriority="high"
            initial={prefersReducedMotion ? false : { opacity: 0.55, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0.55 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="h-full w-full object-cover object-center"
          />
        </AnimatePresence>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/85 via-[#0f172a]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0f172a]/70 to-transparent"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[var(--container-width)] flex-1 flex-col justify-between px-4 pb-12 pt-28 sm:px-8 lg:pb-14 lg:pt-36">
        <div className="my-auto max-w-[660px] py-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex flex-col items-start"
            >
              <div className="inline-flex items-center gap-2.5 rounded-[4px] border border-white/20 bg-[#0f172a]/55 px-3 py-1 backdrop-blur-sm">
                <span aria-hidden="true" className="h-[2px] w-5 bg-[#e8c265]" />
                <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
                  {currentSlide.badge}
                </span>
              </div>

              <h1 className="mt-4 font-[var(--font-heading)] text-[34px] font-bold leading-[1.14] tracking-[-0.025em] text-white drop-shadow-sm sm:text-[44px] lg:text-[52px]">
                {currentSlide.headline}
              </h1>

              <p className="mt-4 max-w-[560px] font-[var(--font-body)] text-[16px] leading-[26px] text-[#f1f5f9] drop-shadow-xs sm:text-[17px] sm:leading-[28px]">
                {currentSlide.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-[#e8c265] px-6 font-[var(--font-heading)] text-[15px] font-semibold text-[#161b2a] shadow-md transition-colors hover:bg-[#dfb54d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c265]"
                >
                  <span>Request a Quote</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>

                <a
                  href="#products"
                  className="inline-flex h-12 items-center justify-center rounded-[6px] border border-white/40 bg-[#0f172a]/45 px-6 font-[var(--font-heading)] text-[15px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explore Products
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Verification Bar & Slide Indicators */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/20 pt-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-[13px] font-medium text-[#e2e8f0]">
            <ShieldCheck size={16} aria-hidden="true" className="shrink-0 text-[#e8c265]" />
            <span>PPDA Registered · URA Tax Compliant · Kampala HQ</span>
          </div>

          <div className="flex items-center gap-2" aria-label="Hero slide indicators">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show highlight ${index + 1}: ${slide.badge}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-2 cursor-pointer rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isActive ? 'w-7 bg-[#e8c265]' : 'w-2 bg-white/45 hover:bg-white/75'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
