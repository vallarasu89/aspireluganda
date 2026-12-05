import {
  InteractiveShowcaseSection,
  type InteractiveShowcaseItem,
} from '../../components/common/InteractiveShowcaseSection';
import { SURVEYING_DRONE_ITEMS } from '../../constants/technologyData';

const SURVEYING_SHOWCASE_ITEMS: InteractiveShowcaseItem[] = SURVEYING_DRONE_ITEMS.map((item) => ({
  id: item.id,
  tag: item.badge,
  title: item.title,
  description: item.description,
  highlights: item.features,
  image: item.image,
  imageAlt: item.imageAlt,
  href: '#tech-quote',
  ctaLabel: item.ctaLabel,
  previewCtaLabel: item.ctaLabel,
}));

export function SurveyingDronesSection() {
  return (
    <InteractiveShowcaseSection
      id="surveying-drones"
      headingId="surveying-drones-heading"
      eyebrow="GEOMATICS & AERIAL SURVEILLANCE"
      title="Topcon Surveying & Enterprise Drone Systems"
      description="High-precision geospatial hardware supplied directly to survey consultants, road authorities, mining concessions, and agricultural surveyors across Uganda."
      items={SURVEYING_SHOWCASE_ITEMS}
      headerAlign="center"
      sectionClassName="scroll-mt-36 border-b border-[#e5e7eb] bg-white py-8 lg:py-10"
      minPreviewHeightClassName="min-h-[260px] sm:min-h-[340px] lg:min-h-[400px]"
    />
  );
}
