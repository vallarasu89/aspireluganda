import { FadeInView } from '../../components/common/MotionPrimitives';
import { TRAINING_COURSES } from '../../constants/trainingData';
import { TrainingCourseCard } from './TrainingCourseCard';

export function TrainingCoursesSection() {
  return (
    <section
      id="training-courses"
      aria-labelledby="training-courses-heading"
      className="scroll-mt-32 bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-12 px-4 sm:px-8">
        <FadeInView className="flex max-w-[720px] flex-col gap-2">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[1.2px] text-[var(--color-primary)]">
            SOFTWARE TRAINING CATEGORIES
          </p>
          <h2
            id="training-courses-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Core Autodesk &amp; engineering software areas
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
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
