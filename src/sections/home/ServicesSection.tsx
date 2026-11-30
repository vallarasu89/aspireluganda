import { Link } from 'react-router-dom';
import serviceCheckIcon from '../../assets/icons/service-check.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SectionHeader } from '../../components/common/SectionHeader';
import { SERVICES_LIST } from '../../constants/homeData';

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView>
          <SectionHeader
            eyebrow="END-TO-END DELIVERY"
            title="Value-Added Professional Services"
            description="We extend beyond simple transaction fulfillment to safeguard technical deployment and operational uptime."
          />
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SERVICES_LIST.map((service, index) => {
            const cardBody = (
              <article className="group flex w-full flex-col gap-6 rounded-[8px] bg-[var(--color-surface)] p-8 shadow-[var(--shadow-md)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:p-14">
                <div className="flex size-[64px] items-center justify-center rounded-[8px] bg-[var(--color-surface-tint)]">
                  <img
                    src={service.icon}
                    alt=""
                    width={service.iconWidth}
                    height={service.iconHeight}
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-primary)]">
                    {service.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-body)]">
                    {service.description}
                  </p>
                </div>

                <ul className="flex flex-1 flex-col gap-1.5">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <img
                        src={serviceCheckIcon}
                        alt=""
                        width={15}
                        height={15}
                        aria-hidden="true"
                        className="shrink-0"
                      />
                      <span className="font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-body)]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {service.href && (
                  <span className="inline-flex items-center gap-1.5 pt-2 font-[var(--font-body)] text-[14px] font-semibold text-[var(--color-primary)]">
                    <span>Explore →</span>
                  </span>
                )}
              </article>
            );

            return (
              <FadeInView key={service.id} delay={index * 0.08} className="flex">
                {service.href ? (
                  <Link to={service.href} className="flex w-full">
                    {cardBody}
                  </Link>
                ) : (
                  cardBody
                )}
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
