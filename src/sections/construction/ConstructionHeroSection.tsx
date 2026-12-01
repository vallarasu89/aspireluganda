import { Link } from 'react-router-dom';
import { BadgeCheck, ClipboardList, DraftingCompass } from 'lucide-react';
import engineeringHeroBg from '../../assets/images/construction/engineering-hero-bg.jpg';
import { FadeInView } from '../../components/common/MotionPrimitives';

export function ConstructionHeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="construction-hero-heading"
      className="relative flex min-h-[380px] w-full items-center overflow-hidden bg-[#112587] text-white sm:min-h-[410px] lg:min-h-[430px]"
    >
      {/* Background Engineer Photo & Overlays */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={engineeringHeroBg}
          alt=""
          width={562}
          height={378}
          fetchPriority="high"
          className="absolute right-0 top-0 h-full w-full object-cover object-right sm:w-[72%] lg:w-[60%]"
        />

        {/* Desktop Gradient: solid deep royal blue on left, smooth fade exposing tablet, roller & engineer */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #112587 0%, #112587 40%, rgba(17, 37, 135, 0.94) 47%, rgba(17, 37, 135, 0.72) 55%, rgba(17, 37, 135, 0.35) 64%, rgba(17, 37, 135, 0.04) 76%, rgba(17, 37, 135, 0) 100%)',
          }}
        />

        {/* Mobile / Tablet Vignette: keeps hero copy legible over narrow photo crops */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(17, 37, 135, 0.76) 0%, rgba(17, 37, 135, 0.88) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 py-9 sm:px-6 sm:py-12 lg:px-8 lg:py-12">
        {/* Breadcrumb: Home > Industries > Engineering & Construction */}
        <nav aria-label="Breadcrumb" className="mb-3 sm:mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 font-[var(--font-body)] text-[12px] leading-[18px] sm:gap-2 sm:text-[13px] sm:leading-[20px]">
            <li>
              <Link
                to="/"
                className="text-[#c7d4fb] transition-colors hover:text-white"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#a8b8ff]">
              &gt;
            </li>
            <li>
              <a
                href="/#industries"
                className="text-[#c7d4fb] transition-colors hover:text-white"
              >
                Industries
              </a>
            </li>
            <li aria-hidden="true" className="text-[#a8b8ff]">
              &gt;
            </li>
            <li aria-current="page" className="font-medium text-white">
              Engineering &amp; Construction
            </li>
          </ol>
        </nav>

        <FadeInView className="flex max-w-[660px] flex-col items-start gap-3 sm:gap-3.5">
          {/* Eyebrow Badge: Uganda & East Africa Infrastructure Procurement */}
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 backdrop-blur-[6px] sm:px-3.5">
            <DraftingCompass className="size-3.5 shrink-0 text-[#e8eeff]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-medium leading-[16px] tracking-[0.2px] text-[#e8eeff] sm:text-[12.5px]">
              Uganda &amp; East Africa Infrastructure Procurement
            </span>
          </div>

          {/* Heading (H1): Engineering & Construction */}
          <h1
            id="construction-hero-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.5px] text-white sm:text-[38px] sm:leading-[46px] lg:text-[42px] lg:leading-[50px] lg:tracking-[-0.8px]"
          >
            Engineering &amp; Construction
          </h1>

          {/* Subtitle */}
          <p className="max-w-[590px] font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[#dbe4ff] sm:text-[14.5px] sm:leading-[23px] lg:text-[15px] lg:leading-[24px]">
            Civil and structural engineers, architects, contractors, consultancies and infrastructure
            project teams rely on Aspirel for Autodesk and CADGlobal software, Topcon surveying
            equipment, PPE and construction supplies such as road signage, bitumen, gabions and
            guardrails, with support from one partner.
          </p>

          {/* Action Buttons: Request a project quote & See our clients */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2 sm:gap-3.5 sm:pt-3">
            <Link
              to="/contact#quotation-form-section"
              className="inline-flex h-[42px] items-center justify-center gap-2 rounded-[6px] bg-[#e8c265] px-4 font-[var(--font-body)] text-[13px] font-semibold text-[#1c1500] shadow-sm transition-all hover:bg-[#ddb552] active:scale-[0.99] sm:h-[44px] sm:px-5 sm:text-[14px]"
            >
              <ClipboardList className="size-4 shrink-0 text-[#1c1500]" />
              <span>Request a project quote</span>
            </Link>

            <a
              href="#clients"
              className="inline-flex h-[42px] items-center justify-center gap-2 rounded-[6px] border border-white/15 bg-white/12 px-4 font-[var(--font-body)] text-[13px] font-semibold text-white backdrop-blur-[8px] transition-all hover:bg-white/20 active:scale-[0.99] sm:h-[44px] sm:px-5 sm:text-[14px]"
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
