import type { FaqItem } from '../../components/common/FaqAccordion';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';

const MANUFACTURING_FAQ_ITEMS: FaqItem[] = [
  {
    id: 'autodesk-pdmc',
    question: 'What specific software tools are included with the Autodesk PDMC collection?',
    answer:
      'The Autodesk Product Design & Manufacturing Collection (PDMC) includes flagship 3D CAD modeling software Autodesk Inventor Professional, AutoCAD Mechanical, Fusion with generative design capabilities, Inventor Nastran for FEA structural stress simulation, Factory Design Utilities for plant layout optimization, and Autodesk Vault Basic for engineering revision control. Aspirel delivers legal enterprise subscriptions with local setup assistance in Uganda.',
  },
  {
    id: 'spare-parts-samples',
    question:
      'Can Aspirel source hard-to-find industrial spare parts from physical samples or part numbers?',
    answer:
      'Yes. Our Kampala technical team can cross-reference OEM part numbers from pumps, motors, gearboxes, and valve assemblies across global manufacturer supply registries. In cases where machinery is legacy or nametag plates are worn off, our engineering specialists can inspect physical sample dimensions, pitch, and materials on-site to identify direct or drop-in industrial replacements.',
  },
  {
    id: 'qc-documentation',
    question:
      'How does Aspirel ensure quality control and documentation for industrial chemicals and lab equipment?',
    answer:
      'All heavy industrial degreasers, process sanitizers, and testing reagents supplied by Aspirel are backed by compliant Safety Data Sheets (SDS), certificates of analysis (CoA), and institutional UN/NDA transport paperwork. Precision optical microscopes and digital pH meters are delivered factory-calibrated with manufacturer warranty documentation and initial operational verification.',
  },
];

export function ManufacturingFaqSection() {
  return (
    <FaqAccordionSection
      id="faq"
      headingId="manufacturing-faq-heading"
      eyebrow="TECHNICAL CLARITY"
      title="Frequently Asked Questions"
      description="Essential operational details on software licensing, custom spare sourcing, and lab chemical distribution."
      items={MANUFACTURING_FAQ_ITEMS}
      idPrefix="manufacturing-faq"
    />
  );
}
