import quoteBarArrowIcon from '../../assets/icons/industrial/quote-bar-arrow.svg';
import quoteBarLayersIcon from '../../assets/icons/industrial/quote-bar-layers.svg';
import quoteBarWhatsappIcon from '../../assets/icons/industrial/quote-bar-whatsapp.svg';
import { QuoteActionBar } from '../../components/common/QuoteActionBar';
import { CONTACT_INFO } from '../../constants/navigation';

export function IndustrialQuoteBarSection() {
  return (
    <QuoteActionBar
      id="quote-bar"
      ariaLabel="Quick Industrial Quotation"
      sectionClassName="bg-[var(--color-cream)] px-4 py-4 shadow-[var(--shadow-xs)] sm:px-8"
      containerClassName="mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-4 lg:flex-row lg:items-center"
      icon={
        <div className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-accent-light)] shadow-[var(--shadow-xs)]">
          <img
            src={quoteBarLayersIcon}
            alt=""
            width={22}
            height={16}
            aria-hidden="true"
          />
        </div>
      }
      message={
        <div className="flex flex-col">
          <h2 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
            Need industrial or safety supplies?
          </h2>
          <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
            Get an itemized institutional quotation from Aspirel with rapid turnaround for Uganda
            and regional sites.
          </p>
        </div>
      }
      actions={
        <>
          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[8px] bg-[var(--color-whatsapp)] px-4 font-[var(--font-heading)] text-[14px] font-normal leading-[20px] tracking-[0.28px] text-[var(--color-white)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-whatsapp-hover)]"
          >
            <img
              src={quoteBarWhatsappIcon}
              alt=""
              width={15}
              height={15}
              aria-hidden="true"
            />
            <span>WhatsApp Dispatch</span>
          </a>

          <a
            href="#get-a-quote"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[8px] bg-[var(--color-primary)] px-6 font-[var(--font-heading)] text-[14px] font-normal leading-[20px] tracking-[0.28px] text-[var(--color-white)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            <span>Submit Spec List</span>
            <img
              src={quoteBarArrowIcon}
              alt=""
              width={10.67}
              height={10.67}
              aria-hidden="true"
            />
          </a>
        </>
      }
    />
  );
}
