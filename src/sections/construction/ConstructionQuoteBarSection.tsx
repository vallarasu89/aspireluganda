import quoteBarBoqIcon from '../../assets/icons/construction/quote-bar-boq.svg';
import quoteBarLayersIcon from '../../assets/icons/construction/quote-bar-layers.svg';
import quoteBarWhatsappIcon from '../../assets/icons/construction/quote-bar-whatsapp.svg';
import { CONTACT_INFO } from '../../constants/navigation';

export function ConstructionQuoteBarSection() {
  return (
    <section
      id="quote-bar"
      aria-label="Construction BOQ quotation bar"
      className="bg-[var(--color-surface-tint)]"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-4 px-4 py-4 sm:px-8 lg:flex-row lg:items-center">
        <div className="flex items-center gap-4">
          <div className="flex size-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-primary)]">
            <img
              src={quoteBarLayersIcon}
              alt=""
              width={18.25}
              height={15}
              aria-hidden="true"
              className="shrink-0"
            />
          </div>
          <div>
            <h2 className="font-[var(--font-heading)] text-[17px] font-semibold leading-[24px] text-[var(--color-ink-dark)] sm:text-[18px] sm:leading-[26px]">
              Need construction supplies? Get a quotation from Aspirel.
            </h2>
            <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
              Upload an itemized Bill of Quantities or request certified product data sheets.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="#project-supply"
            className="inline-flex h-[44px] items-center justify-center gap-1.5 rounded-[4px] bg-[var(--color-primary)] px-4 font-[var(--font-body)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-[var(--color-white)] transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            <img
              src={quoteBarBoqIcon}
              alt=""
              width={13.5}
              height={13.5}
              aria-hidden="true"
              className="shrink-0"
            />
            <span>Consolidate BOQ</span>
          </a>

          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[44px] items-center justify-center gap-1.5 rounded-[4px] bg-[var(--color-whatsapp)] px-4 font-[var(--font-body)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-[var(--color-white)] transition-colors hover:bg-[var(--color-whatsapp-hover)]"
          >
            <img
              src={quoteBarWhatsappIcon}
              alt=""
              width={15}
              height={15}
              aria-hidden="true"
              className="shrink-0"
            />
            <span>WhatsApp Desk</span>
          </a>
        </div>
      </div>
    </section>
  );
}
