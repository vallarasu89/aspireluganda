import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeInView } from '../../components/common/MotionPrimitives';
import type { TrainingCourseItem } from '../../types/training';

interface TrainingCourseCardProps {
  course: TrainingCourseItem;
  index: number;
}

export function TrainingCourseCard({ course, index }: TrainingCourseCardProps) {
  return (
    <FadeInView delay={index * 0.05} className="flex">
      <article className="group flex w-full flex-col justify-between gap-5 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-xs)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-primary)]/30 hover:shadow-[var(--shadow-md)]">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex size-12 items-center justify-center rounded-[8px] bg-[var(--color-surface-tint)]">
              <img
                src={course.icon}
                alt=""
                width={course.iconWidth}
                height={course.iconHeight}
                aria-hidden="true"
              />
            </div>
            <span className="rounded-full bg-[var(--color-surface-alt)] px-3 py-1 font-[var(--font-body)] text-[11px] font-semibold uppercase tracking-[0.4px] text-[var(--color-primary)]">
              {course.category}
            </span>
          </div>

          <h3 className="font-[var(--font-heading)] text-[20px] font-bold leading-[28px] text-[var(--color-ink-dark)]">
            {course.title}
          </h3>

          <p className="font-[var(--font-body)] text-[14.5px] leading-[22px] text-[var(--color-muted)]">
            {course.description}
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--color-border)] pt-4">
          <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-[var(--color-body)]">
            <span className="rounded-[4px] bg-[var(--color-surface-alt)] px-2.5 py-1">
              {course.format}
            </span>
            {course.level && (
              <span className="rounded-[4px] bg-[var(--color-surface-alt)] px-2.5 py-1">
                {course.level}
              </span>
            )}
            {course.duration && (
              <span className="rounded-[4px] bg-[var(--color-surface-alt)] px-2.5 py-1">
                {course.duration}
              </span>
            )}
          </div>

          <Link
            to="/request-quote"
            className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[14px] font-semibold text-[var(--color-primary)] transition-colors hover:text-[var(--color-secondary)]"
          >
            <span>Enquire About Course</span>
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
