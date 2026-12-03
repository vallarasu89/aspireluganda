import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { SectionHeader } from '../../components/common/SectionHeader';
import { PARTNERS_LIST } from '../../constants/homeData';

export function PartnersSection() {
  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="border-b border-[#e5e7eb] bg-[#f8f9fb] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col items-center gap-10 px-4 sm:px-8">
        <FadeInView>
          <SectionHeader
            eyebrow="GLOBAL ALLIANCES"
            title="Genuine products from global partners"
            description="We bypass unauthorized gray-market channels through direct relationships with international OEMs."
            align="center"
            maxWidthClass="max-w-[605px]"
          />
        </FadeInView>

        <FadeInView delay={0.06} className="w-full">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {PARTNERS_LIST.map((partner) => (
              <Link
                key={partner.id}
                to="/partners"
                className="flex h-[76px] items-center justify-center rounded-[10px] border border-[#e5e7eb] bg-white px-4 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#112587]/40 hover:shadow-[0_10px_20px_-10px_rgba(15,23,42,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
              >
                <span className="font-[var(--font-heading)] text-[14px] font-bold leading-[20px] tracking-[-0.1px] text-[#161b2a]">
                  {partner.name}
                </span>
              </Link>
            ))}
          </div>
        </FadeInView>

        <Link
          to="/partners"
          className="inline-flex items-center gap-2 font-[var(--font-heading)] text-[14px] font-semibold text-[#112587] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112587]"
        >
          <span>View Full Partner Directory</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
