import { useId, useLayoutEffect, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { FieldError } from '../Field/Field';

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  /** Visible, clickable label. */
  label: ReactNode;
  /** Secondary line under the label. */
  description?: ReactNode;
  /** Shows a dash: some, not all, of a group is selected. */
  indeterminate?: boolean;
  /** Error message. Sets aria-invalid. */
  error?: string;
};

/**
 * Native checkbox with a Harborlight box. The real input sits on top of the
 * box (invisible), so clicks, keyboard and screen readers all use the native control.
 * Group several checkboxes in a <fieldset> with a <legend>.
 */
export function Checkbox({ label, description, indeterminate = false, error, id, disabled, className, ...rest }: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? `checkbox-${autoId}`;
  const errorId = `${inputId}-error`;
  const ref = useRef<HTMLInputElement>(null);

  // `indeterminate` exists only as a DOM property, not an HTML attribute, so it is set here.
  // A layout effect runs before the browser paints and before tests run, so the dash never
  // shows late. It runs on every render because a click clears the DOM value by itself,
  // and React would not set it again while the prop stays the same.
  useLayoutEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  });

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label
        htmlFor={inputId}
        className={cn(
          'flex items-start gap-3 text-base text-text-primary',
          disabled ? 'cursor-not-allowed text-text-disabled' : 'cursor-pointer',
        )}
      >
        <span className="relative mt-px flex size-5.5 shrink-0 items-center justify-center">
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            {...rest}
          />
          <span
            aria-hidden="true"
            className={cn(
              'size-5.5 rounded-sm border-2 border-border-strong bg-bg-surface transition-colors duration-150',
              'peer-hover:border-text-secondary',
              'peer-checked:border-action-primary-bg peer-checked:bg-action-primary-bg',
              'peer-indeterminate:border-action-primary-bg peer-indeterminate:bg-action-primary-bg',
              'peer-focus-visible:border-border-focus peer-focus-visible:shadow-focus-gap',
              'peer-aria-invalid:border-feedback-danger-border',
              'peer-disabled:border-border-default peer-disabled:bg-bg-subtle',
            )}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute hidden size-3.5 text-action-primary-text peer-checked:block peer-indeterminate:hidden"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute hidden h-0.5 w-2.5 rounded-full bg-action-primary-text peer-indeterminate:block"
          />
        </span>
        <span className="flex flex-col">
          <span>{label}</span>
          {description && <span className="text-sm text-text-secondary">{description}</span>}
        </span>
      </label>
      {error && (
        <div className="pl-8.5">
          <FieldError id={errorId}>{error}</FieldError>
        </div>
      )}
    </div>
  );
}
