import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import catDesign from '../../assets/icons/partners/cat-design.svg';
import catElectrical from '../../assets/icons/partners/cat-electrical.svg';
import catWater from '../../assets/icons/partners/cat-water.svg';
import catEngineering from '../../assets/icons/partners/cat-engineering.svg';
import catLogistics from '../../assets/icons/partners/cat-logistics.svg';
import pinLocation from '../../assets/icons/partners/pin-location.svg';
import checkGreen from '../../assets/icons/partners/check-green.svg';
import arrowNavy from '../../assets/icons/partners/arrow-navy.svg';
import arrowSm from '../../assets/icons/partners/arrow-sm.svg';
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

function PartnerBrandCard({
  partner,
  fullWidth = false,
}: {
  partner: PartnerBrand;
  fullWidth?: boolean;
}) {
  return (
    <Link
      to={partner.href}
      aria-label={`${partner.name} (${partner.country}) — ${partner.ctaLabel}`}
      className={`group flex h-full flex-col justify-between rounded-lg border border-[#e6e9f8] bg-white p-6 shadow-[0_1px_2px_rgba(17,37,135,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#112587]/35 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587] ${
        fullWidth ? 'w-full' : ''
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex items-center justify-center rounded-lg bg-[#eaedff] font-['Poppins'] text-base font-bold text-[#112587] shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)] transition-colors group-hover:bg-[#112587] group-hover:text-white ${
              partner.isFeatured ? 'h-14 w-14' : 'h-12 w-12'
            }`}
          >
            {partner.monogram}
          </div>

          <span className="inline-flex items-center gap-1 rounded-xl bg-[#f4f5fc] px-2.5 py-1 text-xs font-semibold tracking-wide text-[#454652]">
            {partner.isFeatured && (
              <img src={pinLocation} alt="" aria-hidden="true" className="h-3 w-3" />
            )}
            {partner.country}
          </span>
        </div>

        <h4 className="mt-3 font-['Poppins'] text-lg font-semibold leading-snug text-[#161b2a] transition-colors group-hover:text-[#112587]">
          {partner.name}
        </h4>

        <p className="mt-2 text-sm leading-[22px] text-[#555b6e]">{partner.description}</p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#f0f2fb] pt-4">
        {partner.badgeTone === 'green' ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#1e8e5a]">
            {partner.isFeatured && (
              <img src={checkGreen} alt="" aria-hidden="true" className="h-3.5 w-3.5" />
            )}
            {partner.badgeLabel}
          </span>
        ) : (
          <span className="text-xs font-semibold tracking-wide text-[#555b6e]">
            {partner.badgeLabel === 'Browse Catalog' ? 'Authorized Supply' : partner.badgeLabel}
          </span>
        )}

        <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#112587] transition-transform group-hover:translate-x-0.5">
          <span>{partner.ctaLabel}</span>
          <img
            src={partner.isFeatured ? arrowNavy : arrowSm}
            alt=""
            aria-hidden="true"
            className={partner.isFeatured ? 'h-2.5 w-2.5' : 'h-2.5 w-2.5'}
          />
        </span>
      </div>
    </Link>
  );
}

function CategoryHeader({
  category,
  showDivider = true,
}: {
  category: PartnerCategory;
  showDivider?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#2e3f9e]">
        <img
          src={CATEGORY_ICON_MAP[category.iconKey]}
          alt=""
          aria-hidden="true"
          className="h-4 w-4 object-contain"
        />
      </div>
      <h3 className="font-['Poppins'] text-lg font-semibold text-[#112587] sm:text-[22px]">
        {category.title}
      </h3>
      {showDivider && <div className="hidden h-1 flex-1 rounded-full bg-[#e3e7fc] sm:block" />}
    </div>
  );
}

export function PartnerDirectorySection() {
  const [activeFilter, setActiveFilter] = useState<PartnerFilterTab>('all');

  const filteredCategories = useMemo(() => {
    return PARTNER_CATEGORIES.map((category) => {
      const partners = category.partners.filter((partner) => {
        if (activeFilter === 'tier-1') return Boolean(partner.isTier1);
        if (activeFilter === 'warranted') return Boolean(partner.isWarranted);
        return true;
      });
      return { ...category, partners };
    }).filter((category) => category.partners.length > 0);
  }, [activeFilter]);

  const designCategory = filteredCategories.find((c) => c.id === 'design-software');
  const electricalCategory = filteredCategories.find((c) => c.id === 'electrical-lighting');
  const waterCategory = filteredCategories.find((c) => c.id === 'water-chemicals');
  const engineeringCategory = filteredCategories.find(
    (c) => c.id === 'engineering-construction',
  );
  const tradingCategory = filteredCategories.find((c) => c.id === 'general-trading');

  return (
    <section
      id="partner-directory"
      aria-labelledby="partner-directory-heading"
      className="bg-[#faf8ff] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[672px]">
              <p className="text-xs font-bold tracking-[1.2px] text-[#112587] uppercase">
                Authorized Alliances &amp; Distribution
              </p>
              <h2
                id="partner-directory-heading"
                className="mt-2 font-['Poppins'] text-3xl font-semibold tracking-tight text-[#161b2a] sm:text-[36px] sm:leading-[44px]"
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
              className="inline-flex w-fit items-center gap-1 rounded-xl bg-[#f2f3ff] p-1.5 shadow-[0_1px_1px_rgba(0,0,0,0.05)]"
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
                    className={`rounded-xl px-4 py-1.5 text-xs font-semibold tracking-[0.48px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587] ${
                      isActive
                        ? 'bg-[#112587] text-white shadow-sm'
                        : 'text-[#555b6e] hover:text-[#112587]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeInView>

        <div className="mt-14 space-y-14">
          {designCategory && (
            <div className="space-y-6">
              <CategoryHeader category={designCategory} />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {designCategory.partners.map((partner) => (
                  <PartnerBrandCard key={partner.id} partner={partner} />
                ))}
              </div>
            </div>
          )}

          {electricalCategory && (
            <div className="space-y-6">
              <CategoryHeader category={electricalCategory} />
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {electricalCategory.partners.map((partner) => (
                  <PartnerBrandCard key={partner.id} partner={partner} />
                ))}
              </div>
            </div>
          )}

          {waterCategory && (
            <div className="space-y-6">
              <CategoryHeader category={waterCategory} />
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {waterCategory.partners.map((partner) => (
                  <PartnerBrandCard key={partner.id} partner={partner} />
                ))}
              </div>
            </div>
          )}

          {(engineeringCategory || tradingCategory) && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {engineeringCategory && (
                <div className="space-y-4">
                  <CategoryHeader category={engineeringCategory} showDivider={false} />
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {engineeringCategory.partners.map((partner) => (
                      <PartnerBrandCard key={partner.id} partner={partner} />
                    ))}
                  </div>
                </div>
              )}

              {tradingCategory && (
                <div className="space-y-4">
                  <CategoryHeader category={tradingCategory} showDivider={false} />
                  <div className="flex flex-col gap-6">
                    {tradingCategory.partners.map((partner) => (
                      <PartnerBrandCard key={partner.id} partner={partner} fullWidth />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
