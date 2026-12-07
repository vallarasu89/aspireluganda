import ctaAutodeskIcon from '../../assets/icons/software-licensing/cta-autodesk.svg';
import ctaTinIcon from '../../assets/icons/software-licensing/cta-tin.svg';
import ctaTurnaroundIcon from '../../assets/icons/software-licensing/cta-turnaround.svg';
import ctaWhatsappIcon from '../../assets/icons/software-licensing/cta-whatsapp.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';

export function LicensingClosingCtaSection() {
  return (
    <section
      id="closing-cta"
      aria-labelledby="licensing-closing-heading"
      className="scroll-mt-36 bg-[#f8f9fb] pt-8 pb-4 lg:pt-10 lg:pb-6"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="flex flex-col items-center gap-5 rounded-3xl bg-gradient-to-br from-[#112587] via-[#0f2175] to-[#0b164d] p-6 text-center text-white shadow-lg sm:p-8 lg:p-10">
          <div className="flex max-w-[720px] flex-col items-center gap-3">
            <span className="inline-block rounded-full border border-[#e8c265]/40 bg-[#e8c265]/15 px-3.5 py-1 font-[var(--font-body)] text-[11px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[#e8c265]">
              FAST ENTERPRISE QUOTING
            </span>
            <h2
              id="licensing-closing-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-white sm:text-[34px] sm:leading-[42px] lg:text-[38px] lg:leading-[46px]"
            >
              Need licences, support or a custom system?
            </h2>
            <p className="font-[var(--font-body)] text-[15.5px] leading-[25px] text-slate-200 sm:text-[17px] sm:leading-[28px]">
              Tell us what software you use or need, how many users, and when your current licences
              expire. We return compliant quotation sheets with URA e-invoicing capability.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5">
                <img
                  src={ctaAutodeskIcon}
                  alt=""
                  width={16.5}
                  height={15.75}
                  aria-hidden="true"
                  className="brightness-0 invert"
                />
                <span className="font-[var(--font-body)] text-[13px] font-semibold leading-[18px] text-white">
                  Autodesk Authorized
                </span>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5">
                <img
                  src={ctaTinIcon}
                  alt=""
                  width={13.5}
                  height={15}
                  aria-hidden="true"
                  className="brightness-0 invert"
                />
                <span className="font-[var(--font-body)] text-[13px] font-semibold leading-[18px] text-white">
                  TIN: 1002634611
                </span>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5">
                <img
                  src={ctaTurnaroundIcon}
                  alt=""
                  width={15}
                  height={12}
                  aria-hidden="true"
                  className="brightness-0 invert"
                />
                <span className="font-[var(--font-body)] text-[13px] font-semibold leading-[18px] text-white">
                  24h Quote Turnaround
                </span>
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col sm:w-auto sm:flex-row sm:items-center justify-center gap-3 sm:gap-4 pt-1">
            <Button
              href={`${CONTACT_INFO.emailHref}?subject=${encodeURIComponent(
                'Software Licensing / Support / Custom System Quote',
              )}`}
              variant="accent"
              className="!rounded-full !px-8 shadow-[var(--shadow-md)]"
            >
              Request a Quote
            </Button>

            <Button
              href={`${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
                'Hello Aspirel, I need assistance with software licensing, support, or a custom system.',
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              className="!rounded-full !px-6"
            >
              <img src={ctaWhatsappIcon} alt="" width={17} height={17} aria-hidden="true" />
              <span>WhatsApp</span>
            </Button>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
