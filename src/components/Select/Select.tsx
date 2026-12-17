import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronDownIcon } from '../../icons';
import { cn } from '../../utils/cn';
import { controlClasses, FieldError, FieldHelp, FieldLabel } from '../Field/Field';

export type SelectOption = {
  value: string;
  label: string;
  /** Short note shown on the right of the option, e.g. "6 spots". */
  note?: string;
  /** Shown but cannot be chosen; keyboard navigation skips it. */
  disabled?: boolean;
};

export type SelectProps = {
  label: string;
  options: SelectOption[];
  /** Controlled value. Leave out and use `defaultValue` for an uncontrolled select. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  /** Error message. Sets aria-invalid and replaces the helper text. */
  error?: string;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
};

/**
 * Custom listbox select (ARIA listbox pattern). Arrow keys, Home, End, Enter,
 * Space, Escape and type-ahead are supported.
 *
 * Placement: the option list opens inside the component, below the field. Do not
 * put a Select inside a container that clips its contents (`overflow-hidden`,
 * `overflow-auto`, `overflow-scroll`, `overflow-clip`), such as a scrolling panel,
 * a table cell or a card with clipped corners: the list is cut off at that
 * container's edge, and the container may scroll to show the highlighted option,
 * which hides the field and its label. Leave room below the field for the open list (up to 256px,
 * about 5 options, before it scrolls). See the "Inside a clipping container" story.
 */
export function Select({
  label,
  options,
  value,
  defaultValue,
  onChange,
  placeholder = 'Choose an option',
  helperText,
  error,
  required,
  disabled,
  id,
  className,
}: SelectProps) {
  const autoId = useId();
  const baseId = id ?? `select-${autoId}`;
  const labelId = `${baseId}-label`;
  const valueId = `${baseId}-value`;
  const listId = `${baseId}-list`;
  const messageId = `${baseId}-message`;

  const [internal, setInternal] = useState(defaultValue);
  const selected = value !== undefined ? value : internal;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', timer: 0 });

  const usable = (i: number) => options[i] !== undefined && !options[i].disabled;
  const selectedIndex = options.findIndex((o) => o.value === selected);
  const selectedOption = options[selectedIndex];

  const openList = () => {
    setOpen(true);
    setActive(selectedIndex >= 0 ? selectedIndex : options.findIndex((_, i) => usable(i)));
  };
  const closeList = (returnFocus: boolean) => {
    setOpen(false);
    setActive(-1);
    if (returnFocus) buttonRef.current?.focus();
  };
  const pick = (i: number) => {
    if (!usable(i)) return;
    if (value === undefined) setInternal(options[i].value);
    onChange?.(options[i].value);
    closeList(true);
  };
  const step = (from: number, dir: 1 | -1) => {
    let i = from;
    for (let n = 0; n < options.length; n++) {
      i = (i + dir + options.length) % options.length;
      if (usable(i)) return i;
    }
    return from;
  };

  useEffect(() => {
    if (open) listRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) closeList(false);
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [open]);

  useEffect(() => {
    if (open && active >= 0) {
      document.getElementById(`${baseId}-opt-${active}`)?.scrollIntoView({ block: 'nearest' });
    }
  }, [active, open, baseId]);

  const onButtonKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
      e.preventDefault();
      openList();
    }
  };

  const onListKey = (e: KeyboardEvent<HTMLUListElement>) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActive((a) => step(a, 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActive((a) => step(a, -1));
        break;
      case 'Home':
        e.preventDefault();
        setActive(step(-1, 1));
        break;
      case 'End':
        e.preventDefault();
        setActive(step(options.length, -1));
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        pick(active);
        break;
      case 'Escape':
        e.preventDefault();
        closeList(true);
        break;
      case 'Tab':
        closeList(false);
        break;
      default:
        if (e.key.length === 1) {
          window.clearTimeout(typed.current.timer);
          typed.current.text += e.key.toLowerCase();
          typed.current.timer = window.setTimeout(() => (typed.current.text = ''), 600);
          const match = options.findIndex((o, i) => usable(i) && o.label.toLowerCase().startsWith(typed.current.text));
          if (match >= 0) setActive(match);
        }
    }
  };

  const hasMessage = Boolean(error || helperText);

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <FieldLabel id={labelId} required={required}>
        {label}
      </FieldLabel>
      <div ref={rootRef} className="relative">
        <button
          ref={buttonRef}
          id={`${baseId}-button`}
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-labelledby={`${labelId} ${valueId}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          onClick={() => (open ? closeList(true) : openList())}
          onKeyDown={onButtonKey}
          className={cn(controlClasses, 'flex cursor-pointer items-center justify-between gap-3 text-left', open && 'border-border-focus')}
        >
          <span id={valueId} className={cn('truncate', !selectedOption && 'text-text-secondary', disabled && 'text-text-disabled')}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDownIcon
            className={cn('size-4.5 shrink-0 transition-transform duration-150', disabled ? 'text-text-disabled' : 'text-text-secondary', open && 'rotate-180')}
          />
        </button>
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={labelId}
          aria-activedescendant={open && active >= 0 ? `${baseId}-opt-${active}` : undefined}
          hidden={!open}
          onKeyDown={onListKey}
          className="absolute inset-x-0 top-full z-20 mt-1.5 max-h-64 list-none overflow-auto rounded-md border border-border-default bg-bg-surface p-1.5 shadow-md focus:outline-none"
        >
          {options.map((option, i) => {
            const isSelected = option.value === selected;
            return (
              <li
                key={option.value}
                id={`${baseId}-opt-${i}`}
                role="option"
                aria-selected={isSelected}
                aria-disabled={option.disabled || undefined}
                onClick={() => pick(i)}
                onPointerMove={() => usable(i) && setActive(i)}
                className={cn(
                  'flex cursor-pointer justify-between gap-2.5 rounded-sm px-3 py-2.5 text-base',
                  i === active && 'bg-action-tertiary-hover',
                  isSelected && 'font-semibold text-text-link',
                  option.disabled && 'cursor-not-allowed text-text-disabled',
                )}
              >
                <span>{option.label}</span>
                {option.note && <small className="text-sm text-text-secondary">{option.note}</small>}
              </li>
            );
          })}
        </ul>
      </div>
      {error ? (
        <FieldError id={messageId}>{error}</FieldError>
      ) : (
        helperText && <FieldHelp id={messageId}>{helperText}</FieldHelp>
      )}
    </div>
  );
}
