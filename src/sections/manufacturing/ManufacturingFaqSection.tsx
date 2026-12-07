import { FaqAccordion, type FaqItem } from '../../components/common/FaqAccordion';
import { FadeInView } from '../../components/common/MotionPrimitives';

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
    <section
      id="faq"
      aria-labelledby="manufacturing-faq-heading"
      className="border-b border-[#e5e7eb] bg-white/90 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[896px] px-4 sm:px-8">
        <FadeInView className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              TECHNICAL CLARITY
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="manufacturing-faq-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Essential operational details on software licensing, custom spare sourcing, and lab
            chemical distribution.
          </p>
        </FadeInView>

        <div className="mt-10">
          <FaqAccordion items={MANUFACTURING_FAQ_ITEMS} />
        </div>
      </div>
    </section>
  );
}
