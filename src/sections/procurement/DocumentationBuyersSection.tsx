import docCheckIcon from '../../assets/icons/procurement/doc-check.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { PROCUREMENT_DOC_ITEMS } from '../../constants/procurementData';

export function DocumentationBuyersSection() {
  return (
    <section
      id="documentation"
      aria-labelledby="documentation-heading"
      className="scroll-mt-36 bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-14 px-4 sm:px-8">
        <FadeInView className="flex max-w-[768px] flex-col gap-2">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
            INSTITUTIONAL COMPLIANCE
          </p>
          <h2
            id="documentation-heading"
            className="font-[var(--font-heading)] text-[28px] font-semibold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Documentation for Public &amp; Donor-Funded Buyers
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            We understand that institutional procurement decisions stand or fall on transparent
            audit documentation. Every quotation and delivery packet includes comprehensive
            governance packages.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCUREMENT_DOC_ITEMS.map((doc, idx) => (
            <FadeInView
              key={doc.id}
              delay={idx * 0.05}
              className="flex flex-col justify-between gap-4 rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)]"
            >
              <div className="flex flex-col gap-4">
                <div className="flex size-10 items-center justify-center rounded-[4px] bg-[var(--color-surface-tint)]">
                  <img
                    src={doc.icon}
                    alt=""
                    width={doc.iconWidth}
                    height={doc.iconHeight}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                  {doc.title}
                </h3>
                <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                  {doc.description}
                </p>
              </div>

              <ul className="flex flex-col gap-1.5 pt-1">
                {doc.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2">
                    <img
                      src={docCheckIcon}
                      alt=""
                      width={10.87}
                      height={8.02}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                    <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-body)]">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
