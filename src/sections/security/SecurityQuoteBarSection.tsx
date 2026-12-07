import boltIcon from '../../assets/icons/security/quote-bolt.svg';
import callIcon from '../../assets/icons/security/quote-call.svg';
import whatsappIcon from '../../assets/icons/security/quote-whatsapp.svg';
import { QuoteActionBar } from '../../components/common/QuoteActionBar';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';

export function SecurityQuoteBarSection() {
  return (
    <QuoteActionBar
      ariaLabel="Quick Security Quotation"
      sectionClassName="border-b border-[#e2e8f0] bg-white/90 px-4 py-6 sm:px-8 lg:py-8"
      containerClassName="mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-5 rounded-[20px] border border-white/10 bg-gradient-to-r from-[#0f172a] via-[#111c3d] to-[#0b1644] px-6 py-5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] sm:px-8 sm:py-6 lg:flex-row lg:items-center"
      icon={
        <div className="flex size-[48px] shrink-0 items-center justify-center rounded-2xl border border-[#e8c265]/30 bg-[#e8c265]/15">
          <img
            src={boltIcon}
            alt=""
            width={18}
            height={18}
            aria-hidden="true"
            className="shrink-0 brightness-0 invert"
          />
        </div>
      }
      message={
        <div className="flex flex-col gap-0.5">
          <span className="font-[var(--font-body)] text-[10.5px] font-bold uppercase tracking-[1.3px] text-[#e8c265]">
            DIRECT SECURITY &amp; COMMS DESK
          </span>
          <h2 className="font-[var(--font-heading)] text-[17px] font-bold leading-[24px] text-white sm:text-[19px] sm:leading-[26px]">
            Need security or communications equipment?
          </h2>
          <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1]">
            Get a verified quotation from Aspirel with rapid turnaround.
          </p>
        </div>
      }
      actions={
        <>
          <Button
            href={`${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
              'Hello Aspirel, I need a quote for security or communications equipment.',
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
            size="md"
            shape="pill"
          >
            <img src={whatsappIcon} alt="" width={14} height={14} aria-hidden="true" className="brightness-0 invert" />
            <span>WhatsApp</span>
          </Button>

          <Button href={CONTACT_INFO.phoneHref} variant="glass" size="md" shape="pill">
            <img src={callIcon} alt="" width={14} height={14} aria-hidden="true" className="brightness-0 invert" />
            <span>Call</span>
          </Button>

          <Button href="#security-rfp" variant="accent" size="md" shape="pill">
            Request a Quote
          </Button>
        </>
      }
    />
  );
}
