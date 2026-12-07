import { ArrowRight, ArrowUpRight, KeyRound, RefreshCw, Users } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { LICENSING_CARDS } from '../../constants/softwareLicensingData';

const LICENSING_ICONS = [KeyRound, RefreshCw, ArrowUpRight, Users];

export function LicensingRenewalsSection() {
  return (
    <section
      id="licensing-renewals"
      aria-labelledby="licensing-renewals-heading"
      className="scroll-mt-36 bg-[var(--color-background)] py-10 lg:py-12"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="mx-auto flex max-w-[672px] flex-col items-center gap-4 text-center">
          <div className="flex flex-col items-center gap-1.5">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
              AUTODESK &amp; ENTERPRISE SOFTWARE
            </p>
            <h2
              id="licensing-renewals-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Software licensing and renewals
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
              Stay licensed, compliant and up to date without the admin. We handle new licences,
              renewals, upgrades and user changes for Autodesk, Microsoft and the design and
              business software we supply.
            </p>
          </div>

          <Button href="#closing-cta" variant="accent" className="shrink-0 !rounded-full !px-6">
            Get a licensing quote
          </Button>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LICENSING_CARDS.map((card, index) => {
            const IconComponent = LICENSING_ICONS[index % LICENSING_ICONS.length];
            return (
              <FadeInView
                key={card.id}
                delay={index * 0.06}
                className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#112587]/35 hover:shadow-md"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 group-hover:scale-x-100"
                />

                <div className="flex flex-col gap-2.5">
                  <div className="mb-1 flex items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-[#eef1fb] text-[#112587] transition-colors group-hover:bg-[#112587] group-hover:text-white">
                      <IconComponent size={22} strokeWidth={1.9} aria-hidden="true" />
                    </div>
                    <span className="font-[var(--font-heading)] text-[12px] font-bold tracking-[0.8px] text-slate-400">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-ink-dark)] transition-colors group-hover:text-[#112587]">
                    {card.title}
                  </h3>

                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    {card.description}
                  </p>
                </div>

                <a
                  href="#closing-cta"
                  className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-[#f8f9fb] px-3 py-1.5 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-primary)] transition-colors hover:bg-[#eef1fb] hover:text-[var(--color-secondary)]"
                >
                  <span>{card.footerLabel}</span>
                  <ArrowRight
                    size={13}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </a>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
