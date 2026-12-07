import { useState } from 'react';
import bannerDocIcon from '../../assets/icons/autodesk/banner-doc.svg';
import bannerWhatsappIcon from '../../assets/icons/autodesk/banner-whatsapp.svg';
import { QuoteActionBar } from '../../components/common/QuoteActionBar';
import { StickySectionNav } from '../../components/common/StickySectionNav';
import { Button } from '../../components/ui/Button';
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
        navClassName="border-b border-[#e2e8f0] bg-white/95 py-3 shadow-[0_6px_24px_-16px_rgba(15,23,42,0.18)] backdrop-blur-md"
        containerClassName="mx-auto flex max-w-[var(--container-width)] items-center justify-between gap-4 overflow-x-auto px-4 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        listClassName="inline-flex items-center gap-1 rounded-full border border-[#e2e8f0] bg-[#f8fafc] p-1"
        pillClassName="inline-flex shrink-0 items-center rounded-full px-4 py-1.5 font-[var(--font-heading)] text-[13px] font-semibold whitespace-nowrap transition-all duration-200"
        activePillClassName="bg-[#112587] text-white shadow-xs"
        inactivePillClassName="text-[#475569] hover:bg-white hover:text-[#0f172a]"
        rightSlot={
          <div className="hidden items-center gap-2 rounded-full border border-[#bbf7d0] bg-[#f0fdf4] px-3.5 py-1.5 xl:flex">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#16a34a] opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-[#16a34a]" />
            </span>
            <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.3px] whitespace-nowrap text-[#166534]">
              Kampala Desk Active
            </span>
          </div>
        }
      />

      <QuoteActionBar
        ariaLabel="Autodesk Official Quotation"
        sectionClassName="border-b border-[#e2e8f0] bg-white/90 px-4 py-6 sm:px-8 lg:py-8"
        containerClassName="mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-5 rounded-[20px] border border-white/10 bg-gradient-to-r from-[#0f172a] via-[#111c3d] to-[#0b1644] px-6 py-5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] sm:px-8 sm:py-6 lg:flex-row lg:items-center"
        icon={
          <div className="flex size-[48px] shrink-0 items-center justify-center rounded-2xl border border-[#e8c265]/30 bg-[#e8c265]/15">
            <img
              src={bannerDocIcon}
              alt=""
              width={20}
              height={18}
              aria-hidden="true"
              className="shrink-0 brightness-0 invert"
            />
          </div>
        }
        message={
          <div className="flex flex-col gap-0.5">
            <span className="font-[var(--font-body)] text-[10.5px] font-bold uppercase tracking-[1.3px] text-[#e8c265]">
              AUTHORIZED AUTODESK DESK
            </span>
            <h2 className="font-[var(--font-heading)] text-[17px] font-bold leading-[24px] text-white sm:text-[19px] sm:leading-[26px]">
              Need Autodesk software? Get an official statutory quotation from Aspirel.
            </h2>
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
                src={bannerWhatsappIcon}
                alt=""
                width={15}
                height={15}
                aria-hidden="true"
              />
              <span>WhatsApp Us</span>
            </Button>

            <Button href="#autodesk-quote-form" variant="accent" size="md" shape="pill">
              Request Quote
            </Button>
          </>
        }
      />
    </div>
  );
}
