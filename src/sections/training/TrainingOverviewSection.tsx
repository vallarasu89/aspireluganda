import { CheckCircle2 } from 'lucide-react';
import trainingOnboardingImg from '../../assets/images/software-licensing/training-onboarding.png';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { TRAINING_OVERVIEW_POINTS } from '../../constants/trainingData';

export function TrainingOverviewSection() {
  return (
    <section
      id="training-overview"
      aria-labelledby="training-overview-heading"
      className="bg-[var(--color-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
        <FadeInView className="flex flex-col items-start gap-4 lg:col-span-7">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
            TRAINING OVERVIEW
          </p>
          <h2
            id="training-overview-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Practical training built around your software and projects
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            When you procure software through Aspirel, you can request structured onboarding and
            workflow training for your team so new users become productive faster. Rather than
            generic theory, sessions focus on practical application across active project standards
            and files.
          </p>

          <ul className="mt-2 flex flex-col gap-3">
            {TRAINING_OVERVIEW_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[var(--color-primary)]"
                />
                <span className="font-[var(--font-body)] text-[15px] leading-[23px] text-[var(--color-body)]">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </FadeInView>

        <FadeInView delay={0.08} className="lg:col-span-5">
          <div className="overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-md)]">
            <img
              src={trainingOnboardingImg}
              alt="Aspirel team software training and technical onboarding session"
              width={520}
              height={325}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="border-t border-[var(--color-border)] bg-[var(--color-surface-alt)] px-5 py-4">
              <p className="font-[var(--font-heading)] text-[14px] font-semibold text-[var(--color-ink-dark)]">
                Client Enablement on Request
              </p>
              <p className="mt-0.5 font-[var(--font-body)] text-[13px] text-[var(--color-muted)]">
                Offered on request for Aspirel software customers and project teams.
              </p>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
