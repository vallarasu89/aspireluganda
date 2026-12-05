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
      sectionClassName="border-b border-[#e2e8f0] bg-[#f8fafc]/90"
      containerClassName="mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-4 px-4 py-4 sm:px-8 lg:flex-row lg:items-center"
      icon={
        <div className="flex size-[42px] shrink-0 items-center justify-center rounded-full bg-[#112587]">
          <img
            src={quoteBarLayersIcon}
            alt=""
            width={18.25}
            height={15}
            aria-hidden="true"
            className="shrink-0"
          />
        </div>
      }
      message={
        <div>
          <h2 className="font-[var(--font-heading)] text-[17px] font-bold leading-[24px] text-[#0f172a] sm:text-[18px] sm:leading-[26px]">
            Need construction supplies? Get a quotation from Aspirel.
          </h2>
          <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#475569]">
            Upload an itemized Bill of Quantities or request certified product data sheets.
          </p>
        </div>
      }
      actions={
        <>
          <Button href="#project-supply" variant="primary" size="md" shape="pill">
            <img
              src={quoteBarBoqIcon}
              alt=""
              width={13.5}
              height={13.5}
              aria-hidden="true"
              className="shrink-0"
            />
            <span>Consolidate BOQ</span>
          </Button>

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
        </>
      }
    />
  );
}
