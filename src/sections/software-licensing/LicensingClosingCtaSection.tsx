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
      className="scroll-mt-36 bg-[var(--color-accent)] py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-8 rounded-[8px] bg-white/20 p-6 shadow-[var(--shadow-sm)] backdrop-blur-[4px] sm:p-10 lg:flex-row lg:items-center lg:p-14">
          <div className="flex max-w-[672px] flex-col gap-2">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-accent-text)]">
              FAST ENTERPRISE QUOTING
            </p>
            <h2
              id="licensing-closing-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-accent-text)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[45px]"
            >
              Need licences, support or a custom system?
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-accent-text)]/90 sm:text-[17px] sm:leading-[28px]">
              Tell us what software you use or need, how many users, and when your current licences
              expire. We return compliant quotation sheets with URA e-invoicing capability.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <div className="flex items-center gap-1.5">
                <img src={ctaAutodeskIcon} alt="" width={16.5} height={15.75} aria-hidden="true" />
                <span className="font-[var(--font-body)] text-[14px] font-semibold leading-[22px] text-[var(--color-accent-text)]">
                  Autodesk Authorized
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <img src={ctaTinIcon} alt="" width={13.5} height={15} aria-hidden="true" />
                <span className="font-[var(--font-body)] text-[14px] font-semibold leading-[22px] text-[var(--color-accent-text)]">
                  TIN: 1002634611
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <img src={ctaTurnaroundIcon} alt="" width={15} height={12} aria-hidden="true" />
                <span className="font-[var(--font-body)] text-[14px] font-semibold leading-[22px] text-[var(--color-accent-text)]">
                  24h Quote Turnaround
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Button
              href={`${CONTACT_INFO.emailHref}?subject=${encodeURIComponent(
                'Software Licensing / Support / Custom System Quote',
              )}`}
              variant="primary"
              className="!px-8 shadow-[var(--shadow-md)]"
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
              className="!px-6"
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
