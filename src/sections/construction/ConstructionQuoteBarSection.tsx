import quoteBarBoqIcon from '../../assets/icons/construction/quote-bar-boq.svg';
import quoteBarLayersIcon from '../../assets/icons/construction/quote-bar-layers.svg';
import quoteBarWhatsappIcon from '../../assets/icons/construction/quote-bar-whatsapp.svg';
import { QuoteActionBar } from '../../components/common/QuoteActionBar';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';

export function ConstructionQuoteBarSection() {
  return (
    <QuoteActionBar
      id="quote-bar"
      ariaLabel="Construction BOQ quotation bar"
      sectionClassName="border-b border-[#e2e8f0] bg-white/90 px-4 py-6 sm:px-8 lg:py-8"
      containerClassName="mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-5 rounded-[20px] border border-white/10 bg-gradient-to-r from-[#0f172a] via-[#111c3d] to-[#0b1644] px-6 py-5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] sm:px-8 sm:py-6 lg:flex-row lg:items-center"
      icon={
        <div className="flex size-[48px] shrink-0 items-center justify-center rounded-2xl border border-[#e8c265]/30 bg-[#e8c265]/15">
          <img
            src={quoteBarLayersIcon}
            alt=""
            width={20}
            height={16}
            aria-hidden="true"
            className="shrink-0 brightness-0 invert"
          />
        </div>
      }
      message={
        <div className="flex flex-col gap-0.5">
          <span className="font-[var(--font-body)] text-[10.5px] font-bold uppercase tracking-[1.3px] text-[#e8c265]">
            DIRECT CIVIL &amp; BOQ DESK
          </span>
          <h2 className="font-[var(--font-heading)] text-[17px] font-bold leading-[24px] text-white sm:text-[19px] sm:leading-[26px]">
            Need construction supplies? Get a quotation from Aspirel.
          </h2>
          <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#cbd5e1]">
            Upload an itemized Bill of Quantities or request certified product data sheets.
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
              width={14}
              height={14}
              aria-hidden="true"
              className="shrink-0"
            />
            <span>WhatsApp Engineer</span>
          </Button>

          <Button href="#project-supply" variant="accent" size="md" shape="pill">
            <img
              src={quoteBarBoqIcon}
              alt=""
              width={14}
              height={14}
              aria-hidden="true"
              className="shrink-0 brightness-0"
            />
            <span>Consolidate BOQ</span>
          </Button>
        </>
      }
    />
  );
}
