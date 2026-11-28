import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import faqChevronIcon from '../../assets/icons/autodesk/faq-chevron.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { AUTODESK_FAQS } from '../../constants/autodeskData';

export function AutodeskFaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="autodesk-faq"
      aria-labelledby="autodesk-faq-heading"
      className="bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-narrow)] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="flex flex-col items-center gap-1.5 text-center">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-primary)]">
            PROCUREMENT CLARIFICATIONS
          </p>
          <h2
            id="autodesk-faq-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Frequently Asked Questions
          </h2>
          <p className="font-[var(--font-body)] text-[16px] font-normal leading-[26px] text-[var(--color-muted)]">
            Everything you need to know about purchasing, licensing compliance, and
            technical support in Uganda.
          </p>
        </FadeInView>

        <div className="flex flex-col gap-4">
          {AUTODESK_FAQS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-[8px] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-[var(--color-surface-alt)]/50 cursor-pointer"
                >
                  <span className="font-[var(--font-heading)] text-[16px] font-semibold leading-[24px] text-[var(--color-ink-dark)] sm:text-[18px] sm:leading-[26px]">
                    {item.question}
                  </span>
                  <img
                    src={faqChevronIcon}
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
                      transition={{ duration: 0.22, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-[var(--color-border)] px-6 pb-6 pt-4 font-[var(--font-body)] text-[15px] font-normal leading-[24px] text-[var(--color-body)]">
                        {item.answer}
                      </p>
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
