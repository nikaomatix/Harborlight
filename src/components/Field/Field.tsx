import type { ReactNode } from 'react';
import { ErrorIcon } from '../../icons';

/*
 * Internal building blocks shared by TextInput, Checkbox and Select.
 * Not one of the 10 core components, and not exported from the package.
 */

export function FieldLabel({
  htmlFor,
  id,
  required,
  children,
}: {
  htmlFor?: string;
  id?: string;
  required?: boolean;
  children: ReactNode;
}) {
  const Tag = htmlFor ? 'label' : 'span';
  return (
    <Tag htmlFor={htmlFor} id={id} className="text-label font-semibold text-text-primary">
      {children}
      {required && <span className="font-normal text-text-secondary"> (required)</span>}
    </Tag>
  );
}

export function FieldHelp({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="m-0 text-sm text-text-secondary">
      {children}
    </p>
  );
}

export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="m-0 flex items-center gap-1.5 text-sm text-feedback-danger-text">
      <ErrorIcon className="size-4 shrink-0" />
      {children}
    </p>
  );
}

/** Classes shared by every text-like control: inputs and select triggers. */
export const controlClasses = [
  'h-11 w-full rounded-md border-control border-border-strong bg-bg-surface px-3.5 font-sans text-base text-text-primary',
  'transition duration-150 placeholder:text-text-secondary',
  'enabled:hover:border-text-secondary',
  'focus:outline-none focus-visible:border-border-focus focus-visible:shadow-focus-gap',
  'aria-invalid:border-2 aria-invalid:border-feedback-danger-border',
  'disabled:cursor-not-allowed disabled:border-border-default disabled:bg-bg-subtle disabled:text-text-disabled',
].join(' ');
