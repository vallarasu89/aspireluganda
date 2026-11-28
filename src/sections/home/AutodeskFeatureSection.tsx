import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { AUTODESK_SUITES } from '../../constants/homeData';

export function AutodeskFeatureSection() {
  return (
    <section
      id="autodesk"
      aria-labelledby="autodesk-heading"
      className="relative overflow-hidden bg-[var(--color-primary)] py-16 lg:py-24"
    >
      {/* Decorative blur accent from Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-20 size-[384px] rounded-[12px] bg-[rgba(162,174,253,0.1)] blur-[64px]"
      />

      <div className="relative z-10 mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-[672px] flex-col items-start gap-2">
            <span className="inline-flex items-center rounded-[6px] bg-[var(--color-accent-light)] px-3 py-1 font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.48px] text-[var(--color-accent-text)]">
              AUTHORIZED AUTODESK RESELLER
            </span>

            <h2
              id="autodesk-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-white)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Digital Engineering &amp; BIM Licensing for East Africa
            </h2>

            <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-on-dark)]">
              Eliminate licensing audits, access regional currency settlement, and ensure
              immediate seat activation across your design engineering offices.
            </p>
          </div>

          <Button href="#get-a-quote" variant="accent" className="!px-6 shrink-0">
            Licensing Consultation
          </Button>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AUTODESK_SUITES.map((suite, index) => (
            <FadeInView key={suite.id} delay={index * 0.06} className="flex">
              <article className="flex w-full flex-col justify-between gap-4 rounded-[8px] bg-white/10 p-6 backdrop-blur-[12px] transition-colors duration-200 hover:bg-white/15">
                <div className="flex flex-col gap-1">
                  <p className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.48px] text-[var(--color-accent-light)]">
                    {suite.eyebrow}
                  </p>
                  <h3 className="font-[var(--font-heading)] text-[18px] font-bold leading-[26px] text-[var(--color-white)]">
                    {suite.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-[14px] font-normal leading-[22px] text-[var(--color-on-dark)]">
                    {suite.description}
                  </p>
                </div>

                <Link
                  to="/autodesk-software"
                  className="pt-4 font-[var(--font-body)] text-[12px] font-semibold leading-[16px] tracking-[0.48px] text-[var(--color-accent-light)] transition-opacity hover:opacity-85"
                >
                  {suite.footerLabel}
                </Link>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
