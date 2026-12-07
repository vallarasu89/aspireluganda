import logoDark from '../../assets/images/logo-dark.png';
import { FadeInView } from '../../components/common/MotionPrimitives';

export function LegalTermsSection() {
  return (
    <FadeInView>
      <section
        id="terms-of-use"
        aria-labelledby="legal-terms-heading"
        className="rounded-[16px] border border-[#e5e7eb] bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#e8c265] font-[var(--font-heading)] text-[18px] font-bold text-[#251a00]">
            4
          </span>
          <div>
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.2px] text-[#555b6e]">
              CONTRACTUAL GOVERNANCE
            </p>
            <h2
              id="legal-terms-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[32px] text-[#112587] sm:text-[30px] sm:leading-[38px]"
            >
              Website Terms of Use &amp; Supply Chain Conditions
            </h2>
          </div>
        </div>

        <p className="mt-5 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
          By accessing this website, requesting pricing, or entering into supply contracts with
          Aspirel Uganda Limited, clients and procuring entities agree to be bound by these Terms
          of Use and Supply Chain Conditions.
        </p>

        <div className="mt-8 space-y-8">
          {/* 3.1 */}
          <div>
            <h3 className="flex items-center gap-2 font-[var(--font-heading)] text-[18px] font-bold text-[#112587]">
              <span className="text-[#413000]">3.1</span>
              <span>Permitted Use &amp; Intellectual Property Rights</span>
            </h3>
            <p className="mt-2 font-[var(--font-body)] text-[15.5px] leading-[26px] text-[#555b6e]">
              All trademarks, service marks, domain registrations, software catalogs, engineering
              specifications, diagrams, and corporate branding displayed on this website belong to
              Aspirel Uganda Limited or its authorized OEM partners (including Autodesk, Inc.,
              Topcon Positioning Systems, and Microsoft Corporation).
            </p>
            <div className="mt-4 flex flex-col items-start gap-4 rounded-[10px] bg-[#f4f5fc] p-4 sm:flex-row sm:items-center">
              <img
                src={logoDark}
                alt="Aspirel Uganda Limited"
                className="h-10 w-auto shrink-0 object-contain"
              />
              <p className="font-[var(--font-body)] text-[13.5px] leading-[22px] text-[#555b6e]">
                The Aspirel insignia, stylized corporate geometric wing emblem, and trade dress are
                legally protected assets. Unauthorized duplication, decompilation, scraping, or
                mirroring of this catalog for competitive commercial aggregation is strictly
                prohibited.
              </p>
            </div>
          </div>

          {/* 3.2 */}
          <div>
            <h3 className="flex items-center gap-2 font-[var(--font-heading)] text-[18px] font-bold text-[#112587]">
              <span className="text-[#413000]">3.2</span>
              <span>Quotations &amp; Commercial Pricing Validity</span>
            </h3>
            <p className="mt-2 font-[var(--font-body)] text-[15.5px] leading-[26px] text-[#555b6e]">
              Formal quotations produced through our online RFQ portal or issued by our commercial
              estimating team represent formal tenders with a default validity period of{' '}
              <strong className="text-[#161b2a]">thirty (30) calendar days</strong> from issuance
              date, unless specifically stated otherwise on the proforma. Due to international
              freight volatility, foreign exchange movements (USD/UGX), and global commodity spot
              adjustments for imported copper, steel, and electronic components, Aspirel reserves
              the right to issue revised proformas upon expiration of the stated validity period.
            </p>
          </div>

          {/* 3.3 */}
          <div>
            <h3 className="flex items-center gap-2 font-[var(--font-heading)] text-[18px] font-bold text-[#112587]">
              <span className="text-[#413000]">3.3</span>
              <span>Mill Test Certificates (MTC) &amp; Manufacturer Warranties</span>
            </h3>
            <p className="mt-2 font-[var(--font-body)] text-[15.5px] leading-[26px] text-[#555b6e]">
              Aspirel delivers authentic, brand-new, factory-tested industrial equipment. Where
              specified, consignments are accompanied by manufacturer Mill Test Certificates (MTC),
              Factory Acceptance Test (FAT) records, and OEM warranty cards. Buyers are required to
              carry out visual and dimensional inspections upon arrival at the designated delivery
              site in Uganda prior to signing the delivery note. Defect notifications must be
              reported within forty-eight (48) hours of receipt.
            </p>
          </div>

          {/* 3.4 */}
          <div>
            <h3 className="flex items-center gap-2 font-[var(--font-heading)] text-[18px] font-bold text-[#112587]">
              <span className="text-[#413000]">3.4</span>
              <span>Limitation of Liability &amp; Force Majeure</span>
            </h3>
            <p className="mt-2 font-[var(--font-body)] text-[15.5px] leading-[26px] text-[#555b6e]">
              To the maximum extent permissible under Ugandan law, Aspirel shall not be held liable
              for indirect, incidental, or consequential damages resulting from project schedule
              delays caused by Force Majeure events, including but not limited to Mombasa/Dar es
              Salaam port congestion, international maritime delays, transit corridor disruptions,
              natural catastrophes, or national grid anomalies. In all instances, Aspirel&apos;s
              maximum liability is strictly limited to the invoiced net amount of the specific
              damaged or delayed component.
            </p>
          </div>

          {/* 3.5 */}
          <div>
            <h3 className="flex items-center gap-2 font-[var(--font-heading)] text-[18px] font-bold text-[#112587]">
              <span className="text-[#413000]">3.5</span>
              <span>Governing Law &amp; Dispute Resolution</span>
            </h3>
            <p className="mt-2 font-[var(--font-body)] text-[15.5px] leading-[26px] text-[#555b6e]">
              These Terms of Use, sales contracts, and website interactions are governed exclusively
              by the laws of the <strong className="text-[#161b2a]">Republic of Uganda</strong>.
              Any dispute arising out of or in connection with these terms shall first be subjected
              to good-faith commercial negotiation. Failing mutual resolution within thirty (30) days,
              the dispute shall be resolved through arbitration under the Arbitration and
              Conciliation Act (Cap. 4) of Uganda or before the Commercial Court Division of the
              High Court of Uganda sitting in Kampala.
            </p>
          </div>
        </div>
      </section>
    </FadeInView>
  );
}
