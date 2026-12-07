import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import autodeskBannerCubeIcon from '../../assets/icons/technology/autodesk-banner-cube.svg';
import swCheckCircleIcon from '../../assets/icons/technology/sw-check-circle.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import ScrollStack, { ScrollStackItem } from '../../components/common/ScrollStack';
import { DESIGN_SOFTWARE_ITEMS } from '../../constants/technologyData';

export function DesignSoftwareSection() {
  return (
    <section
      id="design-software"
      aria-labelledby="design-software-heading"
      className="scroll-mt-36 border-b border-[#e5e7eb] bg-white py-8 lg:py-10"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-5 px-4 sm:px-8 lg:gap-6">
        {/* Centered Editorial Section Header */}
        <FadeInView className="flex flex-col items-center border-b border-[#e5e7eb] pb-5 text-center">
          <div className="mx-auto flex max-w-[720px] flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#112587]">
                AEC &amp; STRUCTURAL SUITE
              </p>
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            </div>
            <h2
              id="design-software-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[#161b2a] sm:text-[34px] lg:text-[40px]"
            >
              Archicad, SketchUp and professional design software
            </h2>
            <p className="font-[var(--font-body)] text-[14.5px] leading-[24px] text-[#4b5563] sm:text-[16px] sm:leading-[27px]">
              Legitimate, subscription &amp; perpetual licensing with local installation, activation,
              and support across Uganda.
            </p>
          </div>
        </FadeInView>

        {/* ScrollStack Card Deck (flat responsive cards on mobile <768px, stacked deck on md+) */}
        <ScrollStack
          useWindowScroll
          smoothScroll={false}
          stackMinWidth={768}
          stackPosition={128}
          itemDistance={44}
          itemStackDistance={16}
          itemScale={0.03}
          baseScale={0.86}
          dimAmount={0.12}
          holdDistance={56}
        >
          {DESIGN_SOFTWARE_ITEMS.map((item, index) => (
            <ScrollStackItem
              key={item.id}
              itemClassName="!p-0 !min-h-0 !rounded-[14px] border border-[#e5e7eb] !bg-white overflow-hidden hover:border-[#112587]/40"
            >
              <div className="h-[3px] w-full bg-[#112587]" aria-hidden="true" />

              <div className="grid grid-cols-1 gap-4 p-4 sm:gap-5 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-8 lg:p-7">
                {/* Left Identity & Overview */}
                <div className="flex flex-col gap-3 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex size-11 shrink-0 items-center justify-center rounded-[12px] border p-2 ${item.iconBgClasses}`}
                      >
                        <img
                          src={item.icon}
                          alt=""
                          width={24}
                          height={24}
                          aria-hidden="true"
                          className="size-full object-contain"
                        />
                      </span>
                      <div className="flex flex-col">
                        <span className="font-[var(--font-body)] text-[10.5px] font-bold uppercase leading-[14px] tracking-[1.1px] text-[#112587]">
                          {item.categoryLabel}
                        </span>
                        <h3 className="font-[var(--font-heading)] text-[20px] font-bold leading-[27px] text-[#161b2a] sm:text-[23px] sm:leading-[30px]">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-[var(--font-body)] text-[11px] font-bold leading-[16px] ${item.badgeClasses}`}
                      >
                        {item.badgeText}
                      </span>
                      <img
                        src={item.brandMark}
                        alt=""
                        width={item.brandMarkWidth}
                        height={item.brandMarkHeight}
                        aria-hidden="true"
                        className="shrink-0 object-contain"
                      />
                      <span className="ml-1 rounded-[4px] bg-[#eaedff] px-2 py-0.5 font-mono text-[11px] font-bold text-[#112587]">
                        0{index + 1}
                      </span>
                    </div>
                  </div>

                  <p className="font-[var(--font-body)] text-[14.5px] leading-[23px] text-[#4b5563] sm:text-[15.5px] sm:leading-[25px]">
                    {item.description}
                  </p>
                </div>

                {/* Right Capabilities & Action */}
                <div className="flex flex-col justify-between gap-4 border-t border-[#e5e7eb] pt-4 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                  <ul className="flex flex-col gap-2">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-[#e5e7eb]">
                          <img
                            src={swCheckCircleIcon}
                            alt=""
                            width={11}
                            height={11}
                            aria-hidden="true"
                            className="shrink-0"
                          />
                        </span>
                        <span className="font-[var(--font-body)] text-[13.5px] font-medium leading-[20px] text-[#161b2a] sm:text-[14px]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e5e7eb] pt-3.5">
                    <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] text-[#4b5563]">
                      {item.licenseType}
                    </span>

                    <a
                      href="#tech-quote"
                      className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] bg-[#112587] px-4 font-[var(--font-heading)] text-[13px] font-semibold text-white transition-colors hover:bg-[#0d1d6b] sm:w-auto"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>

        {/* Highlight Autodesk Banner */}
        <FadeInView className="flex flex-col items-start justify-between gap-4 rounded-[14px] border border-[#1e293b] border-t-[3px] border-t-[#e8c265] bg-[#0f172a] p-4 text-white shadow-[0_14px_34px_-14px_rgba(15,23,42,0.28)] sm:p-5 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4 sm:items-center">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-[#112587] ring-1 ring-white/20">
              <img
                src={autodeskBannerCubeIcon}
                alt=""
                width={17.33}
                height={17.33}
                aria-hidden="true"
                className="shrink-0"
              />
            </div>
            <div>
              <h3 className="font-[var(--font-heading)] text-[17px] font-bold leading-[24px] text-white sm:text-[19px] sm:leading-[26px]">
                Looking for AutoCAD, Revit, Civil 3D or Navisworks?
              </h3>
              <p className="mt-1 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#cbd5e1] sm:text-[14.5px] sm:leading-[22px]">
                Aspirel is an authorized provider of legitimate Autodesk commercial subscriptions,
                multi-seat licenses, and AEC collections.
              </p>
            </div>
          </div>

          <Link
            to="/autodesk-software"
            className="group inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[#e8c265] px-5 font-[var(--font-heading)] text-[14px] font-semibold text-[#161b2a] shadow-sm transition-colors hover:bg-[#dfb54d] sm:w-auto sm:px-6"
          >
            <span>Explore Autodesk Software</span>
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </FadeInView>
      </div>
    </section>
  );
}
