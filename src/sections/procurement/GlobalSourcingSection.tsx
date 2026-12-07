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
import { WORLD_COORDS, WORLD_LAND_PATH } from '../../constants/worldMapData';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { PROCUREMENT_SOURCING_HUBS } from '../../constants/procurementData';

export function GlobalSourcingSection() {
  return (
    <section
      id="sourcing"
      aria-labelledby="sourcing-heading"
      className="scroll-mt-36 bg-[var(--color-surface-alt)] py-6 lg:py-8"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[720px] flex-col items-center gap-2 text-center">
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
        </FadeInView>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Corridor Highlights */}
          <FadeInView className="flex flex-col gap-5 lg:col-span-6">

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PROCUREMENT_SOURCING_HUBS.map((hub) => (
              <div
                key={hub.id}
                className="group relative flex h-full flex-col gap-2 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#112587]/40 hover:shadow-md"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 group-hover:scale-x-100"
                />
                <div className="flex items-center gap-2.5">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#eef1fb]">
                    <img
                      src={hub.icon}
                      alt=""
                      width={hub.iconWidth}
                      height={hub.iconHeight}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-[16px] font-bold leading-[22px] text-[var(--color-ink-dark)] transition-colors group-hover:text-[#112587]">
                    {hub.region}
                  </h3>
                </div>
                <p className="font-[var(--font-body)] text-[13.5px] leading-[21px] text-[var(--color-muted)]">
                  {hub.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-[#112587]/20 bg-[#eef1fb] p-4">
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
        <FadeInView delay={0.1} className="lg:col-span-6">
          <div className="flex flex-col gap-6 rounded-[16px] bg-[var(--color-primary)] p-8 text-[var(--color-white)] shadow-[var(--shadow-md)]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-on-dark)]">
                LOGISTICS FOOTPRINT
              </span>
              <span className="rounded-[2px] bg-[var(--color-accent)] px-1.5 py-1 font-[var(--font-body)] text-[12px] font-bold leading-[16px] tracking-[0.48px] text-[var(--color-accent-text)]">
                Active SLA 99.4%
              </span>
            </div>

            {/* Natural Earth World Map Visualizer */}
            <div className="rounded-[12px] bg-[#0f172a] p-3">
              <svg
                viewBox="40 28 810 330"
                role="img"
                aria-label="World map showing inbound freight corridors from USA, UK, India, and China to Kampala, Uganda"
                className="h-auto w-full"
              >
                <defs>
                  <radialGradient id="procurementKampalaGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(232,194,101,0.45)" />
                    <stop offset="100%" stopColor="rgba(232,194,101,0)" />
                  </radialGradient>
                </defs>

                <path
                  d={WORLD_LAND_PATH}
                  fill="#1b2b52"
                  stroke="#324c85"
                  strokeWidth={0.9}
                  strokeLinejoin="round"
                />

                <circle
                  cx={WORLD_COORDS.kampala.x}
                  cy={WORLD_COORDS.kampala.y}
                  r={55}
                  fill="url(#procurementKampalaGlow)"
                />

                {[
                  { ...WORLD_COORDS.usa, label: 'USA' },
                  { ...WORLD_COORDS.uk, label: 'UK / EU' },
                  { ...WORLD_COORDS.india, label: 'India' },
                  { ...WORLD_COORDS.china, label: 'China' },
                ].map((origin) => {
                  const mx = (origin.x + WORLD_COORDS.kampala.x) / 2;
                  const my =
                    Math.min(origin.y, WORLD_COORDS.kampala.y) -
                    Math.abs(origin.x - WORLD_COORDS.kampala.x) * 0.16;
                  const d = `M ${origin.x} ${origin.y} Q ${mx} ${my} ${WORLD_COORDS.kampala.x} ${WORLD_COORDS.kampala.y}`;
                  return (
                    <g key={origin.label}>
                      <path
                        d={d}
                        fill="none"
                        stroke="rgba(232,194,101,0.65)"
                        strokeWidth={1.6}
                        strokeDasharray="4 4"
                      />
                      <circle cx={origin.x} cy={origin.y} r={5} fill="#93c5fd" />
                      <text
                        x={origin.x}
                        y={origin.y - 10}
                        textAnchor="middle"
                        fill="#e2e8f0"
                        fontSize="12"
                        fontWeight="600"
                      >
                        {origin.label}
                      </text>
                    </g>
                  );
                })}

                <circle cx={WORLD_COORDS.kampala.x} cy={WORLD_COORDS.kampala.y} r={7} fill="#e8c265" />
                <text
                  x={WORLD_COORDS.kampala.x}
                  y={WORLD_COORDS.kampala.y + 18}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="13"
                  fontWeight="700"
                >
                  Kampala HQ
                </text>
              </svg>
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
      </div>
    </section>
  );
}
