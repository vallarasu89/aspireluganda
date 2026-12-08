import type { ButtonHTMLAttributes, ElementType, ReactNode } from 'react';
import { Link } from 'react-router-dom';

export type ActionButtonVariant = 'navy' | 'gold' | 'whatsapp' | 'outline';

export interface ActionButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Color theme matching the design system */
  variant?: ActionButtonVariant;
  /** Optional Lucide icon component rendered alongside label */
  icon?: ElementType;
  /** Position of the icon relative to the label */
  iconPosition?: 'left' | 'right';
  /** Custom icon CSS class overrides */
  iconClassName?: string;
  
  /** Expands button to 100% width of container */
  fullWidth?: boolean;
  /** Optional loading state (disables interactions and dims button) */
  isLoading?: boolean;
  /** Optional route or URL if rendered as an anchor/Link instead of a button */
  href?: string;
  /** Button label or custom children */
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ActionButtonVariant, string> = {
  navy: 'bg-[#17227c] text-white shadow-xs hover:bg-[#111b63]',
  gold: 'bg-[#e8c265] text-[#251a00] shadow-xs hover:bg-[#ddb552]',
  whatsapp: 'bg-[#25d366] text-white shadow-xs hover:bg-[#1ebe5d]',
  outline:
    'border border-[#d6def7] bg-white text-[#17227c] shadow-2xs hover:bg-[#f4f6fc]',
};

/**
 * Reusable primary CTA & form submit button component matching the royal navy
 * "Submit Specifications for Quotation" button pattern.
 */
export function ActionButton({
  variant = 'navy',
  icon: Icon,
  iconPosition = 'left',
  iconClassName = 'size-4 shrink-0',
  fullWidth = false,
  isLoading = false,
  href,
  type = 'button',
  disabled,
  className = '',
  children,
  ...rest
}: ActionButtonProps) {
  const combinedClasses = `inline-flex h-[44px] items-center justify-center gap-2 rounded-full px-6 font-[var(--font-body)] text-[13.5px] font-bold transition-all duration-200 active:scale-[0.99] disabled:opacity-70 cursor-pointer ${
    fullWidth ? 'w-full' : ''
  } ${VARIANT_CLASSES[variant]} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' ? <Icon className={iconClassName} aria-hidden="true" /> : null}
      <span>{children}</span>
      {Icon && iconPosition === 'right' ? <Icon className={iconClassName} aria-hidden="true" /> : null}
    </>
  );

  if (href) {
    const isInternal = href.startsWith('/') && !href.startsWith('/#');
    if (isInternal) {
      return (
        <Link to={href} className={combinedClasses}>
          {content}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className={combinedClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={combinedClasses}
      {...rest}
    >
      {content}
    </button>
  );
}
