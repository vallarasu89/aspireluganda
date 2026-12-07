import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import catDesign from '../../assets/icons/partners/cat-design.svg';
import catElectrical from '../../assets/icons/partners/cat-electrical.svg';
import catWater from '../../assets/icons/partners/cat-water.svg';
import catEngineering from '../../assets/icons/partners/cat-engineering.svg';
import catLogistics from '../../assets/icons/partners/cat-logistics.svg';
import { PARTNER_CATEGORIES } from '../../constants/partnersData';
import type { PartnerBrand, PartnerCategory, PartnerFilterTab } from '../../types/partners';
import { FadeInView } from '../../components/common/MotionPrimitives';

const CATEGORY_ICON_MAP: Record<PartnerCategory['iconKey'], string> = {
  design: catDesign,
  electrical: catElectrical,
  water: catWater,
  engineering: catEngineering,
  logistics: catLogistics,
};

const FILTER_TABS: Array<{ id: PartnerFilterTab; label: string }> = [
  { id: 'all', label: 'All Sectors' },
  { id: 'tier-1', label: 'Tier-1 Direct' },
  { id: 'warranted', label: 'Warranted' },
];

function PartnerBrandRow({ partner }: { partner: PartnerBrand }) {
  return (
    <Link
      to={partner.href}
      aria-label={`${partner.name} (${partner.country}) — ${partner.ctaLabel}`}
      className="group flex items-center gap-4 rounded-[16px] border border-[#e3e7f2] bg-white p-4.5 shadow-[0_2px_8px_rgba(17,37,135,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#112587]/40 hover:shadow-[0_12px_26px_rgba(17,37,135,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587] sm:p-5"
    >
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0f2178] to-[#2a42b3] font-['Poppins'] text-sm font-bold text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
        {partner.monogram}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="font-['Poppins'] text-[16px] font-bold leading-snug text-[#161b2a] transition-colors group-hover:text-[#112587]">
            {partner.name}
          </h4>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#f4f6fc] px-2 py-0.5 text-[10.5px] font-semibold text-[#454652] ring-1 ring-[#e4e8f5]">
            <MapPin className="size-2.5 text-[#112587]" aria-hidden="true" />
            {partner.country}
          </span>
        </div>

        <p className="mt-1 line-clamp-2 text-[13px] leading-[19px] text-[#555b6e]">
          {partner.description}
        </p>

        <div className="mt-2 flex items-center gap-3">
          {partner.badgeTone === 'green' ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#059669]">
              <CheckCircle2 className="size-3 shrink-0" aria-hidden="true" />
              {partner.badgeLabel}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#112587]">
              <ShieldCheck className="size-3 shrink-0 text-[#c79a2b]" aria-hidden="true" />
              {partner.badgeLabel === 'Browse Catalog' ? 'Authorized Supply' : partner.badgeLabel}
            </span>
          )}
        </div>
      </div>

      <span
        aria-hidden="true"
        className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#dce3f5] bg-[#f8f9fd] text-[#112587] transition-all duration-200 group-hover:border-[#112587] group-hover:bg-[#112587] group-hover:text-white"
      >
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export function PartnerDirectorySection() {
  const [activeFilter, setActiveFilter] = useState<PartnerFilterTab>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    let total = 0;
    for (const category of PARTNER_CATEGORIES) {
      const count = category.partners.filter((partner) => {
        if (activeFilter === 'tier-1') return Boolean(partner.isTier1);
        if (activeFilter === 'warranted') return Boolean(partner.isWarranted);
        return true;
      }).length;
      map[category.id] = count;
      total += count;
    }
    return { map, total };
  }, [activeFilter]);

  const visibleCategories = useMemo(() => {
    return PARTNER_CATEGORIES.filter(
      (category) => selectedCategory === 'all' || category.id === selectedCategory,
    )
      .map((category) => {
        const partners = category.partners.filter((partner) => {
          if (activeFilter === 'tier-1') return Boolean(partner.isTier1);
          if (activeFilter === 'warranted') return Boolean(partner.isWarranted);
          return true;
        });
        return { ...category, partners };
      })
      .filter((category) => category.partners.length > 0);
  }, [activeFilter, selectedCategory]);

  return (
    <section
      id="partner-directory"
      aria-labelledby="partner-directory-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fd] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[680px]">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
                <p className="text-xs font-bold tracking-[1.4px] text-[#112587] uppercase">
                  Authorized Alliances &amp; Distribution
                </p>
              </div>
              <h2
                id="partner-directory-heading"
                className="mt-2.5 font-['Poppins'] text-3xl font-bold tracking-tight text-[#161b2a] sm:text-[36px] sm:leading-[1.18]"
              >
                Manufacturers and suppliers we work with
              </h2>
              <p className="mt-3 text-base leading-[26px] text-[#555b6e]">
                We work directly with approved global OEMs and tier-1 distributors to guarantee
                manufacturer warranties, authentic batch testing certificates, and direct factory
                technical escalation.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter partner brands"
              className="inline-flex w-fit items-center gap-1 rounded-full border border-[#dce3f5] bg-white p-1.5 shadow-xs"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold tracking-[0.3px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587] ${
                      isActive
                        ? 'bg-[#112587] text-white shadow-xs'
                        : 'text-[#555b6e] hover:text-[#112587]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizontal Underline Sector Tabs */}
          <div className="mt-8 flex items-center gap-6 overflow-x-auto border-b border-[#dce3f5]">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`relative shrink-0 cursor-pointer pb-3 text-sm font-semibold transition-colors ${
                selectedCategory === 'all'
                  ? 'text-[#112587] after:absolute after:inset-x-0 after:bottom-0 after:h-[2.5px] after:bg-[#112587]'
                  : 'text-[#555b6e] hover:text-[#112587]'
              }`}
            >
              All Sectors ({categoryCounts.total})
            </button>
            {PARTNER_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              const count = categoryCounts.map[category.id] ?? 0;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative shrink-0 cursor-pointer pb-3 text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'text-[#112587] after:absolute after:inset-x-0 after:bottom-0 after:h-[2.5px] after:bg-[#112587]'
                      : 'text-[#555b6e] hover:text-[#112587]'
                  }`}
                >
                  {category.title} ({count})
                </button>
              );
            })}
          </div>
        </FadeInView>

        <div className="mt-10 space-y-10">
          {visibleCategories.map((category) => (
            <div key={category.id} className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#112587]">
                  <img
                    src={CATEGORY_ICON_MAP[category.iconKey]}
                    alt=""
                    aria-hidden="true"
                    className="h-4 w-4 object-contain"
                  />
                </div>
                <h3 className="font-['Poppins'] text-lg font-bold text-[#161b2a]">
                  {category.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {category.partners.map((partner) => (
                  <PartnerBrandRow key={partner.id} partner={partner} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
