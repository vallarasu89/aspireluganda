import { User } from 'lucide-react';
import officerEmail from '../../assets/icons/contact/officer-email.svg';
import officerPhone from '../../assets/icons/contact/officer-phone.svg';
import officerCyril from '../../assets/images/contact/officer-cyril.png';
import officerOscar from '../../assets/images/contact/officer-oscar.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CONCIERGE_OFFICERS } from '../../constants/contactData';
import { CONTACT_INFO } from '../../constants/navigation';
import type { ConciergeOfficer } from '../../types/contact';

const AVATAR_MAP: Record<ConciergeOfficer['avatarKey'], string> = {
  cyril: officerCyril,
  oscar: officerOscar,
};

export function CustomerConciergeSection() {
  return (
    <section
      id="customers"
      aria-labelledby="concierge-heading"
      className="bg-[#f4f5fc] py-6 lg:py-8"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[672px] text-center">
          <p className="text-xs font-bold tracking-[0.6px] text-[#112587] uppercase">
            Account Management &amp; Support
          </p>
          <h2
            id="concierge-heading"
            className="mt-2 font-['Poppins'] text-3xl font-bold tracking-[-0.36px] text-[#161b2a] sm:text-[36px] sm:leading-[44px]"
          >
            Existing Customer Concierge
          </h2>
          <p className="mt-2 text-base leading-[26px] text-[#555b6e]">
            Already have an active procurement contract or software license? Contact your
            designated executive directly.
          </p>
        </FadeInView>

        <div className="mx-auto mt-12 grid max-w-[896px] grid-cols-1 gap-6 md:grid-cols-2">
          {CONCIERGE_OFFICERS.map((officer, index) => (
            <FadeInView key={officer.id} delay={index * 0.06} className="flex">
              <article className="group flex w-full flex-col justify-between gap-5 rounded-2xl border border-slate-800 bg-slate-900 p-6 text-white shadow-md transition-all duration-200 hover:-translate-y-1 hover:border-[#e8c265]/50 hover:shadow-lg sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border-2 border-[#e8c265]/40 bg-slate-800 text-[#e8c265]">
                    <User size={28} strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded-full border border-[#e8c265]/40 bg-[#e8c265]/15 px-2.5 py-0.5 text-[10.5px] font-bold tracking-[0.8px] text-[#e8c265] uppercase">
                      {officer.department}
                    </span>
                    <h3 className="mt-2 font-['Poppins'] text-lg font-bold text-white">
                      {officer.name}
                    </h3>
                    <p className="mt-1 text-sm leading-[22px] text-slate-300">{officer.role}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2 border-t border-slate-800 pt-4 text-xs font-medium sm:grid-cols-2">
                  <a
                    href={`mailto:${officer.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-slate-200 transition-colors hover:border-[#e8c265]/60 hover:bg-slate-800 hover:text-white"
                  >
                    <img
                      src={officerEmail}
                      alt=""
                      aria-hidden="true"
                      className="h-3 w-3.5 shrink-0 brightness-0 invert"
                    />
                    <span className="truncate">{officer.email}</span>
                  </a>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-slate-200 transition-colors hover:border-[#e8c265]/60 hover:bg-slate-800 hover:text-white"
                  >
                    <img
                      src={officerPhone}
                      alt=""
                      aria-hidden="true"
                      className="size-3.5 shrink-0 brightness-0 invert"
                    />
                    <span>{officer.extension}</span>
                  </a>
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
