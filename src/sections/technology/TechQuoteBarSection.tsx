import quoteBarDocIcon from '../../assets/icons/technology/quote-bar-doc.svg';
import quoteBarBtnDocIcon from '../../assets/icons/technology/quote-bar-btn-doc.svg';
import quoteBarWhatsappIcon from '../../assets/icons/technology/quote-bar-whatsapp.svg';
import quoteBarPhoneIcon from '../../assets/icons/technology/quote-bar-phone.svg';
import { QuoteActionBar } from '../../components/common/QuoteActionBar';
import { CONTACT_INFO } from '../../constants/navigation';

export function TechQuoteBarSection() {
  return (
    <QuoteActionBar
      ariaLabel="Quick technology quotation bar"
      sectionClassName="border-b border-[#e5e7eb] bg-[#f8f9fb] py-3"
      containerClassName="mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-3 px-4 sm:px-8 lg:flex-row lg:items-center"
      actionsClassName="grid w-full grid-cols-1 gap-2 sm:grid-cols-3 lg:flex lg:w-auto lg:items-center"
      icon={
        <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-[#112587]/15 bg-white shadow-xs">
          <img
            src={quoteBarDocIcon}
            alt=""
            width={14.67}
            height={18.33}
            aria-hidden="true"
            className="shrink-0"
          />
        </div>
      }
      message={
        <div>
          <p className="font-[var(--font-heading)] text-[15px] font-bold leading-[22px] text-[#161b2a] sm:text-[16px]">
            Need technology products?
          </p>
          <p className="font-[var(--font-body)] text-[13.5px] leading-[20px] text-[#4b5563]">
            Get a verified institutional quotation from Aspirel with rapid turnaround.
          </p>
        </div>
      }
      actions={
        <>
          <a
            href="#tech-quote"
            className="inline-flex h-[40px] w-full items-center justify-center gap-1.5 rounded-[6px] bg-[#112587] px-4 font-[var(--font-heading)] text-[13px] font-semibold leading-[20px] whitespace-nowrap text-white transition-colors hover:bg-[#0d1d6b] lg:w-auto lg:px-5 lg:text-[13.5px]"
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
            className="inline-flex h-[40px] w-full items-center justify-center gap-1.5 rounded-[6px] bg-[var(--color-whatsapp)] px-4 font-[var(--font-heading)] text-[13px] font-semibold leading-[20px] whitespace-nowrap text-white transition-colors hover:bg-[var(--color-whatsapp-hover)] lg:w-auto lg:px-5 lg:text-[13.5px]"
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
            className="inline-flex h-[40px] w-full items-center justify-center gap-1.5 rounded-[6px] border border-[#e5e7eb] bg-white px-4 font-[var(--font-heading)] text-[13px] font-semibold leading-[20px] whitespace-nowrap text-[#112587] shadow-xs transition-colors hover:border-[#112587]/40 hover:bg-[#f8f9fb] lg:w-auto lg:text-[13.5px]"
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
        </>
      }
    />
  );
}
