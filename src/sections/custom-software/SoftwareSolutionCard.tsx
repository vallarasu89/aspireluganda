import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MotionCard } from '../../components/common/MotionPrimitives';
import type { SoftwareSolutionItem } from '../../types/customSoftware';

interface SoftwareSolutionCardProps {
  solution: SoftwareSolutionItem;
  index: number;
}

export function SoftwareSolutionCard({ solution, index }: SoftwareSolutionCardProps) {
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
              src={solution.icon}
              alt=""
              width={solution.iconWidth}
              height={solution.iconHeight}
              aria-hidden="true"
              className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
            />
          </div>
          <span className="rounded-full bg-[#112587]/8 px-3 py-1 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.4px] text-[#112587]">
            {solution.category}
          </span>
        </div>

        <h3 className="font-[var(--font-heading)] text-[20px] font-bold leading-[28px] text-[#161b2a] transition-colors group-hover:text-[#112587]">
          {solution.title}
        </h3>

        <p className="font-[var(--font-body)] text-[14.5px] leading-[22px] text-[#4b5563]">
          {solution.description}
        </p>
      </div>

      <div className="border-t border-[#e5e7eb] pt-4">
        <Link
          to="/request-quote"
          className="inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[13.5px] font-semibold text-[#112587] transition-colors hover:text-[#0d1d6b]"
        >
          <span>Discuss This Solution</span>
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
