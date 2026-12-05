import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';

export type FieldSurfaceVariant = 'white' | 'tinted';
export type FieldSize = 'sm' | 'md';

interface SharedFieldProps {
  /** Input label displayed above the field */
  label?: string;
  /** Shows a required asterisk next to the label */
  requiredMark?: boolean;
  /** Color of the required asterisk */
  asteriskTone?: 'navy' | 'red';
  /** Validation error message */
  error?: string;
  /** Surface fill style ('white' matches bordered crisp cards; 'tinted' uses subtle slate fill) */
  variant?: FieldSurfaceVariant;
  /** Field height density ('sm' = 38px/40px compact, 'md' = 44px-48px) */
  fieldSize?: FieldSize;
  /** Extra classes on the outer container wrapper */
  containerClassName?: string;
  /** Custom label classes */
  labelClassName?: string;
}

const SURFACE_CLASSES: Record<FieldSurfaceVariant, string> = {
  white:
    'border border-[#e2e8f5] bg-white text-[#1e293b] placeholder:text-[#94a3b8] focus:border-[#17227c] focus:outline-none',
  tinted:
    'border border-[#e2e8f4] bg-[#f4f6fc] text-[#1e293b] placeholder:text-[#94a3b8] focus:border-[#0f2482] focus:bg-white focus:outline-none',
};

const INPUT_SIZE_CLASSES: Record<FieldSize, string> = {
  sm: 'h-[38px] px-3 text-[12.5px] sm:h-[40px] sm:text-[13px]',
  md: 'h-[44px] px-3.5 text-[13.5px] sm:h-[46px] sm:text-[14px]',
};

function FieldLabel({
  htmlFor,
  label,
  requiredMark,
  asteriskTone = 'navy',
  labelClassName,
}: {
  htmlFor: string;
  label?: string;
  requiredMark?: boolean;
  asteriskTone?: 'navy' | 'red';
  labelClassName?: string;
}) {
  if (!label) return null;
  const asteriskColor = asteriskTone === 'red' ? 'text-red-500' : 'text-[#0f2482]';

  return (
    <label
      htmlFor={htmlFor}
      className={
        labelClassName ??
        'block font-[var(--font-body)] text-[12px] font-semibold text-[#1e293b] sm:text-[12.5px]'
      }
    >
      {label}
      {requiredMark ? <span className={`ml-0.5 ${asteriskColor}`}>*</span> : null}
    </label>
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} role="alert" className="mt-1 font-[var(--font-body)] text-[11.5px] text-red-600">
      {error}
    </p>
  );
}

export interface FormInputProps
  extends SharedFieldProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  ref?: Ref<HTMLInputElement>;
}

/**
 * Reusable labeled text/email/tel input field with consistent styling,
 * required indicator, React Hook Form ref forwarding, and inline error feedback.
 */
export function FormInput({
  id,
  label,
  requiredMark,
  asteriskTone = 'navy',
  error,
  variant = 'white',
  fieldSize = 'sm',
  containerClassName = '',
  labelClassName,
  className = '',
  ref,
  ...rest
}: FormInputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;

  return (
    <div className={containerClassName}>
      <FieldLabel
        htmlFor={fieldId}
        label={label}
        requiredMark={requiredMark}
        asteriskTone={asteriskTone}
        labelClassName={labelClassName}
      />
      <input
        ref={ref}
        id={fieldId}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`${label ? 'mt-1' : ''} w-full rounded-[6px] font-[var(--font-body)] transition-colors ${SURFACE_CLASSES[variant]} ${INPUT_SIZE_CLASSES[fieldSize]} ${
          error ? '!border-red-400' : ''
        } ${className}`}
        {...rest}
      />
      <FieldError id={errorId} error={error} />
    </div>
  );
}

export type SelectOption = string | { label: string; value: string };

export interface FormSelectProps
  extends SharedFieldProps,
    SelectHTMLAttributes<HTMLSelectElement> {
  ref?: Ref<HTMLSelectElement>;
  options?: readonly SelectOption[];
  placeholder?: string;
  children?: ReactNode;
}

/**
 * Reusable labeled select dropdown supporting option lists or custom children.
 */
export function FormSelect({
  id,
  label,
  requiredMark,
  asteriskTone = 'navy',
  error,
  variant = 'white',
  fieldSize = 'sm',
  options,
  placeholder,
  containerClassName = '',
  labelClassName,
  className = '',
  children,
  ref,
  ...rest
}: FormSelectProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;

  return (
    <div className={containerClassName}>
      <FieldLabel
        htmlFor={fieldId}
        label={label}
        requiredMark={requiredMark}
        asteriskTone={asteriskTone}
        labelClassName={labelClassName}
      />
      <select
        ref={ref}
        id={fieldId}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`${label ? 'mt-1' : ''} w-full rounded-[6px] font-[var(--font-body)] font-medium transition-colors ${SURFACE_CLASSES[variant]} ${INPUT_SIZE_CLASSES[fieldSize]} ${
          error ? '!border-red-400' : ''
        } ${className}`}
        {...rest}
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options
          ? options.map((opt) => {
              const value = typeof opt === 'string' ? opt : opt.value;
              const text = typeof opt === 'string' ? opt : opt.label;
              return (
                <option key={value} value={value}>
                  {text}
                </option>
              );
            })
          : children}
      </select>
      <FieldError id={errorId} error={error} />
    </div>
  );
}

export interface FormTextareaProps
  extends SharedFieldProps,
    TextareaHTMLAttributes<HTMLTextAreaElement> {
  ref?: Ref<HTMLTextAreaElement>;
}

/**
 * Reusable labeled multiline textarea field with consistent validation feedback.
 */
export function FormTextarea({
  id,
  label,
  requiredMark,
  asteriskTone = 'navy',
  error,
  variant = 'white',
  containerClassName = '',
  labelClassName,
  className = '',
  rows = 3,
  ref,
  ...rest
}: FormTextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;

  return (
    <div className={containerClassName}>
      <FieldLabel
        htmlFor={fieldId}
        label={label}
        requiredMark={requiredMark}
        asteriskTone={asteriskTone}
        labelClassName={labelClassName}
      />
      <textarea
        ref={ref}
        id={fieldId}
        rows={rows}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`${label ? 'mt-1' : ''} w-full resize-y rounded-[6px] p-3 font-[var(--font-body)] text-[13px] transition-colors sm:text-[13.5px] ${SURFACE_CLASSES[variant]} ${
          error ? '!border-red-400' : ''
        } ${className}`}
        {...rest}
      />
      <FieldError id={errorId} error={error} />
    </div>
  );
}
