import { FadeInView } from '../../components/common/MotionPrimitives';
import { CLIENTS_LIST } from '../../constants/homeData';

export function ClientsSection() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-1.5">
            <p className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-eyebrow)]">
              PROVEN TRACK RECORD
            </p>
            <h2
              id="clients-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-heading)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Trusted by organisations across Uganda
            </h2>
          </div>

          <p className="max-w-[448px] font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-muted)]">
            Delivering dependable technical supplies and engineering software to leading
            national utilities, international consultancies, and ministries.
          </p>
        </FadeInView>

        <FadeInView delay={0.08}>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CLIENTS_LIST.map((client) => (
              <div
                key={client.id}
                className="flex h-[96px] flex-col items-center justify-center rounded-[4px] bg-[var(--color-surface)] p-2 text-center shadow-[var(--shadow-xs)]"
              >
                <p className="font-[var(--font-heading)] text-[16px] font-bold leading-[24px] text-[var(--color-heading)] sm:text-[18px] sm:leading-[26px]">
                  {client.name}
                </p>
                <p className="font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-muted)]">
                  {client.sector}
                </p>
              </div>
            ))}
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
