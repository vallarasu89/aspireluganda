import {
  Building2,
  Compass,
  Cpu,
  Droplets,
  Factory,
  Flame,
  Hammer,
  HardHat,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  Route,
  Shield,
  Sun,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { FadeInView } from '../../components/common/MotionPrimitives';

type ClientCategory =
  | 'all'
  | 'energy'
  | 'construction'
  | 'consulting'
  | 'public';

interface ClientRecord {
  id: string;
  name: string;
  tag: string;
  role: string;
  category: Exclude<ClientCategory, 'all'>;
  icon: typeof Building2;
}

const FILTER_TABS: { id: ClientCategory; label: string }[] = [
  { id: 'all', label: 'All (18)' },
  { id: 'energy', label: 'Energy & Utilities' },
  { id: 'construction', label: 'Construction & Works' },
  { id: 'consulting', label: 'Consulting & Design' },
  { id: 'public', label: 'Public Institutions' },
];

const ALL_CLIENTS: ClientRecord[] = [
  {
    id: 'fbw',
    name: 'FBW Group',
    tag: 'ENGINEERING & ARCHITECTURE',
    role: 'Consultancy',
    category: 'consulting',
    icon: Compass,
  },
  {
    id: 'bujagali',
    name: 'Bujagali Energy Ltd',
    tag: 'HYDROELECTRIC POWER',
    role: 'Power Generation',
    category: 'energy',
    icon: Droplets,
  },
  {
    id: 'uci',
    name: 'Uganda Cancer Institute',
    tag: 'PUBLIC HEALTH & RESEARCH',
    role: 'National Institute',
    category: 'public',
    icon: HeartPulse,
  },
  {
    id: 'southgate',
    name: 'Southgate Consulting Ltd',
    tag: 'PROJECT MANAGEMENT',
    role: 'Civil Engineering',
    category: 'consulting',
    icon: Layers,
  },
  {
    id: 'polat-yol',
    name: 'Polat Yol Yapi Sanayi',
    tag: 'HIGHWAY CONTRACTOR',
    role: 'International Works',
    category: 'construction',
    icon: Route,
  },
  {
    id: 'uganda-baati',
    name: 'Uganda Baati Ltd',
    tag: 'INDUSTRIAL STEEL',
    role: 'Roofing & Materials',
    category: 'construction',
    icon: Factory,
  },
  {
    id: 'uetcl',
    name: 'UETCL',
    tag: 'NATIONAL GRID UTILITY',
    role: 'Electricity Transmission',
    category: 'energy',
    icon: Zap,
  },
  {
    id: 'uedcl',
    name: 'UEDCL',
    tag: 'POWER DISTRIBUTION',
    role: 'Regional Distribution',
    category: 'energy',
    icon: Landmark,
  },
  {
    id: 'gauff',
    name: 'Gauff Consultants',
    tag: 'WATER & INFRASTRUCTURE',
    role: 'Consulting Engineers',
    category: 'consulting',
    icon: Building2,
  },
  {
    id: 'gulsan',
    name: 'Gulsan Insaat',
    tag: 'BRIDGE & CIVIL WORKS',
    role: 'Major Contractor',
    category: 'construction',
    icon: Hammer,
  },
  {
    id: 'upenergy',
    name: 'UpEnergy Uganda',
    tag: 'CLEAN ENERGY & CARBON',
    role: 'Off-Grid Solutions',
    category: 'energy',
    icon: Sun,
  },
  {
    id: 'emi',
    name: 'Engineering Ministries',
    tag: 'ARCHITECTURAL DESIGN',
    role: 'Non-Profit Engineering',
    category: 'consulting',
    icon: Compass,
  },
  {
    id: 'memd',
    name: 'Ministry of Energy (MEMD)',
    tag: 'GOVERNMENT MINISTRY',
    role: 'Mineral Development',
    category: 'public',
    icon: Flame,
  },
  {
    id: 'dott-services',
    name: 'Dott Services Limited',
    tag: 'CIVIL & ROAD WORKS',
    role: 'Engineering Contractor',
    category: 'construction',
    icon: HardHat,
  },
  {
    id: 'prome',
    name: 'Prome Consultants',
    tag: 'STRUCTURAL ENGINEERS',
    role: 'Consulting Civil Works',
    category: 'consulting',
    icon: Building2,
  },
  {
    id: 'nbrb',
    name: 'NBRB Uganda',
    tag: 'BUILDING REGULATOR',
    role: 'Statutory Authority',
    category: 'public',
    icon: Shield,
  },
  {
    id: 'nhcc',
    name: 'National Housing (NHCC)',
    tag: 'HOUSING DEVELOPER',
    role: 'Public Enterprise',
    category: 'public',
    icon: Home,
  },
  {
    id: 'edic',
    name: 'EDiC Uganda',
    tag: 'TECHNOLOGY & INNOVATION',
    role: 'Engineering Centre',
    category: 'public',
    icon: Cpu,
  },
];

export function ClientsPortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<ClientCategory>('all');

  const visibleClients =
    activeCategory === 'all'
      ? ALL_CLIENTS
      : ALL_CLIENTS.filter((client) => client.category === activeCategory);

  return (
    <section
      id="client-portfolio"
      aria-labelledby="clients-portfolio-heading"
      className="border-b border-[#e5e7eb] bg-[#f4f5fc] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <FadeInView className="max-w-[680px]">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                CLIENT PORTFOLIO
              </p>
            </div>
            <h2
              id="clients-portfolio-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
            >
              Organisations We Supply
            </h2>
            <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
              A unified roster of our corporate, public sector, and engineering clients across
              Uganda. Every client reflects our commitment to dependable sourcing and service
              excellence.
            </p>
          </FadeInView>

          <div
            role="tablist"
            aria-label="Filter clients by sector"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-full px-4 py-2 font-[var(--font-body)] text-[12px] font-semibold tracking-[0.02em] transition-all duration-200 ${
                    isActive
                      ? 'bg-[#112587] text-white shadow-xs'
                      : 'bg-[#eaedff] text-[#454652] hover:bg-[#dbe0ff]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {visibleClients.map((client, idx) => {
            const Icon = client.icon;
            return (
              <FadeInView key={client.id} delay={(idx % 6) * 0.03}>
                <article className="group flex h-full min-h-[212px] flex-col justify-between rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#112587]/35 hover:shadow-md">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#eaedff] text-[#112587] transition-colors duration-300 group-hover:bg-[#112587] group-hover:text-white">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 font-[var(--font-heading)] text-[15.5px] font-bold leading-[22px] text-[#161b2a]">
                      {client.name}
                    </h3>
                  </div>

                  <div className="mt-4 rounded-[6px] bg-[#f2f3ff] px-2.5 py-2">
                    <p className="font-[var(--font-body)] text-[10.5px] font-bold uppercase tracking-[0.04em] text-[#4c59a1]">
                      {client.tag}
                    </p>
                    <p className="mt-0.5 font-[var(--font-body)] text-[12px] text-[#555b6e]">
                      {client.role}
                    </p>
                  </div>
                </article>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
