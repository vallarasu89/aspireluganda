import { Link } from 'react-router-dom';
import arrowRightSm from '../../assets/icons/arrow-right-sm.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SectionHeader } from '../../components/common/SectionHeader';
import { BUSINESS_AREAS } from '../../constants/homeData';

export function CoreBusinessAreasSection() {
  return (
    <section
      id="what-we-do"
      aria-labelledby="core-business-heading"
      className="bg-[var(--color-surface-alt)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView>
          <SectionHeader
            eyebrow="OPERATIONAL CORE"
            title="Comprehensive B2B Supply Ecosystem"
            description="Three integrated divisions configured to serve corporate tenders, civil infrastructure, and specialized technical operations."
          />
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {BUSINESS_AREAS.map((area, index) => (
            <FadeInView key={area.id} delay={index * 0.08} className="flex">
              <article className="flex w-full flex-col justify-between rounded-[8px] bg-[var(--color-surface)] p-8 shadow-[var(--shadow-md)] transition-shadow duration-200 hover:shadow-[var(--shadow-lg)]">
                <div className="flex flex-col items-start gap-4">
                  <div className="flex size-[56px] items-center justify-center rounded-[8px] bg-[var(--color-surface-tint)]">
                    <img
                      src={area.icon}
                      alt=""
                      width={area.iconWidth}
                      height={area.iconHeight}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-[22px] font-bold leading-[30px] text-[var(--color-heading)]">
                    {area.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-body)]">
                    {area.description}
                  </p>
                </div>

                <div className="pt-7">
                  {area.href.startsWith('/') ? (
                    <Link
                      to={area.href}
                      className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[14px] font-bold leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
                    >
                      <span>Explore</span>
                      <img
                        src={arrowRightSm}
                        alt=""
                        width={10.67}
                        height={10.67}
                        aria-hidden="true"
                      />
                    </Link>
                  ) : (
                    <a
                      href={area.href}
                      className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[14px] font-bold leading-[20px] tracking-[0.28px] text-[var(--color-primary)] transition-opacity hover:opacity-80"
                    >
                      <span>Explore</span>
                      <img
                        src={arrowRightSm}
                        alt=""
                        width={10.67}
                        height={10.67}
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
