import { QuoteActionBar } from '../../components/common/QuoteActionBar';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';
import boltIcon from '../../assets/icons/security/quote-bolt.svg';
import whatsappIcon from '../../assets/icons/security/quote-whatsapp.svg';
import callIcon from '../../assets/icons/security/quote-call.svg';

export function SecurityQuoteBarSection() {
  return (
    <QuoteActionBar
      ariaLabel="Quick Security Quotation"
      sectionClassName="border-b border-slate-200 bg-[#f8fafc]"
      containerClassName="mx-auto flex max-w-[1280px] flex-col lg:flex-row lg:items-center lg:justify-between gap-3 px-4 sm:px-6 lg:px-8 py-3.5"
      actionsClassName="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center"
      icon={
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1a2881]/10">
          <img src={boltIcon} alt="" className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      }
      message={
        <span className="text-[13.5px] font-medium text-slate-700">
          Need security or communications equipment?{' '}
          <strong className="font-semibold text-slate-900">Get a quotation from Aspirel.</strong>
        </span>
      }
      actions={
        <>
          <Button
            href="#security-rfp"
            variant="primary"
            className="col-span-2 sm:col-span-1 !h-10 w-full sm:w-auto !px-4 !text-[13px] bg-[#1a2881] hover:bg-[#142068]"
          >
            Request a Quote
          </Button>
          <a
            href={`${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
              'Hello Aspirel, I need a quote for security or communications equipment.',
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 text-[13px] font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
          >
            <img src={whatsappIcon} alt="" className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <a
            href={CONTACT_INFO.phoneHref}
            className="inline-flex h-10 w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-[13px] font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            <img src={callIcon} alt="" className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call</span>
          </a>
        </>
      }
    />
  );
}
