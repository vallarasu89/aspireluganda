import type { FaqItem } from '../../components/common/FaqAccordion';
import { FaqAccordionSection } from '../../components/common/FaqAccordionSection';

const ENGINEERING_FAQ_ITEMS: FaqItem[] = [
  {
    id: 'autodesk-collection',
    question: 'Which Autodesk collection suits an engineering or architecture firm?',
    answer:
      'The Autodesk Architecture, Engineering & Construction (AEC) Collection is ideal for civil engineers, structural designers, and architects—combining Revit, Civil 3D, AutoCAD, Navisworks, and Forma in one integrated BIM suite. Firms focused purely on 2D drafting can also deploy standalone AutoCAD or AutoCAD LT subscriptions.',
  },
  {
    id: 'engineer-training',
    question: 'Do you train our engineers after we buy the software?',
    answer:
      'Yes. Every multi-seat corporate license package can include structured instructor-led onboarding and workflow training for Civil 3D, Revit, and AutoCAD, delivered either at our Kampala office or on-site for your engineering project teams.',
  },
  {
    id: 'full-boq-quote',
    question: 'Can you quote a full BOQ?',
    answer:
      'Yes. Upload your complete Bill of Quantities (Excel, PDF, or CAD schedules) via our BOQ & RFP Fast Track desk. We consolidate Autodesk licenses, Topcon survey equipment, PPE, road signage, bitumen, gabions, and guardrails into a single formal URA tax-compliant quotation.',
  },
  {
    id: 'outside-kampala',
    question: 'Do you supply project sites outside Kampala?',
    answer:
      'Yes. We coordinate direct site haulage and scheduled mobilization across all major project corridors and districts in Uganda—including Jinja, Mbarara, Gulu, Mbale, Fort Portal, Hoima, and Arua—complete with batch test certificates and compliance documentation.',
  },
];

export function EngineeringFaqSection() {
  return (
    <FaqAccordionSection
      id="engineering-faq"
      headingId="engineering-faq-heading"
      eyebrow="ENGINEERING PROCUREMENT FAQ"
      title="Frequently Asked Questions"
      description="Key details on software licensing, onboarding training, BOQ consolidation, and upcountry site deliveries."
      items={ENGINEERING_FAQ_ITEMS}
      idPrefix="engineering-faq"
    />
  );
}
