import quoteCallIcon from '../../assets/icons/office/quote-call.svg';
import quoteLayersIcon from '../../assets/icons/office/quote-layers.svg';
import quoteWhatsappIcon from '../../assets/icons/office/quote-whatsapp.svg';
import { QuoteActionBar } from '../../components/common/QuoteActionBar';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';

export function OfficeQuoteBarSection() {
  return (
    <QuoteActionBar
      ariaLabel="Quick Office & Event Quotation"
      sectionClassName="border-b border-[#e2e8f0] bg-[#f8fafc]/90 py-4"
      containerClassName="mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-4 px-4 sm:px-8 lg:flex-row lg:items-center"
      icon={
        <div className="flex size-[42px] shrink-0 items-center justify-center rounded-full bg-[#112587]">
          <img
            src={quoteLayersIcon}
            alt=""
            width={20}
            height={18}
            aria-hidden="true"
            className="shrink-0 brightness-0 invert"
          />
        </div>
      }
      message={
        <p className="font-[var(--font-heading)] text-[16px] font-bold leading-[24px] text-[#0f172a] sm:text-[17px]">
          Need office or event supplies? Get a quotation from Aspirel.
        </p>
      }
      actions={
        <>
          <Button href="#corporate-orders" variant="primary" size="md" shape="pill">
            Request a Quote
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
              src={quoteWhatsappIcon}
              alt=""
              width={15}
              height={15}
              aria-hidden="true"
            />
            <span>WhatsApp</span>
          </Button>

          <Button href={CONTACT_INFO.phoneHref} variant="outline" size="md" shape="pill">
            <img
              src={quoteCallIcon}
              alt=""
              width={13.5}
              height={13.5}
              aria-hidden="true"
            />
            <span>Call</span>
          </Button>
        </>
      }
    />
  );
}
