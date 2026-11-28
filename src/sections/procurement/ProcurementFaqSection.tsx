import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import faqChevronIcon from '../../assets/icons/procurement/faq-chevron.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { PROCUREMENT_FAQ_ITEMS } from '../../constants/procurementData';

export function ProcurementFaqSection() {
  const [openId, setOpenId] = useState<string>('');
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="procurement-faq-heading"
      className="scroll-mt-36 bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[var(--container-narrow)] flex-col gap-14 px-4 sm:px-8">
        <FadeInView className="flex flex-col items-center gap-1.5 text-center">
          <p className="font-[var(--font-body)] text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-eyebrow)]">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2
            id="procurement-faq-heading"
            className="font-[var(--font-heading)] text-[28px] font-semibold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Common Procurement Inquiries
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Essential insights into our contract terms, payment frameworks, customs logistics, and
            delivery guarantees.
          </p>
        </FadeInView>

        <div className="flex flex-col gap-2">
          {PROCUREMENT_FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-[8px] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left cursor-pointer"
                >
                  <span className="font-[var(--font-heading)] text-[17px] font-semibold leading-[26px] text-[var(--color-ink-dark)] sm:text-[18px]">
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
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[var(--color-surface-alt)] px-6 pb-6 pt-4 font-[var(--font-body)] text-[15px] leading-[24px] text-[var(--color-muted)]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
