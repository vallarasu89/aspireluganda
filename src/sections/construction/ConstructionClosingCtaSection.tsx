import ctaPhoneIcon from '../../assets/icons/construction/cta-phone.svg';
import ctaUploadBoqIcon from '../../assets/icons/construction/cta-upload-boq.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';

export function ConstructionClosingCtaSection() {
  return (
    <section
      id="get-a-quote"
      aria-labelledby="construction-cta-heading"
      className="scroll-mt-36 bg-[#ffdf96] py-16 lg:py-20"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col items-center justify-between gap-8 px-4 text-center sm:px-8 lg:flex-row lg:text-left">
        <FadeInView className="flex max-w-[680px] flex-col gap-2">
          <h2
            id="construction-cta-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px]"
          >
            Planning a road or infrastructure project?
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-body)]">
            Speak directly with our civil supply engineers in Kampala for bulk pricing, technical
            data sheets, and staged upcountry delivery schedules.
          </p>
        </FadeInView>

        <FadeInView
          delay={0.08}
          className="flex flex-wrap items-center justify-center gap-4 lg:justify-end"
        >
          <Button href="#project-supply" variant="primary" className="gap-2.5">
            <img
              src={ctaUploadBoqIcon}
              alt=""
              width={18}
              height={18}
              aria-hidden="true"
            />
            <span>Upload Your BOQ</span>
          </Button>

          <a
            href="tel:+256414580857"
            className="inline-flex h-[48px] items-center justify-center gap-2.5 rounded-[8px] border border-[var(--color-ink-dark)]/25 bg-[var(--color-surface)] px-6 font-[var(--font-heading)] text-[16px] font-normal leading-[24px] tracking-[0.16px] text-[var(--color-ink-dark)] transition-all duration-200 hover:bg-[var(--color-surface-alt)] active:scale-[0.98] sm:px-8"
          >
            <img
              src={ctaPhoneIcon}
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
            />
            <span>Call +256 414 580 857</span>
          </a>
        </FadeInView>
      </div>
    </section>
  );
}
