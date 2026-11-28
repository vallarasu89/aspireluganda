import hubContractInfoIcon from '../../assets/icons/procurement/hub-contract-info.svg';
import mapDotChinaIcon from '../../assets/icons/procurement/map-dot-china.svg';
import mapDotIndiaIcon from '../../assets/icons/procurement/map-dot-india.svg';
import mapDotUkIcon from '../../assets/icons/procurement/map-dot-uk.svg';
import mapDotUsaIcon from '../../assets/icons/procurement/map-dot-usa.svg';
import mapHqInnerIcon from '../../assets/icons/procurement/map-hq-inner.svg';
import mapHqOuterIcon from '../../assets/icons/procurement/map-hq-outer.svg';
import mapRouteChinaIcon from '../../assets/icons/procurement/map-route-china.svg';
import mapRouteIndiaIcon from '../../assets/icons/procurement/map-route-india.svg';
import mapRouteUkIcon from '../../assets/icons/procurement/map-route-uk.svg';
import mapRouteUsaIcon from '../../assets/icons/procurement/map-route-usa.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { PROCUREMENT_SOURCING_HUBS } from '../../constants/procurementData';

export function GlobalSourcingSection() {
  return (
    <section
      id="sourcing"
      aria-labelledby="sourcing-heading"
      className="scroll-mt-36 bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Column: Narratives & Corridor Highlights */}
        <FadeInView className="flex flex-col gap-6 lg:col-span-7">
          <div className="flex flex-col gap-2">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
              STRATEGIC TRADE LANES
            </p>
            <h2
              id="sourcing-heading"
              className="font-[var(--font-heading)] text-[28px] font-semibold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Global Sourcing, Local Accountability
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)] sm:text-[17px] sm:leading-[28px]">
              We eliminate intermediaries by directly tapping original manufacturers and bonded
              distributors across five primary international freight corridors.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PROCUREMENT_SOURCING_HUBS.map((hub) => (
              <div
                key={hub.id}
                className="flex flex-col gap-2 rounded-[8px] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-xs)]"
              >
                <div className="flex items-center gap-2">
                  <img
                    src={hub.icon}
                    alt=""
                    width={hub.iconWidth}
                    height={hub.iconHeight}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                    {hub.region}
                  </h3>
                </div>
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  {hub.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-4 rounded-[8px] bg-[var(--color-on-dark)] p-4">
            <img
              src={hubContractInfoIcon}
              alt=""
              width={16}
              height={22}
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />
            <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-ink-dark)]">
              <strong className="font-semibold text-[var(--color-primary)]">
                Single Point of Local Contract:
              </strong>{' '}
              While materials span overseas origins, your organization contracts with Aspirel Uganda
              Limited under Ugandan jurisdiction, backed by local bank guarantees and on-site
              dispute resolution.
            </p>
          </div>
        </FadeInView>

        {/* Right Column: Visual Sourcing Metric Card & Hub Visualizer */}
        <FadeInView delay={0.1} className="lg:col-span-5">
          <div className="flex flex-col gap-6 rounded-[16px] bg-[var(--color-primary)] p-8 text-[var(--color-white)] shadow-[var(--shadow-md)]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-on-dark)]">
                LOGISTICS FOOTPRINT
              </span>
              <span className="rounded-[2px] bg-[var(--color-accent)] px-1.5 py-1 font-[var(--font-body)] text-[12px] font-bold leading-[16px] tracking-[0.48px] text-[var(--color-accent-text)]">
                Active SLA 99.4%
              </span>
            </div>

            {/* Compact Vector Visualizer */}
            <div className="rounded-[8px] bg-[var(--color-secondary)] p-4">
              <div className="relative h-[144px] w-full overflow-hidden">
                <img
                  src={mapRouteUsaIcon}
                  alt=""
                  aria-hidden="true"
                  className="absolute bottom-1/2 left-[10%] right-1/2 top-[22.45%] h-[27.55%] w-[40%]"
                />
                <img
                  src={mapRouteUkIcon}
                  alt=""
                  aria-hidden="true"
                  className="absolute bottom-[22.45%] left-[30%] right-1/2 top-1/2 h-[27.55%] w-[20%]"
                />
                <img
                  src={mapRouteChinaIcon}
                  alt=""
                  aria-hidden="true"
                  className="absolute bottom-1/2 left-1/2 right-[10%] top-[25.4%] h-[24.6%] w-[40%]"
                />
                <img
                  src={mapRouteIndiaIcon}
                  alt=""
                  aria-hidden="true"
                  className="absolute bottom-[15.57%] left-1/2 right-1/4 top-1/2 h-[34.43%] w-[25%]"
                />
                <img
                  src={mapHqOuterIcon}
                  alt=""
                  aria-hidden="true"
                  className="absolute left-[46.5%] top-[40.36%] size-[28px]"
                />
                <img
                  src={mapHqInnerIcon}
                  alt=""
                  aria-hidden="true"
                  className="absolute left-[48.5%] top-[45.87%] size-[12px]"
                />
                <span className="absolute left-[50%] top-[63%] -translate-x-1/2 font-[var(--font-body)] text-[12px] font-bold text-[var(--color-white)]">
                  Kampala HQ
                </span>

                <img
                  src={mapDotUsaIcon}
                  alt=""
                  aria-hidden="true"
                  className="absolute left-[8.25%] top-[24.52%] size-[14px]"
                />
                <span className="absolute left-[10%] top-[12.75%] font-[var(--font-body)] text-[10px] text-[#bbc3ff]">
                  USA
                </span>

                <img
                  src={mapDotUkIcon}
                  alt=""
                  aria-hidden="true"
                  className="absolute left-[28.25%] top-[72.73%] size-[14px]"
                />
                <span className="absolute left-[30%] top-[83%] font-[var(--font-body)] text-[10px] text-[#bbc3ff]">
                  UK / EU
                </span>

                <img
                  src={mapDotChinaIcon}
                  alt=""
                  aria-hidden="true"
                  className="absolute right-[8.25%] top-[24.52%] size-[14px]"
                />
                <span className="absolute right-[10%] top-[12.75%] font-[var(--font-body)] text-[10px] text-[#bbc3ff]">
                  China
                </span>

                <img
                  src={mapDotIndiaIcon}
                  alt=""
                  aria-hidden="true"
                  className="absolute left-[73.25%] top-[79.61%] size-[14px]"
                />
                <span className="absolute left-[75%] top-[88.5%] font-[var(--font-body)] text-[10px] text-[#bbc3ff]">
                  India
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-1">
              <div className="flex flex-col">
                <span className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-accent-light)]">
                  14-21 Days
                </span>
                <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)]">
                  Air Freight Express
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-accent-light)]">
                  35-45 Days
                </span>
                <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-on-dark)]">
                  Mombasa Sea Corridor
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-secondary)] pt-3">
              <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-white)]">
                Incoterms: DDP, CIF, FOB, EXW
              </span>
              <span className="font-[var(--font-body)] text-[14px] font-semibold leading-[22px] text-[var(--color-accent-light)]">
                Customs Cleared
              </span>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
