import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Globe2, MapPin } from 'lucide-react';
import { useState } from 'react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SOURCING_CORRIDORS, SOURCING_STATS } from '../../constants/aboutData';
import { WORLD_COORDS, WORLD_LAND_PATH } from '../../constants/worldMapData';

const MAP_ORIGINS = [
  {
    id: 'usa',
    label: 'USA',
    sub: 'CAD / Autodesk',
    x: WORLD_COORDS.usa.x,
    y: WORLD_COORDS.usa.y,
    corridorIndex: 0,
    dx: 0,
    dy: -24,
    anchor: 'middle' as const,
  },
  {
    id: 'uk',
    label: 'UK',
    sub: 'Tech & Standards',
    x: WORLD_COORDS.uk.x,
    y: WORLD_COORDS.uk.y,
    corridorIndex: 0,
    dx: -14,
    dy: -18,
    anchor: 'end' as const,
  },
  {
    id: 'netherlands',
    label: 'Netherlands',
    sub: 'Marine & Supply',
    x: WORLD_COORDS.netherlands.x,
    y: WORLD_COORDS.netherlands.y,
    corridorIndex: 1,
    dx: 14,
    dy: -18,
    anchor: 'start' as const,
  },
  {
    id: 'india',
    label: 'India',
    sub: 'Industrial & Tools',
    x: WORLD_COORDS.india.x,
    y: WORLD_COORDS.india.y,
    corridorIndex: 2,
    dx: 4,
    dy: 20,
    anchor: 'middle' as const,
  },
  {
    id: 'china',
    label: 'China',
    sub: 'PPE & Electrical',
    x: WORLD_COORDS.china.x,
    y: WORLD_COORDS.china.y,
    corridorIndex: 2,
    dx: 10,
    dy: -20,
    anchor: 'start' as const,
  },
];

function buildArcPath(x1: number, y1: number, x2: number, y2: number): string {
  const cx = (x1 + x2) / 2;
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const cy = Math.min(y1, y2) - dist * 0.24;
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}

export function WhereWeSourceSection() {
  const [activeCorridor, setActiveCorridor] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="sourcing"
      aria-labelledby="sourcing-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb]/85 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <FadeInView className="flex flex-col gap-4 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                SUPPLY CHAIN LOGISTICS
              </p>
            </div>
            <h2
              id="sourcing-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[34px] lg:text-[36px]"
            >
              Sourced from trusted manufacturers worldwide
            </h2>
            <p className="font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#4b5563]">
              Procurement failures in Africa frequently stem from intermediary delays and
              gray-market equipment. Aspirel bypasses speculative traders by holding direct
              relationships with primary manufacturers across the globe.
            </p>

            {/* Interactive Corridor Rows */}
            <div className="flex flex-col gap-2.5 pt-2">
              {SOURCING_CORRIDORS.map((corridor, idx) => {
                const isActive = activeCorridor === idx;
                return (
                  <motion.div
                    key={corridor.id}
                    onMouseEnter={() => setActiveCorridor(idx)}
                    onMouseLeave={() => setActiveCorridor(null)}
                    whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className={`group flex cursor-default items-center justify-between gap-3 rounded-[10px] border px-4 py-3.5 transition-colors duration-200 ${isActive
                      ? 'border-[#112587] bg-white shadow-xs'
                      : 'border-[#e5e7eb] bg-[#f8f9fb] hover:border-[#112587]/40 hover:bg-white'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex size-7 shrink-0 items-center justify-center rounded-[6px] font-[var(--font-heading)] text-[12px] font-bold transition-colors ${isActive
                          ? 'bg-[#112587] text-white'
                          : 'bg-white text-[#112587] ring-1 ring-[#e5e7eb]'
                          }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="font-[var(--font-heading)] text-[14px] font-bold text-[#161b2a]">
                        {corridor.region}
                      </span>
                    </div>
                    <span className="text-right font-[var(--font-body)] text-[13px] text-[#4b5563]">
                      {corridor.specialty}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-2">
              <a
                href="#team"
                className="inline-flex items-center gap-2 font-[var(--font-heading)] text-[14px] font-semibold text-[#112587] transition-opacity hover:opacity-80"
              >
                <span>Meet our partners</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </FadeInView>

          {/* Right Natural Earth Real World Map Panel */}
          <FadeInView delay={0.1} className="lg:col-span-7">
            <div className="flex flex-col overflow-hidden rounded-[12px] border border-[#1e293b] bg-[#0f172a] text-white shadow-[0_20px_50px_-20px_rgba(15,23,42,0.45)]">
              {/* Panel Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <Globe2 size={18} aria-hidden="true" className="text-[#e8c265]" />
                  <h3 className="font-[var(--font-heading)] text-[16px] font-semibold text-white sm:text-[17px]">
                    Global Inbound Corridors to Kampala
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#e8c265]/35 bg-[#e8c265]/10 px-3 py-1 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.8px] text-[#e8c265]">
                  <span className="relative flex size-2">
                    {!prefersReducedMotion && (
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#e8c265] opacity-75" />
                    )}
                    <span className="relative inline-flex size-2 rounded-full bg-[#e8c265]" />
                  </span>
                  Live Logistics Network
                </span>
              </div>

              {/* Natural Earth SVG Map */}
              <div className="relative px-3 pt-4 pb-4 sm:px-5">
                <svg
                  viewBox="40 28 810 330"
                  role="img"
                  aria-label="World map showing inbound freight corridors from USA, UK, Netherlands, India, and China to Kampala, Uganda"
                  className="h-auto w-full"
                >
                  <defs>
                    <radialGradient id="kampalaGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="rgba(232,194,101,0.38)" />
                      <stop offset="100%" stopColor="rgba(232,194,101,0)" />
                    </radialGradient>
                  </defs>

                  {/* Real Natural Earth 110m Continents */}
                  <path
                    d={WORLD_LAND_PATH}
                    fill="#1b2b52"
                    stroke="#324c85"
                    strokeWidth={0.9}
                    strokeLinejoin="round"
                  />

                  {/* Subtle Kampala Focal Glow */}
                  <circle
                    cx={WORLD_COORDS.kampala.x}
                    cy={WORLD_COORDS.kampala.y}
                    r={65}
                    fill="url(#kampalaGlow)"
                  />

                  {/* Animated Great-Circle Inbound Arcs */}
                  {MAP_ORIGINS.map((origin, idx) => {
                    const d = buildArcPath(
                      origin.x,
                      origin.y,
                      WORLD_COORDS.kampala.x,
                      WORLD_COORDS.kampala.y,
                    );
                    const isHighlighted =
                      activeCorridor === null || activeCorridor === origin.corridorIndex;

                    return (
                      <g key={origin.id}>
                        <path
                          d={d}
                          fill="none"
                          stroke={
                            isHighlighted ? 'rgba(232,194,101,0.28)' : 'rgba(148,163,184,0.12)'
                          }
                          strokeWidth={isHighlighted ? 1.8 : 1}
                        />
                        <motion.path
                          d={d}
                          fill="none"
                          stroke={isHighlighted ? '#e8c265' : '#64748b'}
                          strokeWidth={isHighlighted ? 2.2 : 1}
                          strokeDasharray="5 7"
                          strokeLinecap="round"
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : { strokeDashoffset: [0, -48] }
                          }
                          transition={{
                            duration: 2.2 + idx * 0.25,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                        />
                      </g>
                    );
                  })}

                  {/* Origin Hub Pins & Labels */}
                  {MAP_ORIGINS.map((origin) => {
                    const isHighlighted =
                      activeCorridor === null || activeCorridor === origin.corridorIndex;

                    return (
                      <g
                        key={`pin-${origin.id}`}
                        className="cursor-pointer"
                        onMouseEnter={() => setActiveCorridor(origin.corridorIndex)}
                        onMouseLeave={() => setActiveCorridor(null)}
                        opacity={isHighlighted ? 1 : 0.38}
                      >
                        <circle
                          cx={origin.x}
                          cy={origin.y}
                          r={4.5}
                          fill="#e8c265"
                          stroke="#0f172a"
                          strokeWidth={1.5}
                        />
                        <text
                          x={origin.x + origin.dx}
                          y={origin.y + origin.dy}
                          textAnchor={origin.anchor}
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth={3.2}
                          paintOrder="stroke"
                          fontSize="11.5"
                          fontWeight="700"
                          fontFamily="sans-serif"
                        >
                          {origin.label}
                        </text>
                        <text
                          x={origin.x + origin.dx}
                          y={origin.y + origin.dy + 12}
                          textAnchor={origin.anchor}
                          fill="#cbd5e1"
                          stroke="#0f172a"
                          strokeWidth={2.5}
                          paintOrder="stroke"
                          fontSize="9"
                          fontFamily="sans-serif"
                        >
                          {origin.sub}
                        </text>
                      </g>
                    );
                  })}

                  {/* Kampala, Uganda Destination Beacon */}
                  <g>
                    {!prefersReducedMotion && (
                      <motion.circle
                        cx={WORLD_COORDS.kampala.x}
                        cy={WORLD_COORDS.kampala.y}
                        r={8}
                        fill="none"
                        stroke="#e8c265"
                        strokeWidth={1.8}
                        animate={{ r: [7, 22], opacity: [0.9, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                      />
                    )}
                    <circle
                      cx={WORLD_COORDS.kampala.x}
                      cy={WORLD_COORDS.kampala.y}
                      r={6.5}
                      fill="#e8c265"
                      stroke="#0f172a"
                      strokeWidth={2}
                    />
                    <circle
                      cx={WORLD_COORDS.kampala.x}
                      cy={WORLD_COORDS.kampala.y}
                      r={2.4}
                      fill="#0f172a"
                    />
                    <text
                      x={WORLD_COORDS.kampala.x + 12}
                      y={WORLD_COORDS.kampala.y + 4}
                      fill="#e8c265"
                      stroke="#0f172a"
                      strokeWidth={3.2}
                      paintOrder="stroke"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="sans-serif"
                    >
                      Kampala HQ
                    </text>
                  </g>
                </svg>

                {/* Kampala HQ Address Bar */}
                <div className="mt-2 flex justify-center">
                  <div className="inline-flex items-center gap-2 rounded-[6px] bg-[#e8c265] px-4 py-1.5 shadow-sm">
                    <MapPin size={14} aria-hidden="true" className="shrink-0 text-[#0f172a]" />
                    <span className="text-center font-[var(--font-heading)] text-[12.5px] font-bold text-[#0f172a] sm:text-[13.5px]">
                      Kampala HQ Logistics Depot (Plot 19, Kyambogo View Rd, Ntinda)
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom 3 Metrics Hairline Bar */}
              <div className="grid grid-cols-1 divide-y divide-white/10 border-t border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {SOURCING_STATS.map((stat) => (
                  <div key={stat.id} className="flex flex-col items-center px-4 py-4 text-center">
                    <span className="font-[var(--font-heading)] text-[18px] font-bold leading-[24px] text-[#e8c265]">
                      {stat.value}
                    </span>
                    <span className="mt-0.5 font-[var(--font-body)] text-[12.5px] text-[#cbd5e1]">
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
