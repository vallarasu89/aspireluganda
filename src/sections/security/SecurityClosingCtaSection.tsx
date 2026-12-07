import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';
import badgeIcon from '../../assets/icons/security/cta-badge.svg';
import quoteIcon from '../../assets/icons/security/cta-quote.svg';
import whatsappIcon from '../../assets/icons/security/cta-whatsapp.svg';

export function SecurityClosingCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#b8963e] py-10 sm:py-12 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.45) 0%, transparent 55%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 text-center">
        <FadeInView>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 backdrop-blur-sm">
            <img src={badgeIcon} alt="" className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-[1.1px] text-white">
              Guaranteed Commercial Supply
            </span>
          </div>

          <h2 className="mt-5 font-[var(--font-heading)] text-[32px] sm:text-[42px] font-extrabold leading-[1.15] tracking-[-0.6px] text-white">
            Secure and connect your site
          </h2>

          <p className="mx-auto mt-4 max-w-[640px] text-[16px] sm:text-[17.5px] leading-[1.6] text-white/90">
            Equip your facility, field camp, or security team with tested surveillance, screening,
            and satellite communications hardware backed by Kampala technical support.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              href="#security-rfp"
              variant="primary"
              shape="pill"
              className="gap-2 bg-[#1a2881] text-white hover:bg-[#142068] shadow-lg"
            >
              <img src={quoteIcon} alt="" className="h-4 w-4 brightness-0 invert" aria-hidden="true" />
              <span>Request a Quote</span>
            </Button>

            <Button
              href={`${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
                'Hello Aspirel, I need assistance with Security & Communications equipment.',
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              variant="glass"
              shape="pill"
              className="gap-2 border-white/35 bg-white/15 text-white hover:bg-white/25"
            >
              <img src={whatsappIcon} alt="" className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </Button>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
