import { CheckCircle2 } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CONTACT_INFO } from '../../constants/navigation';

const DATA_CATEGORIES = [
  {
    label: 'Corporate Procurement & Identity Data:',
    detail:
      'Corporate name, registered address, TIN, operational contact names, official designation, institutional email addresses, and direct phone/WhatsApp details.',
  },
  {
    label: 'Technical Specifications & Project BOQs:',
    detail:
      'Project tender documents, engineering Bill of Quantities (BOQs), architectural models, electrical substation schematics, and equipment schedules uploaded via our RFQ builder.',
  },
  {
    label: 'OEM Software Licensing Credentials:',
    detail:
      'Autodesk Named User account details, Autodesk Contract Numbers, Topcon GNSS equipment serials, and Microsoft tenant identifiers necessary for seat activation.',
  },
  {
    label: 'Financial & Statutory Billing Data:',
    detail:
      'EFRIS e-invoicing identifiers, purchase order numbers, bank payment proofs, and customs clearance consignee documentation.',
  },
  {
    label: 'Technical Interaction Logs:',
    detail:
      'IP address, device metadata, browser user-agent, referrers, and RFQ interaction timestamps captured to ensure transaction security.',
  },
];

const LAWFUL_GROUNDS = [
  {
    title: 'Contractual Necessity',
    description:
      'Processing quotations, processing procurement requests, fulfilling hardware dispatches, and providing OEM software keys.',
  },
  {
    title: 'Statutory & Tax Compliance',
    description:
      'Mandatory fiscal reporting via the Uganda Revenue Authority (URA) Electronic Fiscal Receipting and Invoicing System (EFRIS).',
  },
  {
    title: 'Legitimate Commercial Interest',
    description:
      'Supply chain integrity, anti-counterfeit verification, fraud prevention, and post-delivery engineering warranty support.',
  },
  {
    title: 'Explicit Consent',
    description:
      'Subscription to engineering technical whitepapers, seasonal manufacturer rebate notifications, and voluntary analytics cookies.',
  },
];

export function LegalPrivacySection() {
  return (
    <FadeInView>
      <section
        id="privacy-policy"
        aria-labelledby="legal-privacy-heading"
        className="rounded-[16px] border border-[#e5e7eb] bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#e8c265] font-[var(--font-heading)] text-[18px] font-bold text-[#251a00]">
            2
          </span>
          <div>
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.2px] text-[#555b6e]">
              PERSONAL &amp; COMMERCIAL DATA HANDLING
            </p>
            <h2
              id="legal-privacy-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[32px] text-[#112587] sm:text-[30px] sm:leading-[38px]"
            >
              Privacy Policy &amp; Data Governance
            </h2>
          </div>
        </div>

        <p className="mt-5 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
          This Privacy Policy explains how Aspirel Uganda Limited collects, stores, uses, and
          safeguards data submitted through{' '}
          <code className="rounded-[4px] bg-[#eaedff] px-2 py-0.5 font-mono text-[12.5px] font-semibold text-[#112587]">
            aspireluganda.com
          </code>
          , our RFQ portal, and formal enterprise communication channels.
        </p>

        <div className="mt-8 space-y-8">
          {/* 1.1 */}
          <div>
            <h3 className="flex items-center gap-2 font-[var(--font-heading)] text-[18px] font-bold text-[#112587]">
              <span className="text-[#413000]">1.1</span>
              <span>Data Controller Identification</span>
            </h3>
            <p className="mt-2 font-[var(--font-body)] text-[15.5px] leading-[26px] text-[#555b6e]">
              The data controller responsible for personal and commercial data collected under this
              policy is:
            </p>
            <div className="mt-3 space-y-1 rounded-[10px] bg-[#f2f3ff] p-4 font-[var(--font-body)] text-[14px] leading-[22px] text-[#161b2a]">
              <p className="font-semibold text-[#112587]">Aspirel Uganda Limited</p>
              <p>{CONTACT_INFO.address}</p>
              <p>
                Certificate of Incorporation No: <strong>96353</strong> | Tax Identification Number:{' '}
                <strong>1002634611</strong>
              </p>
              <p>
                Designated Data Protection Contact:{' '}
                <a
                  href={CONTACT_INFO.emailHref}
                  className="font-semibold text-[#112587] hover:underline"
                >
                  {CONTACT_INFO.email}
                </a>{' '}
                | Telephone:{' '}
                <a href={CONTACT_INFO.phoneHref} className="font-semibold hover:underline">
                  {CONTACT_INFO.phone}
                </a>
              </p>
            </div>
          </div>

          {/* 1.2 */}
          <div>
            <h3 className="flex items-center gap-2 font-[var(--font-heading)] text-[18px] font-bold text-[#112587]">
              <span className="text-[#413000]">1.2</span>
              <span>Categories of Information We Collect</span>
            </h3>
            <p className="mt-2 font-[var(--font-body)] text-[15.5px] leading-[26px] text-[#555b6e]">
              We process categories of data strictly commensurate with industrial procurement and
              institutional contracting:
            </p>
            <ul className="mt-3 space-y-2.5 pl-1">
              {DATA_CATEGORIES.map((item) => (
                <li key={item.label} className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[#112587]"
                  />
                  <p className="font-[var(--font-body)] text-[15px] leading-[25px] text-[#555b6e]">
                    <strong className="text-[#161b2a]">{item.label}</strong> {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* 1.3 */}
          <div>
            <h3 className="flex items-center gap-2 font-[var(--font-heading)] text-[18px] font-bold text-[#112587]">
              <span className="text-[#413000]">1.3</span>
              <span>Purpose and Lawful Basis for Processing</span>
            </h3>
            <p className="mt-2 font-[var(--font-body)] text-[15.5px] leading-[26px] text-[#555b6e]">
              Under Section 10 of the Uganda Data Protection and Privacy Act, 2019, Aspirel
              processes personal and entity data under the following legitimate grounds:
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {LAWFUL_GROUNDS.map((ground) => (
                <div key={ground.title} className="rounded-[10px] bg-[#f4f5fc] p-4">
                  <p className="font-[var(--font-body)] text-[14px] font-bold text-[#112587]">
                    {ground.title}
                  </p>
                  <p className="mt-1 font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#555b6e]">
                    {ground.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 1.4 */}
          <div>
            <h3 className="flex items-center gap-2 font-[var(--font-heading)] text-[18px] font-bold text-[#112587]">
              <span className="text-[#413000]">1.4</span>
              <span>Protection of Tender &amp; Technical Documents</span>
            </h3>
            <p className="mt-2 font-[var(--font-body)] text-[15.5px] leading-[26px] text-[#555b6e]">
              We acknowledge that engineering tenders, governmental utility bids (e.g. UETCL, NWSC,
              UNRA), and private project BOQs contain proprietary intellectual property and
              commercially sensitive pricing structures. Aspirel implements stringent confidentiality
              safeguards: technical drawings and pricing BOQs are stored on encrypted internal
              enterprise file repositories, accessed only by authorized procurement engineers on a
              strict need-to-know basis, and are never shared with competitor contractors or
              non-affiliated third parties.
            </p>
          </div>

          {/* 1.5 */}
          <div>
            <h3 className="flex items-center gap-2 font-[var(--font-heading)] text-[18px] font-bold text-[#112587]">
              <span className="text-[#413000]">1.5</span>
              <span>Cross-Border OEM Data Transfers</span>
            </h3>
            <p className="mt-2 font-[var(--font-body)] text-[15.5px] leading-[26px] text-[#555b6e]">
              For software license activation (such as Autodesk Architecture, Engineering &amp;
              Construction Collection, Topcon Magnet software, and cloud license portals), user
              registration details are securely transmitted to OEM servers located internationally.
              Such transfers are governed by Section 19 of the Uganda Data Protection and Privacy
              Act, using standard contractual protections guaranteeing comparable levels of
              technical safeguard.
            </p>
          </div>

          {/* 1.6 */}
          <div>
            <h3 className="flex items-center gap-2 font-[var(--font-heading)] text-[18px] font-bold text-[#112587]">
              <span className="text-[#413000]">1.6</span>
              <span>Data Retention Schedules</span>
            </h3>
            <p className="mt-2 font-[var(--font-body)] text-[15.5px] leading-[26px] text-[#555b6e]">
              Commercial invoices, EFRIS records, and customs documents are retained for a minimum
              statutory period of <strong className="text-[#161b2a]">seven (7) years</strong> to
              comply with the Tax Procedures Code Act of Uganda. Inactive RFQ inquiries and
              exploratory pricing drafts without an associated transaction are purged after
              twenty-four (24) months unless extended by mutual commercial agreement.
            </p>
          </div>
        </div>
      </section>
    </FadeInView>
  );
}
