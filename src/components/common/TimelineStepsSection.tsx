import type { ReactNode } from 'react';
import { FadeInView } from './MotionPrimitives';

export interface TimelineStepItem {
  key: string | number;
  step: string | number;
  title: string;
  description: string;
  badgeLabel?: string;
  badgeIcon?: string;
  icon?: ReactNode;
}

export interface TimelineStepsSectionProps {
  id?: string;
  headingId: string;
  eyebrow: string;
  title: string;
  description: string;
  steps: TimelineStepItem[];
  sectionClassName?: string;
  cardClassName?: string;
}

export function TimelineStepsSection({
  id,
  headingId,
  eyebrow,
  title,
  description,
  steps,
  sectionClassName = 'bg-white py-8 lg:py-10',
  cardClassName = 'bg-[#f8f9fb] group-hover:bg-white',
}: TimelineStepsSectionProps) {
  return (
    <section id={id} aria-labelledby={headingId} className={sectionClassName}>
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <FadeInView className="mx-auto max-w-[672px] text-center">
          <p className="text-xs font-bold tracking-[0.6px] text-[#112587] uppercase">
            {eyebrow}
          </p>
          <h2
            id={headingId}
            className="mt-2 font-['Poppins'] text-3xl font-bold tracking-[-0.36px] text-[#161b2a] sm:text-[36px] sm:leading-[44px]"
          >
            {title}
          </h2>
          <p className="mt-2 text-base leading-[26px] text-[#555b6e]">{description}</p>
        </FadeInView>

        <div className="relative mx-auto mt-10 w-full max-w-[820px]">
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-5 top-6 w-[2px] bg-gradient-to-b from-[#112587] via-[#e8c265] to-[#112587]/30 sm:left-6"
          />

          <div className="flex flex-col gap-4">
            {steps.map((item, index) => (
              <FadeInView
                key={item.key}
                delay={index * 0.06}
                className="group relative flex items-start gap-4 pl-1 sm:gap-6"
              >
                <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-[#112587] bg-white font-['Poppins'] text-sm font-bold text-[#112587] shadow-xs transition-colors group-hover:bg-[#112587] group-hover:text-white sm:size-12 sm:text-base">
                  {item.icon ?? item.step}
                </div>

                <article
                  className={`flex-1 rounded-2xl border border-slate-200 p-5 shadow-xs transition-all duration-200 group-hover:border-[#112587]/35 group-hover:shadow-md ${cardClassName}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-['Poppins'] text-lg font-bold text-[#161b2a] transition-colors group-hover:text-[#112587]">
                      {item.title}
                    </h3>
                    {item.badgeLabel && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#112587]/15 bg-[#eef1fb] px-3 py-1 text-xs font-semibold tracking-[0.4px] text-[#112587]">
                        {item.badgeIcon && (
                          <img
                            src={item.badgeIcon}
                            alt=""
                            aria-hidden="true"
                            className="size-3.5 shrink-0"
                          />
                        )}
                        <span>{item.badgeLabel}</span>
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-[22.75px] text-[#555b6e]">
                    {item.description}
                  </p>
                </article>
              </FadeInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
