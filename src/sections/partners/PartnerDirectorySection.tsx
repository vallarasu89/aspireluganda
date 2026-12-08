import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import catDesign from '../../assets/icons/partners/cat-design.svg';
import catElectrical from '../../assets/icons/partners/cat-electrical.svg';
import catWater from '../../assets/icons/partners/cat-water.svg';
import catEngineering from '../../assets/icons/partners/cat-engineering.svg';
import catLogistics from '../../assets/icons/partners/cat-logistics.svg';
import { PARTNER_CATEGORIES } from '../../constants/partnersData';
import type { PartnerBrand, PartnerCategory } from '../../types/partners';
import { FadeInView } from '../../components/common/MotionPrimitives';

const CATEGORY_ICON_MAP: Record<PartnerCategory['iconKey'], string> = {
  design: catDesign,
  electrical: catElectrical,
  water: catWater,
  engineering: catEngineering,
  logistics: catLogistics,
};

function PartnerBrandCard({ partner }: { partner: PartnerBrand }) {
  return (
    <Link
      to={partner.href}
      aria-label={`${partner.name} (${partner.country}) — ${partner.ctaLabel}`}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#112587]/40 hover:shadow-[0_18px_36px_-14px_rgba(17,37,135,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-gradient-to-b from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-y-100"
      />

      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] bg-[#f8f9fb] font-['Poppins'] text-sm font-bold text-[#112587] ring-1 ring-[#e5e7eb] transition-all duration-300 group-hover:bg-[#112587] group-hover:text-white group-hover:ring-[#112587]">
            {partner.monogram}
          </div>

          <span className="inline-flex items-center gap-1 rounded-[6px] border border-[#e5e7eb] bg-[#f8f9fb] px-2.5 py-1 font-[var(--font-body)] text-[11px] font-semibold text-[#4b5563]">
            <MapPin className="size-3 text-[#112587]" aria-hidden="true" />
            {partner.country}
          </span>
        </div>

        <h4 className="mt-4 font-['Poppins'] text-[18px] font-bold leading-[26px] text-[#161b2a] transition-colors duration-200 group-hover:text-[#112587]">
          {partner.name}
        </h4>

        <p className="mt-1.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[#4b5563]">
          {partner.description}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#e5e7eb] pt-4">
        {partner.badgeTone === 'green' ? (
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1e8e5a]">
            <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
            {partner.badgeLabel}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#112587]">
            <ShieldCheck className="size-3.5 shrink-0 text-[#e8c265]" aria-hidden="true" />
            {partner.badgeLabel === 'Browse Catalog' ? 'Authorized Supply' : partner.badgeLabel}
          </span>
        )}

        <span className="inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[12.5px] font-semibold text-[#112587] transition-transform group-hover:translate-x-0.5">
          <span>{partner.ctaLabel}</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function PartnerDirectorySection() {
  return (
    <section
      id="partner-directory"
      aria-labelledby="partner-directory-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[740px] text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold tracking-[1.4px] text-[#112587] uppercase">
              Authorized Alliances &amp; Distribution
            </p>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="partner-directory-heading"
            className="mt-2.5 font-['Poppins'] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[36px]"
          >
            Manufacturers and suppliers we work with
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#555b6e]">
            We work directly with approved global OEMs and tier-1 distributors to guarantee
            manufacturer warranties, authentic batch testing certificates, and direct factory
            technical escalation.
          </p>
        </FadeInView>

        <div className="mt-12 space-y-10">
          {PARTNER_CATEGORIES.map((category) => (
            <div key={category.id} className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#e5e7eb] pb-3">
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
                <span className="rounded-[6px] border border-[#e5e7eb] bg-white px-3 py-0.5 text-xs font-semibold text-[#112587]">
                  {category.partners.length}{' '}
                  {category.partners.length === 1 ? 'Partner' : 'Partners'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {category.partners.map((partner) => (
                  <PartnerBrandCard key={partner.id} partner={partner} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
