import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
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
  chevronIcon: string;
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
  itemClassName = 'overflow-hidden rounded-[8px] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]',
  buttonClassName = 'flex w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-[var(--color-surface-alt)]/50 cursor-pointer',
  questionClassName = 'font-[var(--font-heading)] text-[16px] font-semibold leading-[24px] text-[var(--color-ink-dark)] sm:text-[18px] sm:leading-[26px]',
  answerClassName = 'border-t border-[var(--color-border)] px-6 pb-6 pt-4 font-[var(--font-body)] text-[15px] font-normal leading-[24px] text-[var(--color-body)]',
  idPrefix = '',
}: FaqAccordionSectionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (itemId: string) => {
    setOpenId((prev) => (prev === itemId ? null : itemId));
  };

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

        <div className="flex flex-col gap-4">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${idPrefix}${item.id}-panel`;
            const buttonId = `${idPrefix}${item.id}-button`;

            return (
              <div key={item.id} className={itemClassName}>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className={buttonClassName}
                >
                  <div className="flex items-center gap-4">
                    {item.number && (
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eef1fb] text-[12px] font-bold text-[#1a2881]">
                        {item.number}
                      </span>
                    )}
                    <span className={questionClassName}>{item.question}</span>
                  </div>

                  <img
                    src={chevronIcon}
                    alt=""
                    width={12}
                    height={7.4}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className={answerClassName}>{item.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
