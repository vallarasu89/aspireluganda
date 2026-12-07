import { ArrowRight, Phone } from 'lucide-react';
import trainingOnboardingImg from '../../assets/images/software-licensing/training-onboarding-banner.jpg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';

export function TrainingEnquiryCtaSection() {
  return (
    <section
      id="training-enquiry"
      aria-labelledby="training-cta-heading"
      className="scroll-mt-24 border-b border-[#e2e8f0] bg-[#f8fafc] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView
          y={36}
          scale={0.97}
          duration={0.7}
          className="relative overflow-hidden rounded-[20px] bg-[#0b1644] px-6 py-12 text-center text-white shadow-[0_20px_50px_-20px_rgba(11,22,68,0.5)] sm:px-12 lg:py-16"
        >
          <img
            src={trainingOnboardingImg}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0f172a]/92 via-[#0b1644]/85 to-[#0f172a]/92"
          />

          <div className="relative z-10 mx-auto flex max-w-[660px] flex-col items-center">
            <p className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#e8c265]">
              TEAM ENABLEMENT DESK
            </p>
            <h2
              id="training-cta-heading"
              className="mt-2.5 font-[var(--font-heading)] text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-[34px]"
            >
              Ready to plan training for your team?
            </h2>
            <p className="mt-3 font-[var(--font-body)] text-[15.5px] leading-[25px] text-[#e2e8f0]">
              Submit your training enquiry through our Kampala desk with your software focus and
              expected team size, and we will follow up to confirm your training plan.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Button to="/request-quote" variant="accent" shape="pill">
                <span>Enquire About Training</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>

              <Button href={CONTACT_INFO.phoneHref} variant="glass" shape="pill">
                <Phone size={15} aria-hidden="true" />
                <span>{CONTACT_INFO.phone}</span>
              </Button>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
