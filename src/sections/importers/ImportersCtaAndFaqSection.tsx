import { MessageCircle } from 'lucide-react';
import { FaqAccordion } from '../../components/common/FaqAccordion';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CONTACT_INFO } from '../../constants/navigation';
import type { FaqItem } from '../../types/home';

const IMPORTERS_FAQS: FaqItem[] = [
  {
    id: 'imp-faq-1',
    question: 'What are your minimum order quantities (MOQs) for wholesale traders?',
    answer:
      'MOQs vary by product category and manufacturer, but our consolidation model allows you to mix multiple SKUs across electrical, PPE, construction, and IT lines to meet container or pallet thresholds without overstocking a single item.',
  },
  {
    id: 'imp-faq-2',
    question: 'What cross-border East African documentation do you provide?',
    answer:
      'We provide complete commercial invoices, packing lists, certificates of origin, manufacturer warranty letters, and Mombasa/Entebbe customs clearance support for seamless regional transit.',
  },
  {
    id: 'imp-faq-3',
    question: 'Are all Ugandan domestic wholesale orders URA EFRIS compliant?',
    answer:
      'Yes. All domestic commercial transactions are issued with URA EFRIS fiscalized e-invoices and full tax compliance documentation.',
  },
  {
    id: 'imp-faq-4',
    question: 'What are typical lead times for consolidated wholesale orders?',
    answer:
      'In-stock Kampala depot items dispatch within 24–48 hours. Consolidated international OEM orders typically arrive within 2–4 weeks depending on origin hub and freight mode.',
  },
];

export function ImportersCtaAndFaqSection() {
  return (
    <>
      {/* Gold CTA Strip */}
      <section className="bg-[#e8c265] py-8">
        <div className="mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-8">
          <h2 className="font-[var(--font-heading)] text-[22px] font-bold leading-[1.25] text-[#161b2a] sm:text-[26px]">
            Ready to consolidate your next regional order?
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#get-a-quote"
              className="inline-flex h-10 items-center justify-center rounded-[6px] bg-[#112587] px-5 font-[var(--font-body)] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0b164d]"
            >
              Request a Quote
            </a>
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[6px] bg-[#25d366] px-5 font-[var(--font-body)] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1ebe5d]"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>

      {/* Trade & Compliance FAQ */}
      <section
        id="faq"
        aria-labelledby="importers-faq-heading"
        className="bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[780px] px-4 sm:px-8">
          <FadeInView className="text-center">
            <p className="font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              TRADE &amp; COMPLIANCE FAQ
            </p>
            <h2
              id="importers-faq-heading"
              className="mt-2 font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[34px]"
            >
              Frequently Asked Questions
            </h2>
          </FadeInView>

          <div className="mt-10">
            <FaqAccordion items={IMPORTERS_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
