import quoteBarDocIcon from '../../assets/icons/technology/quote-bar-doc.svg';
import quoteBarBtnDocIcon from '../../assets/icons/technology/quote-bar-btn-doc.svg';
import quoteBarWhatsappIcon from '../../assets/icons/technology/quote-bar-whatsapp.svg';
import quoteBarPhoneIcon from '../../assets/icons/technology/quote-bar-phone.svg';
import { CONTACT_INFO } from '../../constants/navigation';

export function TechQuoteBarSection() {
  return (
    <section
      aria-label="Quick technology quotation bar"
      className="bg-[var(--color-cream)] shadow-[var(--shadow-xs)]"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-4 px-4 py-4 sm:px-8 lg:flex-row lg:items-center">
        <div className="flex items-center gap-4">
          <div className="flex size-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-accent-light)]">
            <img
              src={quoteBarDocIcon}
              alt=""
              width={14.67}
              height={18.33}
              aria-hidden="true"
              className="shrink-0"
            />
          </div>
          <div>
            <p className="font-[var(--font-heading)] text-[18px] font-bold leading-[22.5px] text-[var(--color-ink-dark)]">
              Need technology products?
            </p>
            <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
              Get a verified institutional quotation from Aspirel with rapid turnaround.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="#tech-quote"
            className="inline-flex h-[40px] items-center justify-center gap-1.5 rounded-[4px] bg-[var(--color-primary)] px-4 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-white)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            <img
              src={quoteBarBtnDocIcon}
              alt=""
              width={12}
              height={15}
              aria-hidden="true"
              className="shrink-0"
            />
            <span>Request a Quote</span>
          </a>

          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[40px] items-center justify-center gap-1.5 rounded-[4px] bg-[var(--color-whatsapp)] px-4 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-white)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-whatsapp-hover)]"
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
          </a>

          <a
            href={CONTACT_INFO.phoneHref}
            className="inline-flex h-[40px] items-center justify-center gap-1.5 rounded-[4px] bg-[var(--color-surface)] px-4 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-primary)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--color-surface-alt)]"
          >
            <img
              src={quoteBarPhoneIcon}
              alt=""
              width={13.5}
              height={13.5}
              aria-hidden="true"
              className="shrink-0"
            />
            <span>{CONTACT_INFO.phone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
