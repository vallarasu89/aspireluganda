import bizCheckIcon from '../../assets/icons/technology/biz-check.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { BUSINESS_SOFTWARE_ITEMS } from '../../constants/technologyData';

export function BusinessSoftwareSection() {
  return (
    <section
      id="business-software"
      aria-labelledby="business-software-heading"
      className="scroll-mt-36 bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start">
          <p className="pb-1 font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-electric)]">
            PRODUCTIVITY &amp; CORE INFRASTRUCTURE
          </p>
          <h2
            id="business-software-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Business Software
          </h2>
          <p className="mt-1 max-w-[672px] font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Authorized enterprise licenses, CSP cloud agreements, and volume licensing structures
            tailored for ministries, corporate groups, and NGOs in Uganda.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BUSINESS_SOFTWARE_ITEMS.map((item, index) => (
            <FadeInView key={item.id} delay={index * 0.05} className="flex">
              <article className="flex w-full flex-col justify-between rounded-[8px] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)] transition-shadow duration-200 hover:shadow-[var(--shadow-md)]">
                <div className="flex flex-col gap-1 pb-6">
                  <div
                    className={`flex size-[48px] items-center justify-center rounded-[8px] border shadow-[var(--shadow-xs)] ${item.iconWrapperClasses}`}
                  >
                    <img
                      src={item.icon}
                      alt=""
                      width={28}
                      height={28}
                      aria-hidden="true"
                      className="size-full object-contain"
                    />
                  </div>

                  <h3 className="pt-3 font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-ink-dark)]">
                    {item.title}
                  </h3>

                  <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
                    {item.description}
                  </p>

                  <ul className="flex flex-col gap-1 pt-3">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-1.5">
                        <img
                          src={bizCheckIcon}
                          alt=""
                          width={10.87}
                          height={8.02}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                        <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-body)]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#tech-quote"
                  className="inline-flex h-[44px] w-full items-center justify-center rounded-[4px] bg-[var(--color-surface-alt)] px-4 font-[var(--font-body)] text-[14px] font-medium leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-colors hover:bg-[var(--color-surface-tint)]"
                >
                  {item.ctaLabel}
                </a>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
