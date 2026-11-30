import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SectionHeader } from '../../components/common/SectionHeader';
import { INDUSTRIES_LIST } from '../../constants/homeData';

export function IndustriesSection() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView>
          <SectionHeader
            eyebrow="SECTORS"
            title="Built for High-Stakes Institutional Demands"
            description="Supplying mission-critical goods across East Africa's economic backbone."
          />
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES_LIST.map((industry, index) => {
            const isEng = industry.id === 'engineering-construction';
            const cardContent = (
              <article className="group relative h-[288px] w-full overflow-hidden rounded-[8px] shadow-[var(--shadow-md)]">
                <img
                  src={industry.image}
                  alt={industry.imageAlt}
                  width={389}
                  height={288}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(0deg, rgba(17, 37, 135, 0.95) 0%, rgba(17, 37, 135, 0.6) 50%, rgba(17, 37, 135, 0) 100%)',
                  }}
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-white)]">
                    {industry.title}
                  </h3>
                  <p className="mt-1 font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-on-dark)]">
                    {industry.description}
                  </p>
                </div>
              </article>
            );

            return (
              <FadeInView key={industry.id} delay={index * 0.05}>
                {isEng ? (
                  <Link to="/engineering-construction" className="block focus:outline-none">
                    {cardContent}
                  </Link>
                ) : (
                  cardContent
                )}
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
