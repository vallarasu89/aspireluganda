import { FadeInView } from '../../components/common/MotionPrimitives';
import { OverlappingFeatureCard } from '../../components/common/OverlappingFeatureCard';
import { IT_HARDWARE_ITEMS } from '../../constants/technologyData';

export function ItHardwareSection() {
  return (
    <section
      id="it-hardware"
      aria-labelledby="it-hardware-heading"
      className="scroll-mt-36 border-b border-[#e5e7eb] bg-[#f8f9fb] py-8 lg:py-10"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-5 px-4 sm:px-8 lg:gap-6">
        <FadeInView className="flex flex-col items-center border-b border-[#e5e7eb] pb-5 text-center">
          <div className="mx-auto flex max-w-[680px] flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
              <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase leading-[16px] tracking-[1.4px] text-[#112587]">
                COMMERCIAL GRADE ENDPOINTS
              </p>
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            </div>
            <h2
              id="it-hardware-heading"
              className="font-[var(--font-heading)] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[#161b2a] sm:text-[34px] lg:text-[40px]"
            >
              IT Hardware &amp; Corporate Devices
            </h2>
            <p className="font-[var(--font-body)] text-[14.5px] leading-[24px] text-[#4b5563] sm:text-[16px] sm:leading-[27px]">
              Procurement of authentic brand hardware with standard OEM warranties, pre-configuration,
              and direct site delivery across Uganda.
            </p>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {IT_HARDWARE_ITEMS.map((item, index) => (
            <FadeInView key={item.id} delay={index * 0.05} className="flex">
              <OverlappingFeatureCard
                image={item.image}
                imageAlt={item.imageAlt}
                eyebrow={item.brands}
                title={item.title}
                description={item.description}
                highlight={item.footerNote}
                ctaLabel="Quote"
                href="#tech-quote"
              />
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
