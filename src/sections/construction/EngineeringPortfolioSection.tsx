import { useState } from 'react';
import portfolioAecFormaImg from '../../assets/images/engneering/portfolio-aec-forma.jpg';
import portfolioCadSoftwareImg from '../../assets/images/engneering/portfolio-cad-software.jpg.jpg';
import portfolioGeomaticsDronesImg from '../../assets/images/engneering/portfolio-geomatics-drones.jpg';
import portfolioPpeSafetyImg from '../../assets/images/engneering/portfolio-ppe-safety.jpg';
import portfolioCivilMaterialsImg from '../../assets/images/engneering/portfolio-civil-materials.jpg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import {
  ProductPortfolioCard,
  type PortfolioBadgeVariant,
} from '../../components/common/ProductPortfolioCard';

interface ProductItem {
  id: string;
  image: string;
  badgeText: string;
  badgeVariant: PortfolioBadgeVariant;
  title: string;
  description: string;
  tagText: string;
  division: 'All' | 'Autodesk & BIM' | 'Geomatics' | 'Heavy Works';
  href: string;
  isWide?: boolean;
  specs?: string[];
  ctaLabel?: string;
}

const PRODUCTS: ProductItem[] = [
  {
    id: 'aec-forma',
    image: portfolioAecFormaImg,
    badgeText: 'CORE BIM SUITE',
    badgeVariant: 'navy',
    title: 'Autodesk AEC Collection & Forma',
    description:
      'Revit, Civil 3D, AutoCAD, Navisworks and Forma for BIM, modeling and site analysis. Fully licensed with perpetual entitlement oversight and regional cloud collaboration.',
    tagText: 'Genuine Autodesk Partner',
    division: 'Autodesk & BIM',
    href: '/autodesk-software',
  },
  {
    id: 'cad-software',
    image: portfolioCadSoftwareImg,
    badgeText: 'CAD & MODELING',
    badgeVariant: 'blue',
    title: 'Design & survey software',
    description:
      'Archicad, SketchUp Pro, Bentley MicroStation, and specialized survey computation tools. Standardize workflows between your central studio and field surveyors.',
    tagText: 'Institutional Volume Keys',
    division: 'Autodesk & BIM',
    href: '/autodesk-software',
  },
  {
    id: 'geomatics-drones',
    image: portfolioGeomaticsDronesImg,
    badgeText: 'PRECISION GEOMATICS',
    badgeVariant: 'amber',
    title: 'Topcon equipment & drones',
    description:
      'Total stations, optical levels, RTK GNSS receivers, and aerial mapping drones. High-accuracy optical optics engineered to thrive under severe equatorial field environments.',
    tagText: 'Field Support & Calibration',
    division: 'Geomatics',
    href: '/technology-solutions',
  },
  {
    id: 'ppe-safety',
    image: portfolioPpeSafetyImg,
    badgeText: 'SAFETY COMPLIANCE',
    badgeVariant: 'emerald',
    title: 'PPE & site safety',
    description:
      'Certified helmets, puncture-resistant boots, heavy rigging slings, dragline mats, reflective safety signs, and chemical spill containment kits complying with UNBS and OSHA codes.',
    tagText: 'Bulk Contractor Logistics',
    division: 'Heavy Works',
    href: '/contact#quotation-form-section',
  },
  {
    id: 'civil-materials',
    image: portfolioCivilMaterialsImg,
    badgeText: 'CIVIL MATERIALS',
    badgeVariant: 'navy',
    title: 'Road & construction supplies',
    description:
      'Road signage (reflective retroreflective sheeting), bitumen penetration grades (60/70, 80/100, MC30 cutback), heavy-duty gabion boxes and mattresses, and hot-dip galvanized W-beam highway crash guardrails. Supplied directly with UNRA compliance documentation.',
    tagText: 'Bulk Supply Chains Ready',
    specs: [
      'UNRA & MoWT Specs',
      'Direct Site Haulage',
      'Batch Test Certificates',
      'Custom Gabion Weaves',
    ],
    ctaLabel: 'View material specs',
    division: 'Heavy Works',
    href: '/contact#quotation-form-section',
    isWide: true,
  },
];

const TABS = [
  { id: 'all', label: 'All Divisions', division: 'All' },
  { id: 'autodesk', label: 'Autodesk & BIM', division: 'Autodesk & BIM' },
  { id: 'geomatics', label: 'Geomatics', division: 'Geomatics' },
  { id: 'heavy', label: 'Heavy Works', division: 'Heavy Works' },
] as const;

export function EngineeringPortfolioSection() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredProducts = PRODUCTS.filter((item) => {
    if (activeTab === 'all') return true;
    const selectedTab = TABS.find((t) => t.id === activeTab);
    return selectedTab ? item.division === selectedTab.division : true;
  });

  return (
    <section
      id="products-portfolio"
      aria-labelledby="portfolio-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb]/90 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        {/* Section Header with Left Title and Right Filter Tabs */}
        <FadeInView className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
                SPECIALIZED PORTFOLIO
              </span>
            </div>
            <h2
              id="portfolio-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
            >
              Products for engineering and
              <br className="hidden sm:inline" /> construction
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="grid w-full grid-cols-2 gap-1.5 rounded-full border border-[#e5e7eb] bg-white p-1.5 shadow-xs sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-1.5">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-center font-[var(--font-body)] text-[12.5px] font-semibold transition-all sm:text-[13px] ${
                    isActive
                      ? 'bg-[#112587] text-white shadow-xs'
                      : 'text-[#4b5563] hover:bg-[#f3f5fc] hover:text-[#112587]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </FadeInView>

        {/* Product Cards Grid using Reusable ProductPortfolioCard */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <ProductPortfolioCard
              key={product.id}
              variant={product.isWide ? 'wide' : 'standard'}
              image={product.image}
              imageAlt={product.title}
              badgeText={product.badgeText}
              badgeVariant={product.badgeVariant}
              title={product.title}
              description={product.description}
              tagText={product.tagText}
              specs={product.specs}
              ctaLabel={product.ctaLabel}
              href={product.href}
              delay={index * 0.08}
              className={product.isWide ? 'col-span-1 md:col-span-2 lg:col-span-2' : ''}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
