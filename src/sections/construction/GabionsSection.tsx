import gabionCheckIcon from '../../assets/icons/construction/gabion-check.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { GABION_PRODUCTS } from '../../constants/constructionData';

export function GabionsSection() {
  return (
    <section
      id="gabions"
      aria-labelledby="gabions-heading"
      className="scroll-mt-36 bg-[var(--color-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8">
        <FadeInView className="flex max-w-[672px] flex-col gap-1">
          <p className="font-[var(--font-body)] text-[16px] font-semibold uppercase leading-[24px] tracking-[0.8px] text-[var(--color-primary)]">
            EARTH RETENTION &amp; RIVER TRAINING
          </p>
          <h2
            id="gabions-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Gabion Boxes &amp; Mattresses
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Heavy zinc galvanized and polymer-coated double-twist hexagonal woven wire mesh
            engineered for hydraulic control and slope stability.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {GABION_PRODUCTS.map((product, index) => (
            <FadeInView key={product.id} delay={index * 0.06} className="flex">
              <article className="flex w-full flex-col justify-between gap-6 rounded-[16px] bg-[var(--color-surface-alt)] p-6 shadow-[var(--shadow-xs)]">
                <div className="flex flex-col gap-4">
                  <div className="h-[240px] overflow-hidden rounded-[8px] shadow-[var(--shadow-sm)]">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      width={548}
                      height={240}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-ink-dark)]">
                      {product.title}
                    </h3>
                    <span className="rounded-[12px] bg-[rgba(17,37,135,0.1)] px-2.5 py-1 font-[var(--font-body)] text-[14px] font-semibold leading-[20px] text-[var(--color-primary)] sm:text-[15px]">
                      {product.badge}
                    </span>
                  </div>

                  <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
                    {product.description}
                  </p>

                  <ul className="flex flex-col gap-1">
                    {product.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-1.5">
                        <img
                          src={gabionCheckIcon}
                          alt=""
                          width={15}
                          height={15}
                          aria-hidden="true"
                          className="mt-1 shrink-0"
                        />
                        <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-ink-dark)]">
                          {spec}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                    {product.footerNote}
                  </span>
                  <a
                    href="#project-supply"
                    className="inline-flex h-[40px] items-center justify-center rounded-[4px] bg-[var(--color-primary)] px-4 font-[var(--font-body)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-[var(--color-white)] transition-colors hover:bg-[var(--color-primary-hover)]"
                  >
                    Add to BOQ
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
