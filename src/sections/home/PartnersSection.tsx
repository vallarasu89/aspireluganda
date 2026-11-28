import { FadeInView } from '../../components/common/MotionPrimitives';
import { SectionHeader } from '../../components/common/SectionHeader';
import { PARTNERS_LIST } from '../../constants/homeData';

export function PartnersSection() {
  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col items-center gap-8 px-4 sm:px-8">
        <FadeInView>
          <SectionHeader
            eyebrow="GLOBAL ALLIANCES"
            title="Genuine products from global partners"
            description="We bypass unauthorized gray-market channels through direct relationships with international OEMs."
            align="center"
            maxWidthClass="max-w-[605px]"
          />
        </FadeInView>

        <FadeInView delay={0.08} className="w-full max-w-[var(--container-width)]">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {PARTNERS_LIST.map((partner) => (
              <div
                key={partner.id}
                className="flex items-center justify-center rounded-[4px] bg-[var(--color-surface-tint)] px-5 py-3 text-center shadow-[var(--shadow-xs)]"
              >
                <span className="font-[var(--font-heading)] text-[14px] font-bold leading-[22px] tracking-[-0.2px] text-[var(--color-heading)] sm:text-[15px]">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
