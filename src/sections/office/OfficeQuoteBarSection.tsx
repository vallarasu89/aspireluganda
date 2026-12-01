import quoteCallIcon from '../../assets/icons/office/quote-call.svg';
import quoteLayersIcon from '../../assets/icons/office/quote-layers.svg';
import quoteWhatsappIcon from '../../assets/icons/office/quote-whatsapp.svg';
import { QuoteActionBar } from '../../components/common/QuoteActionBar';
import { CONTACT_INFO } from '../../constants/navigation';

export function OfficeQuoteBarSection() {
  return (
    <QuoteActionBar
      ariaLabel="Quick Office & Event Quotation"
      sectionClassName="bg-[var(--color-cream)] py-2 shadow-[var(--shadow-md)]"
      containerClassName="mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-3 px-4 sm:px-8 lg:flex-row lg:items-center"
      icon={
        <img
          src={quoteLayersIcon}
          alt=""
          width={20}
          height={18}
          aria-hidden="true"
          className="shrink-0"
        />
      }
      message={
        <p className="font-[var(--font-body)] text-[15px] font-semibold leading-[24px] text-[var(--color-ink-dark)] sm:text-[16px] sm:leading-[26px]">
          Need office or event supplies? Get a quotation from Aspirel.
        </p>
      }
      actions={
        <>
          <a
            href="#corporate-orders"
            className="inline-flex h-10 items-center justify-center rounded-[4px] bg-[var(--color-primary)] px-4 font-[var(--font-heading)] text-[14px] font-normal leading-[20px] tracking-[0.28px] text-[var(--color-white)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            Request a Quote
          </a>

          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[4px] bg-[var(--color-whatsapp)] px-4 font-[var(--font-heading)] text-[14px] font-normal leading-[20px] tracking-[0.28px] text-[var(--color-white)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-whatsapp-hover)]"
          >
            <img
              src={quoteWhatsappIcon}
              alt=""
              width={15}
              height={15}
              aria-hidden="true"
            />
            <span>WhatsApp</span>
          </a>

          <a
            href={CONTACT_INFO.phoneHref}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[4px] bg-[var(--color-surface)] px-4 font-[var(--font-heading)] text-[14px] font-normal leading-[20px] tracking-[0.28px] text-[var(--color-primary)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-surface-alt)]"
          >
            <img
              src={quoteCallIcon}
              alt=""
              width={13.5}
              height={13.5}
              aria-hidden="true"
            />
            <span>Call</span>
          </a>
        </>
      }
    />
  );
}
