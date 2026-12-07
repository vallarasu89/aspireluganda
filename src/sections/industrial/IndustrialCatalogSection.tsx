import cardChevronIcon from '../../assets/icons/industrial/card-chevron.svg';
import { FadeInView, MotionCard } from '../../components/common/MotionPrimitives';
import type { IndustrialCatalogCategory } from '../../types/industrial';

interface IndustrialCatalogSectionProps {
  category: IndustrialCatalogCategory;
  isDark?: boolean;
}

export function IndustrialCatalogSection({
  category,
  isDark = false,
}: IndustrialCatalogSectionProps) {
  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-heading`}
      className={`scroll-mt-24 border-b py-20 lg:py-28 ${
        isDark
          ? 'border-white/10 bg-[#0f172a] text-white'
          : 'border-[#e2e8f0] bg-white/90 text-[#0f172a]'
      }`}
    >
      <div className="mx-auto flex max-w-[var(--container-width)] flex-col gap-10 px-4 sm:px-8">
        <FadeInView
          y={28}
          duration={0.68}
          className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div className="flex max-w-[760px] flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className={`h-[2px] w-7 ${isDark ? 'bg-[#e8c265]' : 'bg-[#112587]'}`}
              />
              <p
                className={`font-[var(--font-body)] text-[11.5px] font-bold uppercase tracking-[1.4px] ${
                  isDark ? 'text-[#e8c265]' : 'text-[#112587]'
                }`}
              >
                {category.eyebrow}
              </p>
            </div>
            <h2
              id={`${category.id}-heading`}
              className={`font-[var(--font-heading)] text-[30px] font-bold leading-[1.15] tracking-[-0.025em] sm:text-[36px] lg:text-[40px] ${
                isDark ? 'text-white' : 'text-[#0f172a]'
              }`}
            >
              {category.title}
            </h2>
            <p
              className={`font-[var(--font-body)] text-[16px] leading-[26px] ${
                isDark ? 'text-[#cbd5e1]' : 'text-[#475569]'
              }`}
            >
              {category.description}
            </p>
          </div>

          <div
            className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 ${
              isDark
                ? 'border-white/15 bg-white/[0.06] text-[#e2e8f0]'
                : 'border-[#e2e8f0] bg-[#f8fafc] text-[#475569]'
            }`}
          >
            <img
              src={category.complianceIcon}
              alt=""
              width={category.complianceIconWidth}
              height={category.complianceIconHeight}
              aria-hidden="true"
              className={`shrink-0 ${isDark ? 'brightness-0 invert' : ''}`}
            />
            <span className="font-[var(--font-body)] text-[13px] font-medium">
              {category.complianceLabel}
            </span>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {category.cards.map((card, idx) =>
            card.wide ? (
              <MotionCard
                key={card.id}
                delay={idx * 0.06}
                hoverY={-5}
                className={`group relative flex flex-col justify-between gap-6 overflow-hidden rounded-[14px] border p-6 transition-colors duration-300 md:col-span-2 ${
                  isDark
                    ? 'border-white/10 bg-white/[0.04] backdrop-blur-xs hover:border-[#e8c265]/50 hover:bg-white/[0.08]'
                    : 'border-[#e5e7eb] bg-white shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                    isDark
                      ? 'bg-gradient-to-r from-[#e8c265] to-[#112587]'
                      : 'bg-gradient-to-r from-[#112587] to-[#e8c265]'
                  }`}
                />
                <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
                  <div className="overflow-hidden rounded-[14px] bg-[#0b1644]">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      className="aspect-[376/274] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 font-[var(--font-body)] text-[11.5px] font-semibold ${
                          isDark
                            ? 'bg-[#e8c265]/15 text-[#e8c265]'
                            : 'bg-[#112587]/10 text-[#112587]'
                        }`}
                      >
                        {card.badge}
                      </span>
                      <div
                        className={`flex size-11 shrink-0 items-center justify-center rounded-[12px] transition-colors duration-300 ${
                          isDark
                            ? 'bg-[#e8c265]/15 group-hover:bg-[#e8c265]'
                            : 'bg-[#112587]/8 group-hover:bg-[#112587]'
                        }`}
                      >
                        <img
                          src={card.icon}
                          alt=""
                          width={card.iconWidth}
                          height={card.iconHeight}
                          aria-hidden="true"
                          className={`shrink-0 transition-all duration-300 ${
                            isDark
                              ? 'brightness-0 invert group-hover:invert-0'
                              : 'group-hover:brightness-0 group-hover:invert'
                          }`}
                        />
                      </div>
                    </div>

                    <h3
                      className={`font-[var(--font-heading)] text-[19px] font-bold leading-[27px] ${
                        isDark ? 'text-white' : 'text-[#0f172a]'
                      }`}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={`font-[var(--font-body)] text-[14.5px] leading-[22px] ${
                        isDark ? 'text-[#cbd5e1]' : 'text-[#475569]'
                      }`}
                    >
                      {card.description}
                    </p>

                    {card.tags && card.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {card.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-full px-3 py-1 font-[var(--font-body)] text-[11.5px] font-semibold ${
                              isDark
                                ? 'bg-white/10 text-white/90'
                                : 'bg-white text-[#0f172a] ring-1 ring-[#e2e8f0]'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div
                  className={`flex flex-wrap items-center justify-between gap-2 border-t pt-4 ${
                    isDark ? 'border-white/10' : 'border-[#e2e8f0]'
                  }`}
                >
                  <span
                    className={`font-[var(--font-body)] text-[13.5px] font-semibold ${
                      isDark ? 'text-[#94a3b8]' : 'text-[#64748b]'
                    }`}
                  >
                    {card.footerNote}
                  </span>
                  <a
                    href="#get-a-quote"
                    className={`inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[14px] font-semibold transition-opacity hover:opacity-80 ${
                      isDark ? 'text-[#e8c265]' : 'text-[#112587]'
                    }`}
                  >
                    <span>{card.linkLabel}</span>
                    <img
                      src={cardChevronIcon}
                      alt=""
                      width={5}
                      height={8}
                      aria-hidden="true"
                      className={isDark ? 'brightness-0 invert' : ''}
                    />
                  </a>
                </div>
              </MotionCard>
            ) : (
              <MotionCard
                key={card.id}
                delay={idx * 0.06}
                hoverY={-6}
                className={`group relative flex flex-col justify-between gap-4 overflow-hidden rounded-[14px] border p-6 transition-colors duration-300 ${
                  isDark
                    ? 'border-white/10 bg-white/[0.04] backdrop-blur-xs hover:border-[#e8c265]/50 hover:bg-white/[0.08]'
                    : 'border-[#e5e7eb] bg-white shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] hover:border-[#112587]/40 hover:shadow-[0_22px_42px_-16px_rgba(17,37,135,0.2)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                    isDark
                      ? 'bg-gradient-to-r from-[#e8c265] to-[#112587]'
                      : 'bg-gradient-to-r from-[#112587] to-[#e8c265]'
                  }`}
                />
                <div className="flex flex-col gap-3">
                  <div className="overflow-hidden rounded-[14px] bg-[#0b1644]">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      className="aspect-[340/256] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span
                      className={`rounded-full px-3 py-1 font-[var(--font-body)] text-[11.5px] font-semibold ${
                        isDark
                          ? 'bg-[#e8c265]/15 text-[#e8c265]'
                          : 'bg-[#112587]/10 text-[#112587]'
                      }`}
                    >
                      {card.badge}
                    </span>
                    <div
                      className={`flex size-11 shrink-0 items-center justify-center rounded-[12px] transition-colors duration-300 ${
                        isDark
                          ? 'bg-[#e8c265]/15 group-hover:bg-[#e8c265]'
                          : 'bg-[#112587]/8 group-hover:bg-[#112587]'
                      }`}
                    >
                      <img
                        src={card.icon}
                        alt=""
                        width={card.iconWidth}
                        height={card.iconHeight}
                        aria-hidden="true"
                        className={`shrink-0 transition-all duration-300 ${
                          isDark
                            ? 'brightness-0 invert group-hover:invert-0'
                            : 'group-hover:brightness-0 group-hover:invert'
                        }`}
                      />
                    </div>
                  </div>

                  <h3
                    className={`font-[var(--font-heading)] text-[18px] font-bold leading-[26px] ${
                      isDark ? 'text-white' : 'text-[#0f172a]'
                    }`}
                  >
                    {card.title}
                  </h3>

                  <p
                    className={`font-[var(--font-body)] text-[14px] leading-[22px] ${
                      isDark ? 'text-[#cbd5e1]' : 'text-[#475569]'
                    }`}
                  >
                    {card.description}
                  </p>
                </div>

                <div
                  className={`flex flex-wrap items-center justify-between gap-2 border-t pt-4 ${
                    isDark ? 'border-white/10' : 'border-[#e2e8f0]'
                  }`}
                >
                  <span
                    className={`font-[var(--font-body)] text-[13.5px] font-semibold ${
                      isDark ? 'text-[#94a3b8]' : 'text-[#64748b]'
                    }`}
                  >
                    {card.footerNote}
                  </span>
                  <a
                    href="#get-a-quote"
                    className={`inline-flex items-center gap-1.5 font-[var(--font-heading)] text-[14px] font-semibold transition-opacity hover:opacity-80 ${
                      isDark ? 'text-[#e8c265]' : 'text-[#112587]'
                    }`}
                  >
                    <span>{card.linkLabel}</span>
                    <img
                      src={cardChevronIcon}
                      alt=""
                      width={5}
                      height={8}
                      aria-hidden="true"
                      className={isDark ? 'brightness-0 invert' : ''}
                    />
                  </a>
                </div>
              </MotionCard>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
