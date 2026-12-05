import { CheckCircle2, Shield } from 'lucide-react';
import { FaqAccordion, type FaqItem } from '../../components/common/FaqAccordion';
import { FadeInView } from '../../components/common/MotionPrimitives';

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'turnaround',
    question: 'How quickly will I receive my quotation after submitting?',
    answer:
      'Standard catalog and software licensing quotations are issued within 2 to 4 business hours. Complex, multi-line Bill of Quantities (BOQ) or specialized equipment requests are typically itemized, freight-calculated, and dispatched within 24 hours.',
  },
  {
    id: 'tenders',
    question: 'Can Aspirel submit bids directly to Government and NGO tenders?',
    answer:
      'Yes. Aspirel Uganda Limited is an active registered PPDA provider and fully compliant with URA tax regulations. We routinely respond directly to institutional RFQs, public tenders, framework contracts, and NGO procurement calls with certified documentation.',
  },
  {
    id: 'licensing',
    question: 'Are your software licenses genuine and authorized?',
    answer:
      'Absolutely. We are an authorized Autodesk Gold Partner and certified regional enterprise distributor. Every license is provisioned directly through official manufacturer deployment channels with valid subscription terms, digital entitlements, and manufacturer warranty clearance.',
  },
  {
    id: 'payment',
    question: 'What payment terms do you offer corporate and institutional clients?',
    answer:
      'We offer flexible commercial arrangements including pro-forma invoices, electronic funds transfer (EFT), Letters of Credit (LC), and 30-day corporate credit accounts for approved institutional, NGO, and government partners following standard procurement verification.',
  },
  {
    id: 'delivery',
    question: 'Do you handle delivery outside Kampala or across borders?',
    answer:
      'Yes. In addition to our Kampala dispatch center, we coordinate regional logistics across all major hubs in Uganda (Jinja, Mbarara, Gulu, Mbale, Entebbe) and cross-border freight corridors to Kenya, Rwanda, South Sudan, and Eastern DRC.',
  },
  {
    id: 'training',
    question: 'Can we request on-site technical demonstration and user training?',
    answer:
      'Yes, our engineering team and Autodesk Certified Trainers provide scheduled on-site demonstrations, hardware deployment, workflow onboarding, and user training sessions for enterprise clients throughout Uganda.',
  },
];

export function QuotationsCommercialFaqSection() {
  return (
    <section
      id="quotations-faq"
      aria-labelledby="faq-terms-heading"
      className="bg-[#f8f9fd] py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        {/* Top Legal Compliance Bar Card */}
        <FadeInView className="rounded-[12px] border border-[#e2e8f5] bg-white p-3.5 sm:p-5 shadow-[0_2px_12px_rgba(17,37,135,0.03)]">
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
            {/* Left: Entity Name & Law */}
            <div className="flex items-center gap-3">
              <div className="flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-[8px] bg-[#edf2fc] text-[#112587]">
                <Shield className="size-4.5 sm:size-5 text-[#112587]" />
              </div>
              <div>
                <h3 className="font-[var(--font-heading)] text-[13.5px] font-bold text-[#0f2482] sm:text-[14px]">
                  Aspirel Uganda Limited • Legal Compliance
                </h3>
                <p className="font-[var(--font-body)] text-[11.5px] text-[#555b6e] sm:text-[12px]">
                  Registered in the Republic of Uganda under the Companies Act
                </p>
              </div>
            </div>

            {/* Right: 3 Metadata Details */}
            <div className="grid w-full grid-cols-2 gap-4 border-t border-[#f1f3f9] pt-3 font-[var(--font-body)] xs:flex xs:flex-wrap xs:items-center sm:gap-8 lg:w-auto lg:border-t-0 lg:pt-0 lg:gap-10">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.6px] text-[#555b6e]">
                  CERTIFICATE OF INCORPORATION
                </p>
                <p className="font-[var(--font-heading)] text-[12.5px] sm:text-[13px] font-bold text-[#0f2482]">
                  No. 96353
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.6px] text-[#555b6e]">
                  TAX IDENTIFICATION (TIN)
                </p>
                <p className="font-[var(--font-heading)] text-[12.5px] sm:text-[13px] font-bold text-[#0f2482]">
                  1002634611
                </p>
              </div>

              <div className="col-span-2 xs:col-span-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.6px] text-[#555b6e]">
                  PPDA STATUS
                </p>
                <p className="flex items-center gap-1 font-[var(--font-heading)] text-[12px] font-bold text-[#059669]">
                  <CheckCircle2 className="size-3.5 text-[#059669]" />
                  <span>Active Registered Provider</span>
                </p>
              </div>
            </div>
          </div>
        </FadeInView>

        {/* Reusable FAQ Accordion Component */}
        <div className="mt-8 sm:mt-12 lg:mt-16">
          <FaqAccordion
            items={FAQ_ITEMS}
            eyebrow="FREQUENTLY ASKED QUESTIONS"
            title="Quotations & Commercial Terms"
            subtitle="Everything you need to know about purchasing, tender bidding, and delivery across Uganda."
          />
        </div>
      </div>
    </section>
  );
}
