import { Link } from 'react-router-dom';
import swCheckCircleIcon from '../../assets/icons/technology/sw-check-circle.svg';
import swChevronRightIcon from '../../assets/icons/technology/sw-chevron-right.svg';
import autodeskBannerCubeIcon from '../../assets/icons/technology/autodesk-banner-cube.svg';
import autodeskBannerArrowIcon from '../../assets/icons/technology/autodesk-banner-arrow.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { DESIGN_SOFTWARE_ITEMS } from '../../constants/technologyData';

export function DesignSoftwareSection() {
  return (
    <section
      id="design-software"
      aria-labelledby="design-software-heading"
      className="scroll-mt-36 bg-[var(--color-background)] pb-14 pt-16 lg:pb-14 lg:pt-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8">
        {/* Section Header */}
        <FadeInView className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-1">
            <p className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-electric)]">
              AEC &amp; STRUCTURAL SUITE
            </p>
            <h2
              id="design-software-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Archicad, SketchUp and professional design software
            </h2>
          </div>

          <p className="max-w-[448px] font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Legitimate, subscription &amp; perpetual licensing with local installation, activation,
            and support across Uganda.
          </p>
        </FadeInView>

        {/* 6-Card Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DESIGN_SOFTWARE_ITEMS.map((item, index) => (
            <FadeInView key={item.id} delay={index * 0.04} className="flex">
              <article className="flex w-full flex-col justify-between overflow-hidden rounded-[8px] bg-[var(--color-surface)] shadow-[var(--shadow-xs)] transition-shadow duration-200 hover:shadow-[var(--shadow-md)]">
                <div className="flex flex-1 flex-col gap-1 p-6">
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`flex size-[32px] shrink-0 items-center justify-center rounded-[4px] border p-[5px] ${item.iconBgClasses}`}
                      >
                        <img
                          src={item.icon}
                          alt=""
                          width={22}
                          height={22}
                          aria-hidden="true"
                          className="size-full object-contain"
                        />
                      </span>
                      <span className="rounded-[2px] bg-[var(--color-on-dark)] px-2 py-1 font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.3px] text-[var(--color-primary)]">
                        {item.categoryLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <span
                        className={`rounded-[2px] border px-2 py-0.5 font-[var(--font-body)] text-[11px] font-bold leading-[16.5px] ${item.badgeClasses}`}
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
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="pt-3 font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-ink-dark)]">
                    {item.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
                    {item.description}
                  </p>

                  {/* Features List */}
                  <ul className="flex flex-col gap-1 pt-3">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-1.5">
                        <img
                          src={swCheckCircleIcon}
                          alt=""
                          width={13.33}
                          height={13.33}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                        <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-body)]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between bg-[var(--color-surface-alt)] px-6 py-4">
                  <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                    {item.licenseType}
                  </span>
                  <a
                    href="#tech-quote"
                    className="inline-flex items-center gap-1 font-[var(--font-body)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
                  >
                    <span>{item.ctaLabel}</span>
                    <img
                      src={swChevronRightIcon}
                      alt=""
                      width={4.93}
                      height={8}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                  </a>
                </div>
              </article>
            </FadeInView>
          ))}
        </div>

        {/* Highlight Autodesk Banner */}
        <FadeInView className="flex flex-col items-start justify-between gap-6 rounded-[8px] bg-[var(--color-surface-tint)] p-6 shadow-[var(--shadow-xs)] lg:flex-row lg:items-center">
          <div className="flex items-start gap-4 sm:items-center">
            <div className="flex size-[48px] shrink-0 items-center justify-center rounded-[8px] bg-[var(--color-primary)]">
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
              <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-ink-dark)]">
                Looking for AutoCAD, Revit, Civil 3D or Navisworks?
              </h3>
              <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                Aspirel is an authorized provider of legitimate Autodesk commercial subscriptions,
                multi-seat licenses, and AEC collections.
              </p>
            </div>
          </div>

          <Link
            to="/autodesk-software"
            className="inline-flex h-[48px] shrink-0 items-center justify-center gap-1.5 rounded-[8px] bg-[var(--color-primary)] px-6 font-[var(--font-body)] text-[16px] font-semibold leading-[24px] tracking-[0.16px] text-[var(--color-white)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            <span>Explore Autodesk Software</span>
            <img
              src={autodeskBannerArrowIcon}
              alt=""
              width={12}
              height={12}
              aria-hidden="true"
              className="shrink-0"
            />
          </Link>
        </FadeInView>
      </div>
    </section>
  );
}
