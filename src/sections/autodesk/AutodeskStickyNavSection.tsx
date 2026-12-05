import { useState } from 'react';
import bannerDocIcon from '../../assets/icons/autodesk/banner-doc.svg';
import bannerWhatsappIcon from '../../assets/icons/autodesk/banner-whatsapp.svg';
import { QuoteActionBar } from '../../components/common/QuoteActionBar';
import { StickySectionNav } from '../../components/common/StickySectionNav';
import { STICKY_PILL_LINKS } from '../../constants/autodeskData';
import { CONTACT_INFO } from '../../constants/navigation';

const AUTODESK_NAV_ITEMS = STICKY_PILL_LINKS.map((pill) => ({
  id: pill.id,
  label: pill.label,
  href: `#${pill.id}`,
}));

export function AutodeskStickyNavSection() {
  const [activePill, setActivePill] = useState<string>(STICKY_PILL_LINKS[0].id);

  return (
    <div className="w-full">
      <StickySectionNav
        ariaLabel="Autodesk Collections Navigation"
        items={AUTODESK_NAV_ITEMS}
        activeId={activePill}
        onSelect={setActivePill}
        navClassName="border-b border-[#e5e7eb] bg-white py-2 shadow-[0_4px_14px_-6px_rgba(15,23,42,0.06)]"
        containerClassName="mx-auto flex max-w-[var(--container-width)] items-center justify-between gap-2 px-4 sm:px-8"
        listClassName="flex flex-nowrap items-center gap-1.5 py-0.5"
        pillClassName="shrink-0 whitespace-nowrap rounded-[8px] border px-3 py-1.5 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.3px] transition-all duration-200 sm:px-3.5"
        activePillClassName="border-[#112587] bg-[#112587] text-white shadow-xs"
        inactivePillClassName="border-[#e5e7eb] bg-[#f8f9fb] text-[#4b5563] hover:border-[#112587]/40 hover:bg-white hover:text-[#112587]"
        scrollableWithArrows
        rightSlot={
          <div className="hidden shrink-0 items-center gap-2 pl-4 lg:flex">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#1e8e5a] opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-[#1e8e5a]" />
            </span>
            <span className="font-[var(--font-body)] text-[13px] font-medium leading-[18px] text-[#4b5563]">
              Kampala Desk Active
            </span>
          </div>
        }
      />

      <QuoteActionBar
        ariaLabel="Autodesk Official Quotation"
        sectionClassName="border-b border-[#e5e7eb] bg-[#f8f9fb] py-3"
        containerClassName="mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-3 px-4 sm:px-8 lg:flex-row lg:items-center"
        actionsClassName="grid w-full grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:w-auto lg:items-center"
        icon={
          <img
            src={bannerDocIcon}
            alt=""
            width={20}
            height={18}
            aria-hidden="true"
            className="shrink-0"
          />
        }
        message={
          <p className="font-[var(--font-body)] text-[14px] font-semibold leading-[22px] tracking-[0.16px] text-[#161b2a] sm:text-[15.5px] sm:leading-[24px]">
            Need Autodesk software? Get an official statutory quotation from Aspirel.
          </p>
        }
        actions={
          <>
            <a
              href="#autodesk-quote-form"
              className="inline-flex h-[40px] w-full items-center justify-center rounded-[6px] bg-[#112587] px-4 font-[var(--font-heading)] text-[13px] font-semibold leading-[20px] whitespace-nowrap text-white transition-colors hover:bg-[#0d1d6b] lg:w-auto lg:px-5 lg:text-[13.5px]"
            >
              Request Quote
            </a>
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[40px] w-full items-center justify-center gap-1.5 rounded-[6px] bg-[var(--color-whatsapp)] px-4 font-[var(--font-heading)] text-[13px] font-semibold leading-[20px] whitespace-nowrap text-white transition-colors hover:bg-[var(--color-whatsapp-hover)] lg:w-auto lg:px-5 lg:text-[13.5px]"
            >
              <img
                src={bannerWhatsappIcon}
                alt=""
                width={15}
                height={15}
                aria-hidden="true"
              />
              <span>WhatsApp Us</span>
            </a>
          </>
        }
      />
    </div>
  );
}
