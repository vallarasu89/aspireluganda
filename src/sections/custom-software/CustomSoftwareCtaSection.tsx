import { ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { Button } from '../../components/ui/Button';
import { CONTACT_INFO } from '../../constants/navigation';

export function CustomSoftwareCtaSection() {
  return (
    <section
      id="project-enquiry"
      aria-labelledby="custom-software-cta-heading"
      className="scroll-mt-32 bg-[var(--color-accent)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-4 sm:px-8">
        <FadeInView className="flex flex-col items-start justify-between gap-8 rounded-[8px] bg-white/25 p-6 shadow-[var(--shadow-sm)] backdrop-blur-[4px] sm:p-10 lg:flex-row lg:items-center lg:p-14">
          <div className="flex max-w-[640px] flex-col gap-2">
            <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.8px] text-[var(--color-accent-text)]">
              PROJECT ENQUIRY DESK
            </p>
            <h2
              id="custom-software-cta-heading"
              className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-accent-text)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
            >
              Let&apos;s Discuss Your Software Requirements
            </h2>
            <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-accent-text)]/90">
              Share your workflow, user roles, and reporting requirements with our Kampala team to
              scope a tailored database, HR, or sales management system.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              to="/request-quote"
              className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[8px] bg-[var(--color-primary)] px-6 sm:px-8 font-[var(--font-heading)] text-[16px] font-normal leading-[24px] tracking-[0.16px] text-[var(--color-white)] shadow-[var(--shadow-md)] transition-all duration-200 hover:bg-[var(--color-primary-hover)] active:scale-[0.98]"
            >
              <span>Discuss Your Project</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>

            <Button
              href={CONTACT_INFO.phoneHref}
              variant="glass"
              className="!border-[var(--color-accent-text)]/20 !bg-white/40 !px-6 !text-[var(--color-accent-text)] hover:!bg-white/60"
            >
              <Phone size={15} aria-hidden="true" />
              <span>{CONTACT_INFO.phone}</span>
            </Button>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
