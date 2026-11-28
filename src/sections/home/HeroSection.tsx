import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import heroShieldIcon from '../../assets/icons/hero-shield.svg';
import heroBg from '../../assets/images/hero-bg.png';
import { HERO_SLIDES } from '../../constants/homeData';
import { Button } from '../../components/ui/Button';

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section
      id="top"
      aria-label="Hero"
      className="relative flex min-h-[620px] w-full flex-col justify-between overflow-hidden bg-[var(--color-primary)] lg:min-h-[700px]"
    >
      {/* Background Image & Figma Gradients */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={heroBg}
          alt=""
          width={1280}
          height={700}
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-y-0 left-0 w-full max-w-[960px]"
          style={{
            background:
              'linear-gradient(90deg, #112587 0%, rgba(17, 37, 135, 0.95) 50%, rgba(17, 37, 135, 0) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(0deg, rgba(17, 37, 135, 0.8) 0%, rgba(17, 37, 135, 0) 50%, rgba(17, 37, 135, 0) 100%)',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[var(--container-width)] flex-1 flex-col justify-between px-4 py-12 sm:px-8 lg:py-14">
        <div className="my-auto max-w-[672px] py-6 sm:py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="flex flex-col items-start gap-4"
            >
              <div className="inline-flex items-center gap-2 rounded-[12px] bg-[rgba(222,226,246,0.2)] px-3 py-1 backdrop-blur-[4px]">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-[12px] bg-[var(--color-accent-light)]"
                />
                <span className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-accent-light)]">
                  {currentSlide.badge}
                </span>
              </div>

              <h1 className="mt-2 font-[var(--font-heading)] text-[32px] font-bold leading-[40px] tracking-[-0.8px] text-[var(--color-white)] sm:text-[42px] sm:leading-[52px] lg:text-[48px] lg:leading-[60px] lg:tracking-[-1.2px]">
                {currentSlide.headline}
              </h1>

              <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-on-dark)] sm:text-[17px] sm:leading-[27.63px]">
                {currentSlide.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button href="#get-a-quote" variant="accent">
                  Request a Quote
                </Button>
                <Button href="#products" variant="glass">
                  Explore Products
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Verification Bar & Slide Indicators */}
        <div className="flex flex-col items-start justify-between gap-4 pt-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2 sm:items-center">
            <img
              src={heroShieldIcon}
              alt=""
              width={18.33}
              height={17.5}
              aria-hidden="true"
              className="mt-0.5 shrink-0 sm:mt-0"
            />
            <p className="font-[var(--font-body)] text-[13px] leading-[20px] text-[var(--color-on-dark)] sm:text-[14px] sm:leading-[22px]">
              Registered Ugandan company · Inc. No. 96353 · Supplying energy, construction
              and public-sector organisations
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Hero slide selector"
            className="flex items-center gap-1.5 self-end sm:self-auto"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${index + 1}: ${slide.badge}`}
                  onClick={() => setActiveSlide(index)}
                  className={`h-2 rounded-[12px] transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-8 bg-[var(--color-accent-light)]'
                      : 'w-2 bg-[rgba(227,231,252,0.4)] hover:bg-[rgba(227,231,252,0.7)]'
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
