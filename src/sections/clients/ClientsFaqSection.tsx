import { FaqAccordion } from '../../components/common/FaqAccordion';
import { FadeInView } from '../../components/common/MotionPrimitives';
import type { FaqItem } from '../../types/home';

const CLIENTS_FAQS: FaqItem[] = [
  {
    id: 'supplied-orgs',
    question: 'Which public and private organisations has Aspirel supplied?',
    answer:
      'Aspirel supplies national utilities (UETCL, UEDCL, Bujagali Energy), government ministries and regulators (MEMD, NBRB, UCI, NHCC, EDiC), civil engineering contractors (Dott Services, Polat Yol Yapi, Gulsan Insaat), consulting engineers (FBW Group, Gauff Consultants, Prome Consultants, Southgate Consulting, Engineering Ministries), and industrial/clean-energy leaders (Uganda Baati, UpEnergy).',
  },
  {
    id: 'reference-letters',
    question: 'Can you provide formal client reference letters for tender submissions?',
    answer:
      'Yes. We provide certified copies of past performance certificates, completion certificates, purchase orders, and end-user acceptance sign-offs on request, subject to client consent and NDA protocols.',
  },
  {
    id: 'framework-agreements',
    question: 'Does Aspirel support framework supply agreements for corporate clients?',
    answer:
      'Yes. We structure annual and multi-year framework supply agreements with locked-in institutional pricing, URA EFRIS fiscalized invoicing, and scheduled multi-branch delivery across Uganda.',
  },
  {
    id: 'quality-verification',
    question: 'How do you verify product quality and prevent counterfeit goods?',
    answer:
      'Every product is sourced directly from authorized Tier-1 OEMs and distributors with manufacturer serial authentication, EN 10204 mill test certificates where applicable, and full local warranty coverage.',
  },
];

export function ClientsFaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="clients-faq-heading"
      className="border-t border-[#e5e7eb] bg-[#f4f5fc] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[880px] px-4 sm:px-8">
        <FadeInView className="text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              PROCUREMENT INQUIRIES
            </p>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
          </div>
          <h2
            id="clients-faq-heading"
            className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
            Common questions concerning our client engagements, tender dossiers, and institutional
            warranties.
          </p>
        </FadeInView>

        <div className="mt-10">
          <FaqAccordion items={CLIENTS_FAQS} />
        </div>

        <FadeInView delay={0.1} className="mt-8 rounded-[12px] bg-[#eaedff] p-6 text-center">
          <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#555b6e]">
            Need verification for an upcoming procurement audit or donor-funded project?{' '}
            <a
              href="#references-desk"
              className="font-semibold text-[#112587] underline-offset-2 hover:underline"
            >
              Submit a Reference Request
            </a>{' '}
            or contact our corporate compliance desk at{' '}
            <a
              href="mailto:procurement@aspireluganda.com"
              className="font-bold text-[#161b2a] hover:text-[#112587]"
            >
              procurement@aspireluganda.com
            </a>
            .
          </p>
        </FadeInView>
      </div>
    </section>
  );
}
