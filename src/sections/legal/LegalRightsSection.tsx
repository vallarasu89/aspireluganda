import { Ban, Edit3, Eye, Mail, Phone, ShieldCheck, Trash2 } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CONTACT_INFO } from '../../constants/navigation';

const RIGHTS = [
  {
    id: 'access',
    icon: Eye,
    title: 'Right of Access & Verification',
    description:
      'You are entitled to request confirmation and an electronic transcript of all personal and corporate procurement data held on our enterprise systems, including transaction ledgers.',
  },
  {
    id: 'rectification',
    icon: Edit3,
    title: 'Right to Rectification',
    description:
      'Request immediate amendment or updating of inaccurate, outdated, or incomplete corporate details, corporate TIN numbers, software seat assignments, or billing addresses.',
  },
  {
    id: 'erasure',
    icon: Trash2,
    title: 'Right to Erasure',
    description:
      'Demand the deletion of non-statutory records where processing is no longer required, subject to mandatory 7-year URA EFRIS fiscal audit preservation periods.',
  },
  {
    id: 'restrict',
    icon: Ban,
    title: 'Right to Object & Restrict',
    description:
      'Object to the processing of personal contact data for marketing newsletters, technical seminars, or manufacturer updates without affecting core quotation workflows.',
  },
];

export function LegalRightsSection() {
  return (
    <FadeInView>
      <section
        id="rights-desk"
        aria-labelledby="legal-rights-heading"
        className="rounded-[16px] border border-[#e5e7eb] bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#e8c265] font-[var(--font-heading)] text-[18px] font-bold text-[#251a00]">
            5
          </span>
          <div>
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.2px] text-[#555b6e]">
              STATUTORY ENTITLEMENTS
            </p>
            <h2
              id="legal-rights-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[32px] text-[#112587] sm:text-[30px] sm:leading-[38px]"
            >
              Your Statutory Rights Under Ugandan Law
            </h2>
          </div>
        </div>

        <p className="mt-5 font-[var(--font-body)] text-[16px] leading-[26px] text-[#555b6e]">
          Under Part V of the Uganda Data Protection and Privacy Act, 2019, individuals whose
          personal data is held by Aspirel enjoy protected statutory rights which may be exercised
          free of charge.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {RIGHTS.map((right) => {
            const Icon = right.icon;
            return (
              <div key={right.id} className="rounded-[12px] bg-[#f4f5fc] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#eaedff] text-[#112587]">
                  <Icon size={18} aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[var(--font-heading)] text-[17px] font-bold text-[#112587]">
                  {right.title}
                </h3>
                <p className="mt-1.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[#555b6e]">
                  {right.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-[12px] bg-[#112587] p-6 text-white lg:flex-row lg:items-center">
          <div className="max-w-[540px]">
            <p className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1px] text-[#e8c265]">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>FORMAL DESK</span>
            </p>
            <h3 className="mt-2 font-[var(--font-heading)] text-[18px] font-bold text-white">
              Submit a Formal Statutory Request
            </h3>
            <p className="mt-1.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1]">
              Requests are logged and resolved by our Data Protection Officer within fifteen (15)
              statutory working days in compliance with PDPO regulations.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={CONTACT_INFO.emailHref}
              className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[8px] bg-[#e8c265] px-5 font-[var(--font-body)] text-[14.5px] font-semibold text-[#251a00] transition-colors hover:bg-[#dfb54c]"
            >
              <Mail size={16} aria-hidden="true" />
              <span>Email Request Desk</span>
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[8px] bg-[#2e3f9e] px-4 font-[var(--font-body)] text-[14.5px] font-medium text-white transition-colors hover:bg-[#3b4eb8]"
            >
              <Phone size={15} aria-hidden="true" />
              <span>{CONTACT_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </FadeInView>
  );
}
