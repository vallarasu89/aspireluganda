import surveyCheckIcon from '../../assets/icons/technology/survey-check.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SURVEYING_DRONE_ITEMS } from '../../constants/technologyData';

export function SurveyingDronesSection() {
  return (
    <section
      id="surveying-drones"
      aria-labelledby="surveying-drones-heading"
      className="scroll-mt-36 bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-8 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start">
          <p className="pb-1 font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-electric)]">
            GEOMATICS &amp; AERIAL SURVEILLANCE
          </p>
          <h2
            id="surveying-drones-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Topcon Surveying &amp; Enterprise Drone Systems
          </h2>
          <p className="mt-1 max-w-[672px] font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            High-precision geospatial hardware supplied directly to survey consultants, road
            authorities, mining concessions, and agricultural surveyors across Uganda.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SURVEYING_DRONE_ITEMS.map((item, index) => (
            <FadeInView key={item.id} delay={index * 0.05} className="flex">
              <article className="flex w-full flex-col justify-between overflow-hidden rounded-[8px] bg-[var(--color-surface)] shadow-[var(--shadow-sm)] transition-shadow duration-200 hover:shadow-[var(--shadow-md)]">
                <div className="relative h-[224px] w-full overflow-hidden bg-[var(--color-surface-tint)]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width={389}
                    height={224}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-[2px] px-2 py-0.5 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-white)] ${item.badgeBgClass}`}
                  >
                    {item.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-ink-dark)]">
                      {item.title}
                    </h3>
                    <p className="font-[var(--font-body)] text-[14px] leading-[22px] text-[var(--color-muted)]">
                      {item.description}
                    </p>

                    <ul className="flex flex-col gap-1 pt-3">
                      {item.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-1.5">
                          <img
                            src={surveyCheckIcon}
                            alt=""
                            width={10.87}
                            height={8.02}
                            aria-hidden="true"
                            className="mt-1.5 shrink-0"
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
                    className="inline-flex h-[44px] w-full items-center justify-center rounded-[4px] bg-[var(--color-surface-alt)] px-4 text-center font-[var(--font-body)] text-[14px] font-semibold leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-colors hover:bg-[var(--color-surface-tint)]"
                  >
                    {item.ctaLabel}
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
