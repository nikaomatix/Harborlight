import { useId, type InputHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import { controlClasses, FieldError, FieldHelp, FieldLabel } from '../Field/Field';

export type TextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  /** Visible label. Always required: placeholders are not labels. */
  label: string;
  /** Hint shown under the field. */
  helperText?: string;
  /** Error message. Sets aria-invalid and replaces the helper text. */
  error?: string;
};

/** Single-line text field with a visible label, helper text and error state. */
export function TextInput({ label, helperText, error, id, required, className, readOnly, ...rest }: TextInputProps) {
  const autoId = useId();
  const inputId = id ?? `input-${autoId}`;
  const messageId = `${inputId}-message`;
  const hasMessage = Boolean(error || helperText);

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <FieldLabel htmlFor={inputId} required={required}>
        {label}
      </FieldLabel>
      <input
        id={inputId}
        required={required}
        readOnly={readOnly}
        aria-invalid={error ? true : undefined}
        aria-describedby={hasMessage ? messageId : undefined}
        className={cn(controlClasses, readOnly && 'border-dashed bg-bg-subtle')}
        {...rest}
      />
      {error ? (
        <FieldError id={messageId}>{error}</FieldError>
      ) : (
        helperText && <FieldHelp id={messageId}>{helperText}</FieldHelp>
      )}
    </div>
  );
}
