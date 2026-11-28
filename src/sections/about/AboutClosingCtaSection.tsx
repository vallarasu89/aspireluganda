import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';

export function AboutClosingCtaSection() {
  return (
    <section
      id="talk-to-us"
      aria-labelledby="about-cta-heading"
      className="bg-[var(--color-accent)] py-14 shadow-[var(--shadow-xs)]"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col items-start justify-between gap-6 px-4 sm:px-8 lg:flex-row lg:items-center">
        <FadeInView className="flex max-w-[672px] flex-col gap-1">
          <h2
            id="about-cta-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-accent-text)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Work with a supplier who knows your industry
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-accent-eyebrow)]">
            Speak with our technical sales engineers in Ntinda, Kampala today for competitive bids,
            software consultations, and procurement logistics.
          </p>
        </FadeInView>

        <Link
          to="/#get-a-quote"
          className="inline-flex h-[48px] shrink-0 items-center justify-center rounded-[8px] bg-[var(--color-primary)] px-8 font-[var(--font-body)] text-[16px] font-semibold leading-[24px] tracking-[0.16px] text-[var(--color-white)] shadow-[var(--shadow-cta)] transition-colors hover:bg-[var(--color-primary-hover)]"
        >
          Request a Quote
        </Link>
      </div>
    </section>
  );
}
