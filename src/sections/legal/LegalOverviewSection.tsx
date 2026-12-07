import { ShieldCheck } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';

const PILLARS = [
  {
    title: 'LEGITIMACY',
    description:
      'Data processed exclusively under contract execution, regulatory duty, or documented consent.',
  },
  {
    title: 'TRANSPARENCY',
    description:
      'Clear visibility on storage, transfer parameters, and URA EFRIS compliance links.',
  },
  {
    title: 'INTEGRITY',
    description:
      'Enterprise encryption, isolated tender pipelines, and strict physical access governance.',
  },
];

export function LegalOverviewSection() {
  return (
    <FadeInView>
      <section
        id="overview"
        aria-labelledby="legal-overview-heading"
        className="rounded-[16px] border border-[#e5e7eb] bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#e8c265] font-[var(--font-heading)] text-[18px] font-bold text-[#251a00]">
            1
          </span>
          <div>
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.2px] text-[#555b6e]">
              INSTITUTIONAL MANDATE
            </p>
            <h2
              id="legal-overview-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[32px] text-[#112587] sm:text-[30px] sm:leading-[38px]"
            >
              Overview &amp; Statutory Framework
            </h2>
          </div>
        </div>

        <p className="mt-5 font-[var(--font-body)] text-[16px] leading-[27px] text-[#555b6e]">
          Aspirel Uganda Limited (incorporated under registration number{' '}
          <strong className="text-[#161b2a]">96353</strong> and domestic Tax Identification Number{' '}
          <strong className="text-[#161b2a]">1002634611</strong>) operates in complete statutory
          alignment with the{' '}
          <strong className="text-[#161b2a]">
            Data Protection and Privacy Act, 2019 of the Republic of Uganda
          </strong>
          , its accompanying 2021 Regulations, and the guidelines set forth by the{' '}
          <strong className="text-[#161b2a]">Personal Data Protection Office (PDPO)</strong> under
          the National Information Technology Authority (NITA-U).
        </p>

        <div className="mt-6 flex items-start gap-4 rounded-[12px] bg-[#f4f5fc] p-5 sm:p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#112587] text-white">
            <ShieldCheck size={20} aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-[var(--font-heading)] text-[17px] font-bold text-[#112587]">
              Registration &amp; Data Fiduciary Standard
            </h3>
            <p className="mt-1.5 font-[var(--font-body)] text-[15px] leading-[24px] text-[#555b6e]">
              As an enterprise supplier of engineering infrastructure, industrial computing,
              telecommunications hardware, and engineering software licenses (Autodesk, Topcon, and
              Microsoft Solutions), Aspirel treats all commercial documents, Technical Bill of
              Quantities (BOQs), RFQs, and enterprise communications with absolute confidentiality
              and statutory duty of care.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="rounded-[10px] bg-[#f2f3ff] p-4">
              <p className="font-[var(--font-body)] text-[12px] font-bold uppercase tracking-[0.8px] text-[#112587]">
                {pillar.title}
              </p>
              <p className="mt-1.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[#555b6e]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </FadeInView>
  );
}
