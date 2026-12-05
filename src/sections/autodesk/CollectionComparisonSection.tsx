import autodeskHeroBg from '../../assets/images/all images/autodesk-hero-bg.webp';
import industryEngineeringImg from '../../assets/images/all images/industry-engineering.webp';
import industryManufacturingImg from '../../assets/images/all images/industry-manufacturing.webp';
import heroCadEngineerImg from '../../assets/images/hero-cad-engineer.jpg';
import {
  InteractiveShowcaseSection,
  type InteractiveShowcaseItem,
} from '../../components/common/InteractiveShowcaseSection';
import { COLLECTION_COMPARISON_ROWS } from '../../constants/autodeskData';

const COLLECTION_IMAGES: Record<string, string> = {
  aec: industryEngineeringImg,
  pdmc: industryManufacturingImg,
  me: autodeskHeroBg,
  autocad: heroCadEngineerImg,
};

const COLLECTION_SHOWCASE_ITEMS: InteractiveShowcaseItem[] = COLLECTION_COMPARISON_ROWS.map(
  (row) => ({
    id: row.id,
    tag: row.collectionName,
    title: row.scenario,
    description: row.audience,
    highlightsLabel: 'Key Included Tools',
    highlights: row.tools
      .split(',')
      .map((tool) => tool.trim())
      .filter(Boolean),
    href: '#autodesk-quote-form',
    image: COLLECTION_IMAGES[row.id] ?? autodeskHeroBg,
    imageAlt: `${row.collectionName} — ${row.scenario}`,
    ctaLabel: `Get ${row.collectionName} Quote`,
    previewCtaLabel: `Request ${row.collectionName} Quote`,
  }),
);

export function CollectionComparisonSection() {
  return (
    <InteractiveShowcaseSection
      id="comparison-guide"
      headingId="comparison-heading"
      eyebrow="DECISION GUIDE"
      title="Which collection is right for you?"
      description="Select your organization’s core engineering discipline to identify the optimal licensing tier and maximize your software ROI."
      headerCta={{ label: 'Request Licensing Quote', href: '#autodesk-quote-form' }}
      items={COLLECTION_SHOWCASE_ITEMS}
      headerAlign="center"
      sectionClassName="border-b border-[#e5e7eb] bg-white py-12 lg:py-16"
      minPreviewHeightClassName="min-h-[280px] sm:min-h-[360px] lg:min-h-[460px]"
    />
  );
}
