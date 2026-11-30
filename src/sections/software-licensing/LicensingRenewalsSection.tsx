import licArrowIcon from '../../assets/icons/software-licensing/lic-arrow.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { LICENSING_CARDS } from '../../constants/softwareLicensingData';

export function LicensingRenewalsSection() {
  return (
    <section
      id="licensing-renewals"
      aria-labelledby="licensing-renewals-heading"
      className="scroll-mt-36 bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-[672px] flex-col gap-1.5">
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

          <Button href="#closing-cta" variant="accent" className="shrink-0 !px-6">
            Get a licensing quote
          </Button>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LICENSING_CARDS.map((card, index) => (
            <FadeInView
              key={card.id}
              delay={index * 0.06}
              className="flex flex-col justify-between gap-6 rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)]"
            >
              <div className="flex flex-col gap-2">
                <div className="mb-2 flex size-12 items-center justify-center rounded-[8px] bg-[var(--color-surface-tint)]">
                  <img
                    src={card.icon}
                    alt=""
                    width={card.iconWidth}
                    height={card.iconHeight}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                  {card.title}
                </h3>

                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  {card.description}
                </p>
              </div>

              <a
                href="#closing-cta"
                className="inline-flex items-center gap-1.5 pt-2 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-primary)] transition-colors hover:text-[var(--color-secondary)]"
              >
                <span>{card.footerLabel}</span>
                <img src={licArrowIcon} alt="" width={11} height={11} aria-hidden="true" />
              </a>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
