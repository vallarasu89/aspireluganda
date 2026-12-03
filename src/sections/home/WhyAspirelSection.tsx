import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import collaborationImg from '../../assets/images/about/our-story-collaboration.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { ADVANTAGES_LIST } from '../../constants/homeData';

export function WhyAspirelSection() {
  return (
    <section
      id="why-aspirel"
      aria-labelledby="why-aspirel-heading"
      className="border-b border-[#e5e7eb] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <FadeInView className="flex flex-col items-start lg:col-span-5">
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              The Aspirel Advantage
            </p>
            <h2
              id="why-aspirel-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px]"
            >
              Why Leading Organisations Consolidate With Us
            </h2>
            <p className="mt-3.5 font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
              Procuring complex industrial items in Uganda doesn&apos;t have to mean managing
              dozens of unreliable middle-agents.
            </p>

            <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[#e5e7eb] bg-[#f8f9fb]">
              <img
                src={collaborationImg}
                alt="Aspirel Uganda technical and procurement specialists collaborating"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <Link
              to="/contact"
              className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border border-[#d1d5db] bg-white px-5 font-[var(--font-heading)] text-[14px] font-semibold text-[#161b2a] transition-colors hover:border-[#112587] hover:text-[#112587]"
            >
              <span>Speak With Our Desk</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </FadeInView>

          <div className="divide-y divide-[#e5e7eb] border-y border-[#e5e7eb] lg:col-span-7">
            {ADVANTAGES_LIST.map((advantage, index) => (
              <FadeInView key={advantage.id} delay={index * 0.06} className="py-7 sm:py-8">
                <article className="flex items-start gap-5">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-[4px] bg-[#f8f9fb] font-[var(--font-heading)] text-[13px] font-bold text-[#112587] ring-1 ring-[#e5e7eb]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-[var(--font-heading)] text-[19px] font-bold leading-[27px] text-[#161b2a]">
                      {advantage.title}
                    </h3>
                    <p className="mt-1.5 font-[var(--font-body)] text-[15px] leading-[25px] text-[#4b5563]">
                      {advantage.description}
                    </p>
                  </div>
                </article>
              </FadeInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
