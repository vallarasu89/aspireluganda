import type { ReactNode } from 'react';
import { FaqAccordion } from './FaqAccordion';
import { FadeInView } from './MotionPrimitives';

export interface FaqAccordionItem {
  id: string;
  question: string;
  answer: string;
  number?: string;
}

export interface FaqAccordionSectionProps {
  id?: string;
  headingId: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  items: FaqAccordionItem[];
  chevronIcon?: string;
  defaultOpenId?: string | null;
  sectionClassName?: string;
  containerClassName?: string;
  headerClassName?: string;
  eyebrowClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  itemClassName?: string;
  buttonClassName?: string;
  questionClassName?: string;
  answerClassName?: string;
  chevronWrapperClassName?: string;
  idPrefix?: string;
}

export function FaqAccordionSection({
  id = 'faq',
  headingId,
  eyebrow,
  title,
  description,
  items,
  chevronIcon,
  defaultOpenId = null,
  sectionClassName = 'bg-[var(--color-background)] py-16 lg:py-24',
  containerClassName = 'mx-auto flex max-w-[var(--container-narrow)] flex-col gap-10 px-4 sm:px-8 lg:gap-12',
  headerClassName = 'flex flex-col items-center gap-1.5 text-center',
  eyebrowClassName = 'font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-primary)]',
  titleClassName = 'font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]',
  descriptionClassName = 'max-w-[576px] font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]',
  itemClassName = 'overflow-hidden rounded-[10px] border border-[#e5e7eb] bg-[var(--color-surface)] shadow-[0_6px_20px_-12px_rgba(15,23,42,0.08)] transition-colors hover:border-[#112587]/35',
  buttonClassName = 'group flex w-full cursor-pointer items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-[#f8f9fb]',
  questionClassName = 'font-[var(--font-heading)] text-[16px] font-semibold leading-[24px] text-[var(--color-ink-dark)] sm:text-[18px] sm:leading-[26px]',
  answerClassName = 'border-t border-[#e5e7eb] px-6 pb-6 pt-4 font-[var(--font-body)] text-[15px] font-normal leading-[24px] text-[var(--color-body)]',
  chevronWrapperClassName = 'flex size-8 shrink-0 items-center justify-center rounded-full bg-[#eef1fb] text-[#112587] transition-colors duration-200 group-hover:bg-[#112587] group-hover:text-white group-aria-expanded:bg-[#112587] group-aria-expanded:text-white',
  idPrefix = '',
}: FaqAccordionSectionProps) {
  return (
    <section id={id} aria-labelledby={headingId} className={sectionClassName}>
      <div className={containerClassName}>
        <FadeInView className={headerClassName}>
          {eyebrow &&
            (typeof eyebrow === 'string' ? (
              <p className={eyebrowClassName}>{eyebrow}</p>
            ) : (
              eyebrow
            ))}
          <h2 id={headingId} className={titleClassName}>
            {title}
          </h2>
          {description && <p className={descriptionClassName}>{description}</p>}
        </FadeInView>

        <FaqAccordion
          items={items}
          defaultOpenId={defaultOpenId}
          chevronIcon={chevronIcon}
          idPrefix={idPrefix}
          maxWidthClass=""
          listClassName="flex flex-col gap-4"
          itemClassName={itemClassName}
          buttonClassName={buttonClassName}
          questionClassName={questionClassName}
          answerClassName={answerClassName}
          chevronWrapperClassName={chevronWrapperClassName}
        />
      </div>
    </section>
  );
}
