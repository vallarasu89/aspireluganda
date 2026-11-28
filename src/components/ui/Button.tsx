import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'accent' | 'primary' | 'glass' | 'whatsapp';

interface BaseProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<Variant, string> = {
  accent:
    'bg-[var(--color-accent)] text-[var(--color-accent-text)] hover:bg-[var(--color-accent-hover)] shadow-[var(--shadow-md)]',
  primary:
    'bg-[var(--color-primary)] text-[var(--color-white)] hover:bg-[var(--color-primary-hover)] shadow-[var(--shadow-md)]',
  glass:
    'bg-white/10 text-[var(--color-white)] backdrop-blur-[4px] hover:bg-white/20 border border-white/15',
  whatsapp:
    'bg-[var(--color-whatsapp)] text-[var(--color-white)] hover:bg-[var(--color-whatsapp-hover)] shadow-[var(--shadow-md)]',
};

export function Button({
  variant = 'accent',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const baseClasses =
    'inline-flex h-[48px] items-center justify-center gap-2 rounded-[8px] px-6 sm:px-8 font-[var(--font-heading)] text-[16px] font-normal leading-[24px] tracking-[0.16px] transition-all duration-200 active:scale-[0.98] cursor-pointer';

  const combined = `${baseClasses} ${VARIANT_CLASSES[variant]} ${className}`;

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <a href={href} className={combined} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button className={combined} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
