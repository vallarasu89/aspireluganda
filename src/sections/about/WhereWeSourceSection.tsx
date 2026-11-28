import sourcingArrowIcon from '../../assets/icons/about/sourcing-arrow.svg';
import sourcingCorridorsIcon from '../../assets/icons/about/sourcing-corridors.svg';
import sourcingGlobeIcon from '../../assets/icons/about/sourcing-globe.svg';
import sourcingPinIcon from '../../assets/icons/about/sourcing-pin.svg';
import sourcingRoutesMapIcon from '../../assets/icons/about/sourcing-routes-map.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import {
  SOURCING_CORRIDORS,
  SOURCING_NODE_CALLOUTS,
  SOURCING_STATS,
} from '../../constants/aboutData';

export function WhereWeSourceSection() {
  return (
    <section
      id="sourcing"
      aria-labelledby="sourcing-heading"
      className="bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Column */}
          <FadeInView className="flex flex-col gap-4 lg:col-span-5">
            <p className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
              SUPPLY CHAIN LOGISTICS
            </p>
            <h2
              id="sourcing-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Sourced from trusted manufacturers worldwide
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)]">
              Procurement failures in Africa frequently stem from intermediary delays and
              gray-market equipment. Aspirel bypasses speculative traders by holding direct
              relationships with primary manufacturers across the globe.
            </p>

            <div className="flex flex-col gap-2 pt-1">
              {SOURCING_CORRIDORS.map((corridor) => (
                <div
                  key={corridor.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-[4px] bg-[var(--color-surface)] p-2 shadow-[var(--shadow-xs)]"
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={sourcingGlobeIcon}
                      alt=""
                      width={16.67}
                      height={16.67}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                    <span className="font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-ink-dark)]">
                      {corridor.region}
                    </span>
                  </div>
                  <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    {corridor.specialty}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href="#team"
                className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[16px] font-semibold leading-[24px] tracking-[0.16px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
              >
                <span>Meet our partners</span>
                <img
                  src={sourcingArrowIcon}
                  alt=""
                  width={12}
                  height={12}
                  aria-hidden="true"
                  className="shrink-0"
                />
              </a>
            </div>
          </FadeInView>

          {/* Right Map Visualization */}
          <FadeInView delay={0.1} className="lg:col-span-7">
            <div className="flex flex-col gap-4 overflow-hidden rounded-[8px] bg-[var(--color-primary)] p-6 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <img
                    src={sourcingCorridorsIcon}
                    alt=""
                    width={24}
                    height={23}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-white)]">
                    Global Inbound Corridors to Kampala
                  </h3>
                </div>
                <span className="rounded-[2px] bg-white/20 px-2 py-0.5 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-on-dark)]">
                  Live Logistics Network
                </span>
              </div>

              {/* SVG Trade Route Visualization */}
              <div className="relative flex min-h-[288px] flex-col justify-between overflow-hidden rounded-[4px] bg-[rgba(46,63,158,0.4)] p-4">
                <img
                  src={sourcingRoutesMapIcon}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 size-full object-cover"
                />

                <div className="relative z-10 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {SOURCING_NODE_CALLOUTS.map((node) => (
                    <div
                      key={node.id}
                      className="rounded-[2px] bg-[rgba(17,37,135,0.9)] px-2 py-1 shadow-[var(--shadow-sm)]"
                    >
                      <p className="font-[var(--font-body)] text-[13px] leading-[18px] text-[var(--color-on-dark)] sm:text-[14px] sm:leading-[22px]">
                        {node.line1}
                      </p>
                      <p className="font-[var(--font-body)] text-[13px] leading-[18px] text-[var(--color-on-dark)] sm:text-[14px] sm:leading-[22px]">
                        {node.line2}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="relative z-10 mt-24 flex justify-center sm:mt-36">
                  <div className="inline-flex items-center gap-1.5 rounded-[12px] bg-[var(--color-accent-light)] px-4 py-1 shadow-[var(--shadow-cta)]">
                    <img
                      src={sourcingPinIcon}
                      alt=""
                      width={12}
                      height={15}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                    <span className="text-center font-[var(--font-body)] text-[13px] font-bold leading-[20px] text-[var(--color-accent-text)] sm:text-[16px] sm:leading-[24px]">
                      Kampala HQ Logistics Depot (Plot 19, Kyambogo View Rd, Ntinda)
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom 3 Metrics */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {SOURCING_STATS.map((stat) => (
                  <div
                    key={stat.id}
                    className="flex flex-col items-center rounded-[2px] bg-white/10 p-2 text-center"
                  >
                    <span className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-accent-light)]">
                      {stat.value}
                    </span>
                    <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
