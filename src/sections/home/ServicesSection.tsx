import brochureAecImg from '../../assets/images/all images/brochure-aec.webp';
import customErpImg from '../../assets/images/all images/custom-erp-visual.webp';
import heroLogisticsImg from '../../assets/images/all images/hero-logistics.webp';
import sourceTechnologyImg from '../../assets/images/all images/source-technology1.webp';
import trainingImg from '../../assets/images/all images/training-onboarding.webp';
import {
  InteractiveShowcaseSection,
  type InteractiveShowcaseItem,
} from '../../components/common/InteractiveShowcaseSection';
import { SERVICES_LIST } from '../../constants/homeData';

const UNIFIED_SERVICES: InteractiveShowcaseItem[] = [
  {
    id: SERVICES_LIST[0]?.id ?? 'licensing',
    tag: 'Licensing & Cloud',
    title: SERVICES_LIST[0]?.title ?? 'Software Licensing & Deployment',
    description:
      SERVICES_LIST[0]?.description ??
      'Authorized Autodesk licensing, compliance audits, and multi-seat institutional rollout.',
    to: SERVICES_LIST[0]?.href ?? '/software-licensing',
    image: brochureAecImg,
  },
  {
    id: SERVICES_LIST[1]?.id ?? 'logistics',
    tag: 'Supply & Freight',
    title: SERVICES_LIST[1]?.title ?? 'Logistics & Consolidation',
    description:
      SERVICES_LIST[1]?.description ??
      'Single-contract procurement, customs clearance, and direct site delivery across Uganda.',
    to: SERVICES_LIST[1]?.href ?? '/logistics-services',
    image: heroLogisticsImg,
  },
  {
    id: 'cad-bim-training',
    tag: 'Enablement',
    title: 'CAD & BIM Training',
    description: 'Instructor-led AutoCAD, Revit, Civil 3D, and custom enterprise workshops.',
    to: '/training',
    image: trainingImg,
  },
  {
    id: 'custom-software',
    tag: 'Engineering Tech',
    title: 'Custom Software Development',
    description: 'Tailored internal tools, portals, and enterprise system integrations.',
    to: '/custom-software-development',
    image: customErpImg,
  },
  {
    id: 'corporate-procurement',
    tag: 'Turnkey Supply',
    title: 'Corporate Procurement Desk',
    description: 'Consolidated multi-vendor sourcing with UGX or USD institutional billing.',
    to: '/corporate-procurement',
    image: sourceTechnologyImg,
  },
];

export function ServicesSection() {
  return (
    <InteractiveShowcaseSection
      id="services"
      headingId="services-heading"
      eyebrow="End-to-End Delivery"
      title="Value-Added Professional Services"
      description="We extend beyond simple transaction fulfillment to safeguard technical deployment and operational uptime."
      headerCta={{ label: 'Request Service Consultation', to: '/contact' }}
      items={UNIFIED_SERVICES}
    />
  );
}
