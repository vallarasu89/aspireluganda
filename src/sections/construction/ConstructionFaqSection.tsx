import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import faqChevronIcon from '../../assets/icons/construction/faq-chevron.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { CONSTRUCTION_FAQ_ITEMS } from '../../constants/constructionData';

export function ConstructionFaqSection() {
  const [openId, setOpenId] = useState<string>(CONSTRUCTION_FAQ_ITEMS[0]?.id ?? '');
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="construction-faq-heading"
      className="scroll-mt-36 bg-[var(--color-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[880px] flex-col gap-10 px-4 sm:px-8">
        <FadeInView className="flex flex-col gap-2 text-center">
          <p className="font-[var(--font-body)] text-[14px] font-semibold uppercase leading-[20px] tracking-[0.8px] text-[var(--color-primary)]">
            TECHNICAL &amp; PROCUREMENT FAQ
          </p>
          <h2
            id="construction-faq-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[36px] sm:leading-[44px]"
          >
            Frequently Asked Questions
          </h2>
        </FadeInView>

        <div className="flex flex-col gap-4">
          {CONSTRUCTION_FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-[14px] border border-[var(--color-surface-tint)] bg-[var(--color-surface-alt)] transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-[var(--font-heading)] text-[17px] font-semibold leading-[26px] text-[var(--color-ink-dark)]">
                    {item.question}
                  </span>
                  <img
                    src={faqChevronIcon}
                    alt=""
                    width={14}
                    height={8}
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
                      <div className="border-t border-[var(--color-surface-tint)] px-6 pb-5 pt-4 font-[var(--font-body)] text-[15px] leading-[24px] text-[var(--color-muted)]">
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
