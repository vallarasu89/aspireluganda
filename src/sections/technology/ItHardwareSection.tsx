import { FadeInView } from '../../components/common/MotionPrimitives';
import { IT_HARDWARE_ITEMS } from '../../constants/technologyData';

export function ItHardwareSection() {
  return (
    <section
      id="it-hardware"
      aria-labelledby="it-hardware-heading"
      className="scroll-mt-36 bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-1">
            <p className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-electric)]">
              COMMERCIAL GRADE ENDPOINTS
            </p>
            <h2
              id="it-hardware-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              IT Hardware &amp; Corporate Devices
            </h2>
          </div>

          <p className="max-w-[448px] font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Procurement of authentic brand hardware with standard OEM warranties, pre-configuration,
            and direct site delivery across Uganda.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {IT_HARDWARE_ITEMS.map((item, index) => (
            <FadeInView key={item.id} delay={index * 0.05} className="flex">
              <article className="flex w-full flex-col justify-between rounded-[8px] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-xs)] transition-shadow duration-200 hover:shadow-[var(--shadow-md)]">
                <div className="flex flex-col gap-1 pb-4">
                  <div className="h-[190.5px] w-full overflow-hidden rounded-[4px] bg-[var(--color-surface-tint)]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      width={254}
                      height={190.5}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>

                  <p className="pt-3 font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.48px] text-[var(--color-electric)]">
                    {item.brands}
                  </p>

                  <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-ink-dark)]">
                    {item.title}
                  </h3>

                  <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--color-surface-tint)] pt-2.5">
                  <span className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                    {item.footerNote}
                  </span>
                  <a
                    href="#tech-quote"
                    className="font-[var(--font-body)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
                  >
                    Quote →
                  </a>
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
