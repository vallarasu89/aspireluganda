import quoteBarBtnDocIcon from '../../assets/icons/technology/quote-bar-btn-doc.svg';
import quoteBarDocIcon from '../../assets/icons/technology/quote-bar-doc.svg';
import quoteBarPhoneIcon from '../../assets/icons/technology/quote-bar-phone.svg';
import quoteBarWhatsappIcon from '../../assets/icons/technology/quote-bar-whatsapp.svg';
import { QuoteActionBar } from '../../components/common/QuoteActionBar';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';

export function TechQuoteBarSection() {
  return (
    <QuoteActionBar
      ariaLabel="Quick technology quotation bar"
      sectionClassName="border-b border-[#e2e8f0] bg-white/90 px-4 py-6 sm:px-8 lg:py-8"
      containerClassName="mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-5 rounded-[20px] border border-white/10 bg-gradient-to-r from-[#0f172a] via-[#111c3d] to-[#0b1644] px-6 py-5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] sm:px-8 sm:py-6 lg:flex-row lg:items-center"
      icon={
        <div className="flex size-[48px] shrink-0 items-center justify-center rounded-2xl border border-[#e8c265]/30 bg-[#e8c265]/15">
          <img
            src={quoteBarDocIcon}
            alt=""
            width={16}
            height={20}
            aria-hidden="true"
            className="shrink-0 brightness-0 invert"
          />
        </div>
      }
      message={
        <div className="flex flex-col gap-0.5">
          <span className="font-[var(--font-body)] text-[10.5px] font-bold uppercase tracking-[1.3px] text-[#e8c265]">
            DIRECT TECHNOLOGY &amp; IT DESK
          </span>
          <h2 className="font-[var(--font-heading)] text-[17px] font-bold leading-[24px] text-white sm:text-[19px] sm:leading-[26px]">
            Need technology products?
          </h2>
          <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1]">
            Get a verified institutional quotation from Aspirel with rapid turnaround.
          </p>
        </div>
      }
      actions={
        <>
          <Button
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
            size="md"
            shape="pill"
          >
            <img
              src={quoteBarWhatsappIcon}
              alt=""
              width={15}
              height={15}
              aria-hidden="true"
              className="shrink-0"
            />
            <span>WhatsApp Us</span>
          </Button>

          <Button href={CONTACT_INFO.phoneHref} variant="glass" size="md" shape="pill">
            <img
              src={quoteBarPhoneIcon}
              alt=""
              width={14}
              height={14}
              aria-hidden="true"
              className="shrink-0 brightness-0 invert"
            />
            <span>{CONTACT_INFO.phone}</span>
          </Button>

          <Button href="#tech-quote" variant="accent" size="md" shape="pill">
            <img
              src={quoteBarBtnDocIcon}
              alt=""
              width={12}
              height={15}
              aria-hidden="true"
              className="shrink-0 brightness-0"
            />
            <span>Request a Quote</span>
          </Button>
        </>
      }
    />
  );
}
