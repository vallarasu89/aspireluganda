import { ArrowDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import trainingOnboardingImg from '../../assets/images/software-licensing/training-onboarding.png';
import { PageBanner } from '../../components/common/PageBanner';
import { Button } from '../../components/ui/Button';

export function TrainingHeroSection() {
  return (
    <PageBanner
      id="hero"
      headingId="training-hero-heading"
      contentClassName="flex max-w-[672px] flex-col items-start gap-3"
      backgroundImage={trainingOnboardingImg}
      backgroundImageClassName="h-full w-full object-cover opacity-35"
      backgroundOverlayClassName="absolute inset-y-0 left-0 w-full lg:w-[870px]"
      backgroundOverlayStyle={{
        background:
          'linear-gradient(90deg, #112587 0%, rgba(17, 37, 135, 0.94) 55%, rgba(17, 37, 135, 0) 100%)',
      }}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Services', to: '/#services' },
        { label: 'Training' },
      ]}
      badge={{
        label: 'CLIENT ENABLEMENT & TECHNICAL TRAINING',
        className:
          'inline-flex items-center gap-1.5 rounded-[12px] bg-white/10 px-4 py-1 backdrop-blur-[4px]',
        labelClassName:
          'font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-accent-light)]',
      }}
      title="Software & Technical Training"
      description="Practical, application-focused software training offered on request for organisations and professionals across Uganda—helping your team adopt design and engineering workflows faster."
      descriptionClassName="max-w-[620px] font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-on-dark)] sm:text-[17px] sm:leading-[28px]"
      actions={
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            to="/request-quote"
            className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[8px] bg-[var(--color-accent)] px-6 sm:px-8 font-[var(--font-heading)] text-[16px] font-normal leading-[24px] tracking-[0.16px] text-[var(--color-accent-text)] shadow-[var(--shadow-md)] transition-all duration-200 hover:bg-[var(--color-accent-hover)] active:scale-[0.98]"
          >
            <span>Enquire About Training</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

          <Button href="#training-courses" variant="glass" className="!px-6">
            <span>Explore Courses</span>
            <ArrowDown size={15} aria-hidden="true" />
          </Button>
        </div>
      }
    />
  );
}
