import { useState } from 'react';
import bannerDocIcon from '../../assets/icons/autodesk/banner-doc.svg';
import bannerWhatsappIcon from '../../assets/icons/autodesk/banner-whatsapp.svg';
import { STICKY_PILL_LINKS } from '../../constants/autodeskData';
import { CONTACT_INFO } from '../../constants/navigation';

export function AutodeskStickyNavSection() {
  const [activePill, setActivePill] = useState<string>(STICKY_PILL_LINKS[0].id);

  return (
    <div className="w-full">
      {/* Sticky Pill Navigation Bar */}
      <nav
        aria-label="Autodesk Collections Navigation"
        className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-2 shadow-[var(--shadow-xs)]"
      >
        <div className="mx-auto flex max-w-[var(--container-width)] items-center justify-between gap-4 px-4 sm:px-8">
          <div className="flex flex-1 items-center gap-1 overflow-x-auto py-1">
            {STICKY_PILL_LINKS.map((pill) => {
              const isActive = activePill === pill.id;
              return (
                <a
                  key={pill.id}
                  href={`#${pill.id}`}
                  onClick={() => setActivePill(pill.id)}
                  className={`shrink-0 rounded-[12px] px-4 py-2 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] transition-colors ${
                    isActive
                      ? 'bg-[var(--color-secondary)] text-[var(--color-white)]'
                      : 'bg-[var(--color-surface-tint)] text-[var(--color-body)] hover:bg-[var(--color-border)]'
                  }`}
                >
                  {pill.label}
                </a>
              );
            })}
          </div>

          <div className="hidden shrink-0 items-center gap-2 pl-4 lg:flex">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-[var(--color-status-green)]"
            />
            <span className="font-[var(--font-body)] text-[13px] leading-[18px] text-[var(--color-muted)]">
              Kampala Desk Active
            </span>
          </div>
        </div>
      </nav>

      {/* Action / Quote Banner */}
      <div className="bg-[var(--color-on-dark)] py-2">
        <div className="mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-3 px-4 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-2">
            <img
              src={bannerDocIcon}
              alt=""
              width={20}
              height={18}
              aria-hidden="true"
              className="shrink-0"
            />
            <p className="font-[var(--font-body)] text-[14px] font-semibold leading-[22px] tracking-[0.16px] text-[var(--color-ink-dark)] sm:text-[16px] sm:leading-[24px]">
              Need Autodesk software? Get an official statutory quotation from Aspirel.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#autodesk-quote-form"
              className="inline-flex h-[40px] items-center justify-center rounded-[8px] bg-[var(--color-primary)] px-4 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-white)] transition-colors hover:bg-[var(--color-primary-hover)]"
            >
              Request Quote
            </a>
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[40px] items-center justify-center gap-1.5 rounded-[8px] bg-[var(--color-whatsapp)] px-4 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-white)] transition-colors hover:bg-[var(--color-whatsapp-hover)]"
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
          </div>
        </div>
      </div>
    </div>
  );
}
