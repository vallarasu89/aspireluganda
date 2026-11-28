import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import faqChevronDownIcon from '../../assets/icons/technology/faq-chevron-down.svg';
import { FadeInView } from '../../components/common/MotionPrimitives';
import { TECH_FAQ_ITEMS } from '../../constants/technologyData';

export function TechFaqSection() {
  const [openId, setOpenId] = useState<string>(TECH_FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="tech-faq-heading"
      className="scroll-mt-36 bg-[var(--color-background)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[768px] flex-col gap-12 px-4 sm:px-8 lg:gap-14">
        <FadeInView className="flex flex-col items-center gap-1 text-center">
          <p className="font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-[var(--color-electric)]">
            COMMON INQUIRIES
          </p>
          <h2
            id="tech-faq-heading"
            className="font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] text-[var(--color-ink-dark)] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px]"
          >
            Frequently Asked Questions
          </h2>
          <p className="font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
            Clear answers regarding authentic software licensing, Topcon hardware verification, and
            nationwide Ugandan delivery.
          </p>
        </FadeInView>

        <div className="flex flex-col gap-4">
          {TECH_FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `tech-faq-panel-${item.id}`;
            const buttonId = `tech-faq-btn-${item.id}`;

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
                  className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-[var(--color-surface-alt)]/50 cursor-pointer"
                >
                  <span className="font-[var(--font-heading)] text-[17px] font-bold leading-[26px] text-[var(--color-ink-dark)] sm:text-[18px]">
                    {item.question}
                  </span>
                  <img
                    src={faqChevronDownIcon}
                    alt=""
                    width={12}
                    height={7.4}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-4 font-[var(--font-body)] text-[16px] leading-[26px] text-[var(--color-muted)]">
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
