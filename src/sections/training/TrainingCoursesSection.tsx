import { FadeInView } from '../../components/common/MotionPrimitives';
import { TRAINING_COURSES } from '../../constants/trainingData';
import { TrainingCourseCard } from './TrainingCourseCard';

export function TrainingCoursesSection() {
  return (
    <section
      id="training-courses"
      aria-labelledby="training-courses-heading"
      className="scroll-mt-24 border-b border-[#e5e7eb] bg-[#f8f9fb]/90 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="flex max-w-[720px] flex-col gap-2.5">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#112587]" />
            <span className="font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] text-[#112587]">
              SOFTWARE TRAINING CATEGORIES
            </span>
          </div>
          <h2
            id="training-courses-heading"
            className="font-[var(--font-heading)] text-[30px] font-bold leading-[1.18] tracking-[-0.025em] text-[#161b2a] sm:text-[36px] lg:text-[40px]"
          >
            Core Autodesk &amp; engineering software areas
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[27px] text-[#4b5563]">
            Select a software area below to enquire about team onboarding, workflow workshops, or
            customised training plans.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TRAINING_COURSES.map((course, index) => (
            <TrainingCourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
