import { FileText, MessageCircle } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';

export function OilGasClosingCtaSection() {
  return (
    <section
      id="get-a-quote"
      aria-labelledby="oil-gas-closing-cta-heading"
      className="bg-white py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="flex flex-col items-center gap-5 rounded-3xl bg-gradient-to-br from-[#112587] via-[#0f2175] to-[#0b164d] p-6 text-center text-white shadow-lg sm:p-8 lg:p-10">
          <div className="flex max-w-[720px] flex-col items-center gap-3">
            <span className="inline-block rounded-full border border-[#e8c265]/40 bg-[#e8c265]/15 px-3.5 py-1 font-[var(--font-body)] text-[11px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[#e8c265]">
              FAST TURNAROUND ACROSS UGANDA
            </span>
            <h2
              id="oil-gas-closing-cta-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-white sm:text-[34px] sm:leading-[42px] lg:text-[38px] lg:leading-[46px]"
            >
              Powering East Africa&apos;s Energy Transformation
            </h2>
            <p className="font-[var(--font-body)] text-[15.5px] leading-[25px] text-slate-200 sm:text-[17px] sm:leading-[28px]">
              Partner with Aspirel for certified industrial supplies, pipeline equipment, and
              engineering software for upstream and midstream operations.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
            <Button href="#sector-rfq" variant="accent" shape="pill">
              <FileText size={16} aria-hidden="true" />
              <span>Request Sector Quotation</span>
            </Button>
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 font-[var(--font-body)] text-[15px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d]"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>WhatsApp Energy Desk</span>
            </a>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
