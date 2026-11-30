import ctaQuoteIcon from '../../assets/icons/office/cta-quote.svg';
import ctaWhatsappIcon from '../../assets/icons/office/cta-whatsapp.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';

export function OfficeClosingCtaSection() {
  return (
    <section
      id="get-a-quote"
      aria-labelledby="office-cta-heading"
      className="scroll-mt-36 bg-[#b8963e] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[768px] flex-col items-center gap-2 px-4 text-center sm:px-8">
        <FadeInView className="flex flex-col items-center gap-2">
          <h2
            id="office-cta-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[#2b303f] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Equip your office, home or event
          </h2>
          <p className="font-[var(--font-body)] text-[16px] font-medium leading-[26px] text-[var(--color-body)] sm:text-[17px] sm:leading-[27.63px]">
            Tell us what you need, the quantities and your location, and we will send a quotation.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
            <Button
              href="#corporate-orders"
              variant="primary"
              className="!bg-[#2b303f] !text-[#eef0ff] hover:!bg-[#1f232e] shadow-[var(--shadow-lg)]"
            >
              <img
                src={ctaQuoteIcon}
                alt=""
                width={13.33}
                height={16.67}
                aria-hidden="true"
              />
              <span>Request a Quote</span>
            </Button>

            <Button
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              className="shadow-[var(--shadow-lg)]"
            >
              <img
                src={ctaWhatsappIcon}
                alt=""
                width={16.67}
                height={16.67}
                aria-hidden="true"
              />
              <span>WhatsApp</span>
            </Button>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
