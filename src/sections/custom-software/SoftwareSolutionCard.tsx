import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import type { SoftwareSolutionItem } from '../../types/customSoftware';

interface SoftwareSolutionCardProps {
  solution: SoftwareSolutionItem;
  index: number;
}

export function SoftwareSolutionCard({ solution, index }: SoftwareSolutionCardProps) {
  return (
    <FadeInView delay={index * 0.05} className="flex">
      <article className="group flex w-full flex-col justify-between gap-5 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-primary)]/30 hover:shadow-[var(--shadow-md)]">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex size-12 items-center justify-center rounded-[8px] bg-[var(--color-primary)]">
              <img
                src={solution.icon}
                alt=""
                width={solution.iconWidth}
                height={solution.iconHeight}
                aria-hidden="true"
                className="brightness-0 invert"
              />
            </div>
            <span className="rounded-full bg-[var(--color-surface-alt)] px-3 py-1 font-[var(--font-body)] text-[11px] font-semibold uppercase tracking-[0.4px] text-[var(--color-primary)]">
              {solution.category}
            </span>
          </div>

          <h3 className="font-[var(--font-heading)] text-[20px] font-bold leading-[28px] text-[var(--color-ink-dark)]">
            {solution.title}
          </h3>

          <p className="font-[var(--font-body)] text-[14.5px] leading-[22px] text-[var(--color-muted)]">
            {solution.description}
          </p>
        </div>

        <div className="border-t border-[var(--color-border)] pt-4">
          <Link
            to="/request-quote"
            className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[14px] font-semibold text-[var(--color-primary)] transition-colors hover:text-[var(--color-secondary)]"
          >
            <span>Discuss This Solution</span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </article>
    </FadeInView>
  );
}
