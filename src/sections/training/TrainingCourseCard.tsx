import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MotionCard } from '../../components/common/MotionPrimitives';
import type { TrainingCourseItem } from '../../types/training';

interface TrainingCourseCardProps {
  course: TrainingCourseItem;
  index: number;
}

export function TrainingCourseCard({ course, index }: TrainingCourseCardProps) {
  return (
    <MotionCard
      delay={index * 0.06}
      hoverY={-6}
      className="group relative flex w-full flex-col justify-between gap-5 overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white p-6 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#112587] to-[#e8c265] transition-transform duration-300 ease-out group-hover:scale-x-100"
      />

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#112587]/8 transition-colors duration-300 group-hover:bg-[#112587]">
            <img
              src={course.icon}
              alt=""
              width={course.iconWidth}
              height={course.iconHeight}
              aria-hidden="true"
              className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
            />
          </div>
          <span className="rounded-full bg-[#112587]/8 px-3 py-1 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.4px] text-[#112587]">
            {course.category}
          </span>
        </div>

        <h3 className="font-[var(--font-heading)] text-[19px] font-bold leading-[26px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
          {course.title}
        </h3>

        <p className="font-[var(--font-body)] text-[14.5px] leading-[22px] text-[#4b5563]">
          {course.description}
        </p>
      </div>

      <div className="flex flex-col gap-3 border-t border-[#e5e7eb] pt-4">
        <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#334155]">
          <span className="rounded-full bg-[#f1f5f9] px-3 py-1">{course.format}</span>
          {course.level && (
            <span className="rounded-full bg-[#f1f5f9] px-3 py-1">{course.level}</span>
          )}
          {course.duration && (
            <span className="rounded-full bg-[#f1f5f9] px-3 py-1">{course.duration}</span>
          )}
        </div>

        <Link
          to="/request-quote"
          className="inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[13.5px] font-semibold text-[#112587] transition-colors hover:text-[#0d1d6b]"
        >
          <span>Enquire About Course</span>
          <ArrowRight
            size={14}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </MotionCard>
  );
}
