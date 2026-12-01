import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';
import type { FieldSize, FieldSurfaceVariant, SelectOption } from './FormField';

export interface SearchableDropdownProps {
  /** Optional element id for trigger button and label association */
  id?: string;
  /** Label displayed above the dropdown */
  label?: string;
  /** Shows a required asterisk next to the label */
  requiredMark?: boolean;
  /** Color of the required asterisk */
  asteriskTone?: 'navy' | 'red';
  /** Selectable options */
  options: readonly SelectOption[];
  /** Currently selected value */
  value: string;
  /** Callback invoked when an option is selected */
  onChange: (value: string) => void;
  /** Placeholder shown when value is empty */
  placeholder?: string;
  /** Placeholder inside the dropdown search input */
  searchPlaceholder?: string;
  /** Whether the inline search box is shown inside the popover */
  searchable?: boolean;
  /** Validation error message */
  error?: string;
  /** Surface fill style ('white' or 'tinted') */
  variant?: FieldSurfaceVariant;
  /** Field height density ('sm' = 38px/40px, 'md' = 44px/46px) */
  fieldSize?: FieldSize;
  /** Wrapper container CSS classes */
  containerClassName?: string;
  /** Custom label CSS classes */
  labelClassName?: string;
  /** Custom button CSS classes */
  className?: string;
}

const SURFACE_CLASSES: Record<FieldSurfaceVariant, string> = {
  white:
    'border border-[#e2e8f5] bg-white text-[#1e293b] hover:border-[#cbd5e1] focus:border-[#17227c]',
  tinted:
    'border border-[#e2e8f4] bg-[#f4f6fc] text-[#1e293b] hover:border-[#cbd5e1] focus:border-[#0f2482] focus:bg-white',
};

const TRIGGER_SIZE_CLASSES: Record<FieldSize, string> = {
  sm: 'h-[38px] px-3 text-[12.5px] sm:h-[40px] sm:text-[13px]',
  md: 'h-[44px] px-3.5 text-[13.5px] sm:h-[46px] sm:text-[14px]',
};

/**
 * Reusable Searchable Dropdown button component.
 * Displays a crisp dropdown trigger and floating searchable options menu
 * with keyboard Escape handling, outside-click dismissal, and visual selection state.
 */
export function SearchableDropdown({
  id,
  label,
  requiredMark,
  asteriskTone = 'navy',
  options,
  value,
  onChange,
  placeholder = 'Select options',
  searchPlaceholder = 'Search input',
  searchable = true,
  error,
  variant = 'white',
  fieldSize = 'sm',
  containerClassName = '',
  labelClassName,
  className = '',
}: SearchableDropdownProps) {
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const errorId = `${triggerId}-error`;
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  const normalizedOptions = options.map((opt) =>
    typeof opt === 'string' ? { label: opt, value: opt } : opt,
  );

  const selectedOption = normalizedOptions.find((opt) => opt.value === value);

  const filteredOptions = query.trim()
    ? normalizedOptions.filter((opt) =>
        opt.label.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : normalizedOptions;

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setQuery('');
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        setQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);

    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 10);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(timer);
    };
  }, [isOpen]);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
    setQuery('');
  };

  const asteriskColor = asteriskTone === 'red' ? 'text-red-500' : 'text-[#0f2482]';

  return (
    <div ref={containerRef} className={`relative ${containerClassName}`}>
      {label ? (
        <label
          htmlFor={triggerId}
          className={
            labelClassName ??
            'block font-[var(--font-body)] text-[12px] font-semibold text-[#1e293b] sm:text-[12.5px]'
          }
        >
          {label}
          {requiredMark ? <span className={`ml-0.5 ${asteriskColor}`}>*</span> : null}
        </label>
      ) : null}

      {/* Trigger Button */}
      <button
        id={triggerId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        onClick={() => {
          setIsOpen((prev) => {
            if (prev) setQuery('');
            return !prev;
          });
        }}
        className={`${label ? 'mt-1' : ''} flex w-full items-center justify-between gap-2 rounded-[6px] text-left font-[var(--font-body)] font-medium transition-colors focus:outline-none cursor-pointer ${SURFACE_CLASSES[variant]} ${TRIGGER_SIZE_CLASSES[fieldSize]} ${
          isOpen ? 'border-[#17227c] ring-2 ring-[#17227c]/12' : ''
        } ${error ? '!border-red-400' : ''} ${className}`}
      >
        <span
          className={`truncate ${
            selectedOption ? 'text-[#1e293b]' : 'font-normal text-[#94a3b8]'
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        <ChevronDown
          className={`size-4 shrink-0 text-[#475569] transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#17227c]' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Popover Searchable Listbox */}
      {isOpen ? (
        <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-[10px] border border-[#e2e8f5] bg-white p-2 shadow-[0_12px_32px_rgba(15,23,42,0.12)]">
          {searchable ? (
            <div className="flex items-center gap-2 rounded-[7px] bg-[#f1f5f9] px-2.5 py-2">
              <Search className="size-4 shrink-0 text-[#64748b]" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label="Search dropdown options"
                className="w-full bg-transparent font-[var(--font-body)] text-[12.5px] text-[#1e293b] placeholder:text-[#94a3b8] focus:outline-none"
              />
            </div>
          ) : null}

          <ul
            role="listbox"
            aria-labelledby={label ? triggerId : undefined}
            className={`${searchable ? 'mt-1.5' : ''} max-h-[210px] space-y-0.5 overflow-y-auto pr-0.5`}
          >
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <li key={opt.value} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => handleSelect(opt.value)}
                      className={`flex w-full items-center justify-between gap-2.5 rounded-[6px] px-2.5 py-2 text-left font-[var(--font-body)] text-[12.5px] transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#edf2fc] font-semibold text-[#112587]'
                          : 'font-medium text-[#334155] hover:bg-[#f8fafc] hover:text-[#0f172a]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <span
                          aria-hidden="true"
                          className={`size-2.5 shrink-0 rounded-full ${
                            isSelected ? 'bg-[#17227c]' : 'bg-[#e2e8f5]'
                          }`}
                        />
                        <span className="truncate">{opt.label}</span>
                      </span>
                      {isSelected ? (
                        <Check className="size-3.5 shrink-0 text-[#17227c]" aria-hidden="true" />
                      ) : null}
                    </button>
                  </li>
                );
              })
            ) : (
              <li className="px-3 py-3 text-center font-[var(--font-body)] text-[12px] text-[#64748b]">
                No matching options found
              </li>
            )}
          </ul>
        </div>
      ) : null}

      {error ? (
        <p id={errorId} role="alert" className="mt-1 font-[var(--font-body)] text-[11.5px] text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
