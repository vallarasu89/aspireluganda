import { CheckCircle2 } from 'lucide-react';
import trainingOnboardingImg from '../../assets/images/software-licensing/training-onboarding-banner.jpg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { TRAINING_OVERVIEW_POINTS } from '../../constants/trainingData';

export function TrainingOverviewSection() {
  return (
    <section
      id="training-overview"
      aria-labelledby="training-overview-heading"
      className="border-b border-[#e5e7eb] bg-white/90 py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        <FadeInView className="flex flex-col items-start gap-4 lg:col-span-7">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              TRAINING OVERVIEW
            </span>
          </div>

          <h2
            id="training-overview-heading"
            className="font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Practical training built around your software and projects
          </h2>

          <p className="font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            When you procure software through Aspirel, you can request structured onboarding and
            workflow training for your team so new users become productive faster. Rather than
            generic theory, sessions focus on practical application across active project standards
            and files.
          </p>

          <ul className="mt-2 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
            {TRAINING_OVERVIEW_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fb] p-3.5"
              >
                <CheckCircle2
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#112587]"
                />
                <span className="font-[var(--font-body)] text-[14px] leading-[22px] text-[#334155]">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </FadeInView>

        <FadeInView delay={0.08} className="lg:col-span-5">
          <div className="group overflow-hidden rounded-[20px] border border-[#e5e7eb] bg-white shadow-[0_24px_48px_-18px_rgba(15,23,42,0.18)]">
            <div className="overflow-hidden bg-[#0f172a]">
              <img
                src={trainingOnboardingImg}
                alt="Aspirel team software training and technical onboarding session"
                width={520}
                height={325}
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="border-t border-[#e5e7eb] bg-[#f8f9fb] px-6 py-4">
              <p className="font-[var(--font-heading)] text-[15px] font-bold text-[#161b2a]">
                Client Enablement on Request
              </p>
              <p className="mt-0.5 font-[var(--font-body)] text-[13.5px] text-[#4b5563]">
                Offered on request for Aspirel software customers and project teams.
              </p>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
