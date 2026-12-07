import { FileText, MessageCircle } from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';

export function ClientsClosingCtaSection() {
  return (
    <section
      id="get-a-quote"
      aria-labelledby="clients-closing-cta-heading"
      className="bg-white py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView>
          <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-br from-[#0f172a] via-[#112587] to-[#1e3a8a] px-6 py-12 text-white shadow-xl sm:px-10 lg:px-14 lg:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#e8c265]/15 blur-3xl"
            />
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-[660px]">
                <span className="inline-block rounded-full bg-[#e8c265]/15 px-3 py-1 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[1.2px] text-[#e8c265]">
                  NATIONAL SUPPLY PARTNER
                </span>
                <h2
                  id="clients-closing-cta-heading"
                  className="mt-3 font-[var(--font-heading)] text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[36px]"
                >
                  Join Uganda&apos;s Leading Enterprises
                </h2>
                <p className="mt-3 font-[var(--font-body)] text-[16px] leading-[26px] text-[#e2e8f0]">
                  Discover how Aspirel can simplify your supply chain, reduce procurement overhead,
                  and deliver guaranteed genuine products for your next project.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Button to="/request-quote" variant="accent" shape="pill">
                  <FileText size={16} aria-hidden="true" />
                  <span>Request a Quote</span>
                </Button>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 font-[var(--font-body)] text-[15px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d]"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Chat With Procurement Desk</span>
                </a>
              </div>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
