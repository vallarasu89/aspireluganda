import { FaqAccordion, type FaqItem } from '../../components/common/FaqAccordion';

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
    <section
      id="engineering-faq"
      aria-label="Frequently asked questions"
      className="bg-[#faf8ff] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        <FaqAccordion
          items={ENGINEERING_FAQ_ITEMS}
          eyebrow="CLEAR ANSWERS FOR ESTIMATORS & DIRECTORS"
          title="Frequently asked questions"
          subtitle="Key procurement, software deployment, and fulfillment insights for engineering teams in Uganda."
          maxWidthClass="max-w-[820px]"
          titleClassName="mt-2 font-[var(--font-heading)] text-[26px] font-bold leading-tight text-[#161b2a] xs:text-[28px] sm:text-[34px] lg:text-[36px]"
          questionClassName="font-[var(--font-heading)] text-[14px] font-bold leading-[20px] text-[#161b2a] sm:text-[15px] sm:leading-[22px]"
        />
      </div>
    </section>
  );
}
