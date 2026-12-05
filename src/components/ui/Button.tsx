import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'accent' | 'primary' | 'glass' | 'whatsapp' | 'dark' | 'outline';
type Size = 'sm' | 'md' | 'lg';
type Shape = 'rounded' | 'pill';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  shape?: Shape;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    to?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: undefined;
  };

type ButtonAsRouterLink = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    to: string;
    href?: undefined;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor | ButtonAsRouterLink;

const VARIANT_CLASSES: Record<Variant, string> = {
  accent:
    'bg-[#e8c265] text-[#0f172a] font-bold hover:bg-[#dfb54d] shadow-md focus-visible:outline-[#e8c265]',
  primary:
    'bg-[#112587] text-white font-semibold hover:bg-[#0d1d6b] shadow-sm focus-visible:outline-[#112587]',
  dark:
    'bg-[#0f172a] text-white font-semibold hover:bg-[#1e293b] shadow-sm focus-visible:outline-[#0f172a]',
  glass:
    'border border-white/35 bg-[#0f172a]/45 text-white font-semibold backdrop-blur-md hover:bg-white/20 focus-visible:outline-white',
  whatsapp:
    'bg-[var(--color-whatsapp)] text-white font-semibold hover:bg-[var(--color-whatsapp-hover)] shadow-sm focus-visible:outline-[var(--color-whatsapp)]',
  outline:
    'border border-[#e2e8f0] bg-white text-[#0f172a] font-semibold hover:border-[#cbd5e1] hover:bg-[#f8fafc] focus-visible:outline-[#112587]',
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: 'h-10 px-4 text-[13.5px]',
  md: 'h-11 px-5 text-[14px]',
  lg: 'h-12 px-6 sm:px-7 text-[14.5px]',
};

const SHAPE_CLASSES: Record<Shape, string> = {
  rounded: 'rounded-[8px]',
  pill: 'rounded-full',
};

export function Button({
  variant = 'accent',
  size = 'lg',
  shape = 'rounded',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-[var(--font-heading)] leading-[22px] tracking-[0.01em] transition-all duration-200 active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2';

  const combined = `${baseClasses} ${SIZE_CLASSES[size]} ${SHAPE_CLASSES[shape]} ${VARIANT_CLASSES[variant]} ${className}`;

  if ('to' in rest && rest.to !== undefined) {
    const { to, ...linkProps } = rest;
    return (
      <Link to={to} className={combined} {...linkProps}>
        {children}
      </Link>
    );
  }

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
