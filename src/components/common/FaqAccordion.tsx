import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FadeInView } from './MotionPrimitives';

export interface FaqItem {
  id: string;
  question: string;
  answer: string | ReactNode;
}

export interface FaqAccordionProps {
  /** Array of FAQ question and answer items */
  items: FaqItem[];
  /** Optional eyebrow text displayed above the title (e.g. "FREQUENTLY ASKED QUESTIONS") */
  eyebrow?: string;
  /** Optional section heading title */
  title?: string;
  /** Optional subtitle or description text */
  subtitle?: string;
  /** HTML id for the section container or anchor linking */
  id?: string;
  /** Initial open item id (defaults to null for all closed) */
  defaultOpenId?: string | null;
  /** Custom max-width class for the accordion list (defaults to max-w-[860px]) */
  maxWidthClass?: string;
  /** Optional custom CSS classes for the section heading title */
  titleClassName?: string;
  /** Optional custom CSS classes for accordion question text */
  questionClassName?: string;
  /** Custom CSS classes for the container */
  className?: string;
}

/**
 * Reusable FAQ Accordion component with smooth slow expansion animation,
 * accessible ARIA attributes, and responsive card styling.
 */
export function FaqAccordion({
  items,
  eyebrow,
  title,
  subtitle,
  id,
  defaultOpenId = null,
  maxWidthClass = 'max-w-[860px]',
  titleClassName = 'mt-2 font-[var(--font-heading)] text-[22px] font-bold leading-tight text-[#0f2482] xs:text-[26px] sm:text-[32px] lg:text-[36px]',
  questionClassName = 'font-[var(--font-heading)] text-[14px] font-bold leading-[20px] text-[#0f2482] sm:text-[15.5px] sm:leading-[22px]',
  className = '',
}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (itemId: string) => {
    setOpenId((prev) => (prev === itemId ? null : itemId));
  };

  return (
    <div id={id} className={`w-full ${className}`}>
      {/* Optional Header */}
      {(eyebrow || title || subtitle) && (
        <FadeInView className="flex flex-col items-center text-center">
          {eyebrow && (
            <p className="font-[var(--font-body)] text-[10.5px] font-bold uppercase tracking-[1.2px] text-[#2b4cc4] sm:text-[11px]">
              {eyebrow}
            </p>
          )}

          {title && <h2 className={titleClassName}>{title}</h2>}

          {subtitle && (
            <p className="mt-2 max-w-[650px] font-[var(--font-body)] text-[13.5px] leading-[21px] text-[#555b6e] sm:mt-2.5 sm:text-[14.5px] sm:leading-[23px]">
              {subtitle}
            </p>
          )}
        </FadeInView>
      )}

      {/* Accordion Items List */}
      <div className={`mx-auto flex flex-col gap-2.5 sm:gap-3 ${(eyebrow || title || subtitle) ? 'mt-6 sm:mt-8 lg:mt-10' : ''} ${maxWidthClass}`}>
        {items.map((item, index) => {
          const isOpen = openId === item.id;
          const panelId = `faq-panel-${item.id}`;
          const buttonId = `faq-btn-${item.id}`;

          return (
            <FadeInView
              key={item.id}
              delay={index * 0.04}
              className="overflow-hidden rounded-[8px] border border-[#e2e8f5] bg-white shadow-[0_1px_4px_rgba(17,37,135,0.02)] transition-shadow hover:shadow-[0_4px_12px_rgba(17,37,135,0.05)]"
            >
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-3 p-4 text-left transition-colors hover:bg-[#f8fafd] cursor-pointer sm:gap-4 sm:p-5 sm:px-6"
              >
                <span className={questionClassName}>{item.question}</span>

                {/* Smooth slow rotating Chevron */}
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                  className="shrink-0 text-[#2b4cc4]"
                >
                  <ChevronDown className="size-4 sm:size-4.5" />
                </motion.div>
              </button>

              {/* Smooth slow expanding panel */}
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                    className="overflow-hidden"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="border-t border-[#edf2fc] px-4 pb-4 pt-3 font-[var(--font-body)] text-[13px] font-normal leading-[21px] text-[#555b6e] sm:px-6 sm:pb-6 sm:pt-3.5 sm:text-[14px] sm:leading-[23px]"
                    >
                      {item.answer}
                    </motion.div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </FadeInView>
          );
        })}
      </div>
    </div>
  );
}
