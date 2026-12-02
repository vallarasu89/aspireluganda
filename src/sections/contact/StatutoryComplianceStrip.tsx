import legalCheck from '../../assets/icons/contact/legal-check.svg';
import legalShield from '../../assets/icons/contact/legal-shield.svg';

export function StatutoryComplianceStrip() {
  return (
    <section
      aria-label="Statutory Company Details"
      className="bg-white py-4"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[8px] border border-[#f0f2fb] bg-white p-6 shadow-xs lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-[4px] bg-[#eaedff]">
              <img src={legalShield} alt="" aria-hidden="true" className="h-6 w-5" />
            </div>
            <div>
              <h2 className="font-['Poppins'] text-base font-bold text-[#161b2a] sm:text-lg">
                Aspirel Uganda Limited • Legal Compliance
              </h2>
              <p className="text-sm text-[#555b6e]">
                Registered in the Republic of Uganda under the Companies Act
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.6px] text-[#555b6e] uppercase">
                Certificate of Incorporation
              </p>
              <p className="text-sm font-bold tracking-[0.28px] text-[#161b2a]">No. 96353</p>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-[0.6px] text-[#555b6e] uppercase">
                Tax Identification (TIN)
              </p>
              <p className="text-sm font-bold tracking-[0.28px] text-[#161b2a]">1002634611</p>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-[0.6px] text-[#555b6e] uppercase">
                PPDA Status
              </p>
              <p className="inline-flex items-center gap-1.5 text-sm font-bold tracking-[0.28px] text-[#1e8e5a]">
                <img src={legalCheck} alt="" aria-hidden="true" className="size-3.5" />
                <span>Active Registered Provider</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
