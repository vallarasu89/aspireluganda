interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark' | 'gold';
  maxWidthClass?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  maxWidthClass = 'max-w-[672px]',
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  const eyebrowColor =
    theme === 'dark'
      ? 'text-[var(--color-accent-light)]'
      : theme === 'gold'
        ? 'text-[var(--color-accent-eyebrow)]'
        : 'text-[var(--color-eyebrow)]';

  const titleColor =
    theme === 'dark'
      ? 'text-[var(--color-white)]'
      : theme === 'gold'
        ? 'text-[var(--color-accent-text)]'
        : 'text-[var(--color-heading)]';

  const descriptionColor =
    theme === 'dark'
      ? 'text-[var(--color-on-dark)]'
      : theme === 'gold'
        ? 'text-[var(--color-accent-text)]'
        : 'text-[var(--color-body)]';

  return (
    <div
      className={`flex flex-col gap-1 ${maxWidthClass} ${
        isCentered ? 'mx-auto items-center text-center' : 'items-start text-left'
      }`}
    >
      <p
        className={`font-[var(--font-body)] text-[12px] font-semibold uppercase leading-[16px] tracking-[1.2px] ${eyebrowColor}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-[var(--font-heading)] text-[28px] font-bold leading-[36px] tracking-[-0.36px] sm:text-[34px] sm:leading-[42px] lg:text-[36px] lg:leading-[44px] ${titleColor}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-1 font-[var(--font-body)] text-[16px] font-normal leading-[26px] ${descriptionColor}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
