import { Link } from 'react-router-dom';
import { BadgeCheck, ClipboardList, DraftingCompass } from 'lucide-react';
import engineeringHeroBg from '../../assets/images/construction/engineering-hero-bg.jpg';
import { FadeInView } from '../../components/common/MotionPrimitives';

export function ConstructionHeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="construction-hero-heading"
      className="relative flex min-h-[440px] w-full items-center overflow-hidden bg-[#0e227d] text-white lg:min-h-[480px]"
    >
      {/* Background Engineer Photo & Overlays */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={engineeringHeroBg}
          alt=""
          width={1024}
          height={480}
          fetchPriority="high"
          className="absolute right-0 top-0 h-full w-full object-cover object-right sm:w-3/5 lg:w-1/2 opacity-90"
        />

        {/* Desktop Gradient: deep royal blue on left, smooth fade to transparent over engineer */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #0e227d 0%, #0e227d 40%, rgba(14, 34, 125, 0.95) 55%, rgba(14, 34, 125, 0.5) 75%, rgba(14, 34, 125, 0.1) 100%)',
          }}
        />

        {/* Mobile Vignette: ensures text readability on narrow viewports */}
        <div
          className="absolute inset-0 sm:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(14, 34, 125, 0.75) 0%, rgba(14, 34, 125, 0.95) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[var(--container-width)] px-4 py-10 sm:px-8 sm:py-14 lg:py-16">
        {/* Breadcrumb: Home > Industries > Engineering & Construction */}
        <nav aria-label="Breadcrumb" className="mb-3.5 sm:mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 font-[var(--font-body)] text-[13px] leading-[20px] sm:gap-2 sm:text-[14px] sm:leading-[22px]">
            <li>
              <Link
                to="/"
                className="text-[#c2d0fa] transition-colors hover:text-white"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#a2aefd]">
              &gt;
            </li>
            <li>
              <a
                href="/#industries"
                className="text-[#c2d0fa] transition-colors hover:text-white"
              >
                Industries
              </a>
            </li>
            <li aria-hidden="true" className="text-[#a2aefd]">
              &gt;
            </li>
            <li aria-current="page" className="font-medium text-white">
              Engineering &amp; Construction
            </li>
          </ol>
        </nav>

        <FadeInView className="flex max-w-[800px] flex-col items-start gap-3 sm:gap-4">
          {/* Eyebrow Badge: Uganda & East Africa Infrastructure Procurement */}
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 backdrop-blur-[6px]">
            <DraftingCompass className="size-3.5 shrink-0 text-[#a8b8ff]" />
            <span className="font-[var(--font-body)] text-[11px] font-semibold leading-[15px] tracking-[0.3px] text-[#a8b8ff] sm:text-[13px] sm:leading-[16px]">
              Uganda &amp; East Africa Infrastructure Procurement
            </span>
          </div>

          {/* Heading (H1): Engineering & Construction */}
          <h1
            id="construction-hero-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.5px] text-white xs:text-[34px] xs:leading-[42px] sm:text-[44px] sm:leading-[52px] lg:text-[48px] lg:leading-[56px] lg:tracking-[-1px]"
          >
            Engineering &amp; Construction
          </h1>

          {/* Subtitle */}
          <p className="max-w-[740px] font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[#c2d0fa] sm:text-[16px] sm:leading-[26px] lg:text-[16.5px] lg:leading-[27px]">
            Civil and structural engineers, architects, contractors, consultancies and infrastructure
            project teams rely on Aspirel for Autodesk and CADGlobal software, Topcon surveying
            equipment, PPE and construction supplies such as road signage, bitumen, gabions and
            guardrails, with support from one partner.
          </p>

          {/* Action Buttons: Request a project quote & See our clients */}
          <div className="flex flex-wrap items-center gap-3 pt-2 sm:gap-4">
            <Link
              to="/contact#quotation-form-section"
              className="inline-flex h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[#e8c265] px-5 font-[var(--font-body)] text-[13.5px] font-bold text-[#251a00] shadow-sm transition-all hover:bg-[#ddb552] active:scale-[0.99] sm:h-[48px] sm:px-6 sm:text-[14px]"
            >
              <ClipboardList className="size-4 shrink-0 text-[#251a00]" />
              <span>Request a project quote</span>
            </Link>

            <a
              href="/#clients"
              className="inline-flex h-[44px] items-center justify-center gap-2 rounded-[8px] border border-white/25 bg-white/10 px-5 font-[var(--font-body)] text-[13.5px] font-medium text-white backdrop-blur-[8px] transition-all hover:bg-white/15 active:scale-[0.99] sm:h-[48px] sm:px-6 sm:text-[14px]"
            >
              <BadgeCheck className="size-4 shrink-0 text-white" />
              <span>See our clients</span>
            </a>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
