import { Box, FileText, ShieldCheck } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';

const PARTNER_PILLARS = [
  {
    id: 'direct-oem',
    icon: ShieldCheck,
    title: 'Direct OEM & Manufacturer Access',
    description:
      'Genuine products with factory warranties and zero grey-market risk, sourced directly from authorized global manufacturers.',
  },
  {
    id: 'consolidated-quotes',
    icon: Box,
    title: 'Consolidated Multi-Line Quotations',
    description:
      'Combine electrical, PPE, construction, and IT lines into a single proforma invoice to streamline procurement and freight.',
  },
  {
    id: 'trade-docs',
    icon: FileText,
    title: 'Trade & Customs-Ready Documentation',
    description:
      'URA EFRIS invoicing, certificates of origin, packing lists, and Mombasa/Entebbe clearing support for seamless border transit.',
  },
];

export function ImportersWhyPartnerSection() {
  return (
    <section
      id="why-partner"
      aria-labelledby="importers-why-heading"
      className="border-b border-[#e5e7eb] bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[560px] text-center">
          <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.2px] text-[#112587]">
            WHY PARTNER WITH ASPIREL
          </p>
          <h2
            id="importers-why-heading"
            className="mt-2 font-[var(--font-heading)] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#161b2a] sm:text-[34px]"
          >
            Built for Regional Trade &amp; Wholesale Volume
          </h2>
        </FadeInView>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PARTNER_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <FadeInView key={item.id} delay={idx * 0.06}>
                <article className="group flex h-full flex-col items-center rounded-[10px] border border-[#d8d5ce] border-t-2 border-t-[#112587] bg-[#fafaf8] p-7 text-center transition-colors duration-200 hover:bg-white">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#112587]/15 bg-white text-[#112587] shadow-xs transition-colors duration-200 group-hover:bg-[#112587] group-hover:text-[#e8c265]">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <span className="mx-auto mt-4 h-[2px] w-10 bg-[#b89236]" aria-hidden="true" />
                  <h3 className="mt-4 font-[var(--font-heading)] text-[17.5px] font-bold leading-[24px] text-[#161b2a]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-[var(--font-body)] text-[14px] leading-[22px] text-[#4b5563]">
                    {item.description}
                  </p>
                </article>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
