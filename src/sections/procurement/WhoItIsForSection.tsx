import serveArrowIcon from '../../assets/icons/procurement/serve-arrow.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { PROCUREMENT_AUDIENCES } from '../../constants/procurementData';

export function WhoItIsForSection() {
  return (
    <section
      id="who-its-for"
      aria-labelledby="who-its-for-heading"
      className="scroll-mt-36 bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-14 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-[672px] flex-col gap-1.5">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
              TAILORED MANDATES
            </p>
            <h2
              id="who-its-for-heading"
              className="font-[var(--font-heading)] text-[28px] font-semibold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Who Aspirel Procurement Serves
            </h2>
          </div>

          <p className="max-w-[448px] font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Structured procurement frameworks engineered to meet rigorous compliance thresholds
            across public, commercial, and multinational sectors.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCUREMENT_AUDIENCES.map((item, idx) => (
            <FadeInView
              key={item.id}
              delay={idx * 0.05}
              className="flex flex-col justify-between gap-6 rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)]"
            >
              <div className="flex flex-col gap-4">
                <div className="flex size-12 items-center justify-center rounded-[8px] bg-[var(--color-surface-tint)]">
                  <img
                    src={item.icon}
                    alt=""
                    width={item.iconWidth}
                    height={item.iconHeight}
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                    {item.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>
              </div>

              <a
                href="#get-a-quote"
                className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
              >
                <span>{item.linkLabel}</span>
                <img
                  src={serveArrowIcon}
                  alt=""
                  width={10.67}
                  height={10.67}
                  aria-hidden="true"
                />
              </a>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
