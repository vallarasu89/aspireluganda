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
      className="bg-[#f4f5fc] py-16 lg:py-24"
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
              <article className="flex w-full flex-col gap-5 rounded-[8px] bg-white p-6 shadow-md sm:flex-row sm:items-start sm:p-8">
                <div className="size-24 shrink-0 overflow-hidden rounded-[12px] bg-[#eaedff] shadow-xs">
                  <img
                    src={AVATAR_MAP[officer.avatarKey]}
                    alt={officer.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold tracking-[0.6px] text-[#112587] uppercase">
                    {officer.department}
                  </p>
                  <h3 className="mt-0.5 font-['Poppins'] text-lg font-bold text-[#161b2a]">
                    {officer.name}
                  </h3>
                  <p className="mt-1 text-sm leading-[22px] text-[#555b6e]">{officer.role}</p>

                  <div className="mt-4 space-y-1.5 text-sm text-[#161b2a]">
                    <a
                      href={`mailto:${officer.email}`}
                      className="flex items-center gap-2 transition-colors hover:text-[#112587]"
                    >
                      <img src={officerEmail} alt="" aria-hidden="true" className="h-3 w-3.5 shrink-0" />
                      <span className="truncate">{officer.email}</span>
                    </a>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="flex items-center gap-2 transition-colors hover:text-[#112587]"
                    >
                      <img src={officerPhone} alt="" aria-hidden="true" className="size-3.5 shrink-0" />
                      <span>{officer.extension}</span>
                    </a>
                  </div>
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
