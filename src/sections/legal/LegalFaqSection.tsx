import { FaqAccordion } from '../../components/common/FaqAccordion';
import { FadeInView } from '../../components/common/MotionPrimitives';
import type { FaqItem } from '../../types/home';

const LEGAL_FAQS: FaqItem[] = [
  {
    id: 'tender-boq-protection',
    question: 'How does Aspirel protect confidential tender BOQs and technical drawings?',
    answer:
      'All uploaded tender BOQs, CAD drawings, and pricing schedules are stored on encrypted internal enterprise repositories with strict need-to-know access limited to authorized procurement engineers, and are never shared with third parties.',
  },
  {
    id: 'account-deletion',
    question: 'How can I request deletion or export of my corporate account information?',
    answer:
      'You may submit a formal data access or erasure request via info@aspireluganda.com or by calling +256 414 580 857. Our Data Protection Officer resolves requests within 15 working days in accordance with the Data Protection and Privacy Act, 2019.',
  },
  {
    id: 'ura-efris',
    question: 'Are my transactions recorded with Uganda Revenue Authority (URA) EFRIS?',
    answer:
      'Yes. All commercial tax invoices and fiscal receipts are issued through the URA Electronic Fiscal Receipting and Invoicing System (EFRIS) and retained for the mandatory 7-year statutory period under the Tax Procedures Code Act.',
  },
  {
    id: 'active-cookies',
    question: 'What cookies are active during my browsing session?',
    answer:
      'Strictly necessary session and EFRIS compliance cookies (aspirel_session, efris_compliance_chk, cookie_consent_prefs) support quotation workflows and consent storage. Optional analytics cookies (_ga / _ga_*) are only used subject to your consent settings.',
  },
  {
    id: 'incorporation',
    question: 'Where is Aspirel Uganda Limited legally incorporated and registered?',
    answer:
      'Aspirel Uganda Limited is incorporated in the Republic of Uganda under Registration No. 96353 and URA TIN 1002634611, with headquarters in Kampala, Uganda.',
  },
];

export function LegalFaqSection() {
  return (
    <FadeInView>
      <section
        id="faq"
        aria-labelledby="legal-faq-heading"
        className="rounded-[16px] border border-[#e5e7eb] bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#e8c265] font-[var(--font-heading)] text-[18px] font-bold text-[#251a00]">
            6
          </span>
          <div>
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.2px] text-[#555b6e]">
              COMPLIANCE CLARIFICATIONS
            </p>
            <h2
              id="legal-faq-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[32px] text-[#112587] sm:text-[30px] sm:leading-[38px]"
            >
              Frequently Asked Questions
            </h2>
          </div>
        </div>

        <p className="mt-4 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
          Practical answers concerning tender security, corporate data safety, tax integration, and
          legal compliance.
        </p>

        <div className="mt-6">
          <FaqAccordion items={LEGAL_FAQS} />
        </div>
      </section>
    </FadeInView>
  );
}
