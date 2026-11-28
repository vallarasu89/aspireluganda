import { FadeInView } from '../../components/common/MotionPrimitives';
import { COLLECTION_COMPARISON_ROWS } from '../../constants/autodeskData';

export function CollectionComparisonSection() {
  return (
    <section
      id="comparison-guide"
      aria-labelledby="comparison-heading"
      className="bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="flex max-w-[768px] flex-col gap-1.5">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-primary)]">
            DECISION GUIDE
          </p>
          <h2
            id="comparison-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Which collection is right for you?
          </h2>
          <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-muted)]">
            Select your organization’s core engineering discipline to identify the optimal
            licensing tier and maximize your software ROI.
          </p>
        </FadeInView>

        <FadeInView delay={0.06}>
          <div className="overflow-hidden rounded-[8px] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]">
            {/* Desktop Header */}
            <div className="hidden grid-cols-12 bg-[var(--color-surface-tint)] p-5 lg:grid">
              <div className="col-span-4 font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                If your team...
              </div>
              <div className="col-span-3 font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                Recommended Collection
              </div>
              <div className="col-span-5 font-[var(--font-heading)] text-[18px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                Key Included Tools
              </div>
            </div>

            {/* Rows */}
            <div>
              {COLLECTION_COMPARISON_ROWS.map((row, index) => (
                <div
                  key={row.id}
                  className={`grid grid-cols-1 items-center gap-4 p-5 lg:grid-cols-12 ${
                    index % 2 === 1
                      ? 'bg-[var(--color-surface-tint-soft)]'
                      : 'bg-[var(--color-surface)]'
                  }`}
                >
                  <div className="lg:col-span-4 lg:pr-4">
                    <p className="font-[var(--font-body)] text-[16px] font-semibold leading-[24px] tracking-[0.16px] text-[var(--color-ink-dark)]">
                      {row.scenario}
                    </p>
                    <p className="mt-0.5 font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                      {row.audience}
                    </p>
                  </div>

                  <div className="lg:col-span-3">
                    <span
                      className={`inline-flex items-center rounded-[4px] px-3 py-1.5 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] ${row.badgeColorClass}`}
                    >
                      {row.collectionName}
                    </span>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-body)]">
                      {row.tools}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
