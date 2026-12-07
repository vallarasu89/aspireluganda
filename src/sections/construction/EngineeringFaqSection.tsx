import { FaqAccordion, type FaqItem } from '../../components/common/FaqAccordion';
import { FadeInView } from '../../components/common/MotionPrimitives';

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
      aria-labelledby="engineering-faq-heading"
      className="border-b border-[#e5e7eb] bg-white/90 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[896px] px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              ENGINEERING PROCUREMENT FAQ
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="engineering-faq-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Frequently asked questions
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Key details on software licensing, onboarding training, BOQ consolidation, and upcountry
            site deliveries.
          </p>
        </FadeInView>

        <div className="mt-10">
          <FaqAccordion items={ENGINEERING_FAQ_ITEMS} />
        </div>
      </div>
    </section>
  );
}
