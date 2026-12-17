import { useEffect, useId, useRef, type ReactNode } from 'react';
import { CloseIcon } from '../../icons';
import { cn } from '../../utils/cn';

export type ModalSize = 'sm' | 'md' | 'lg';

export type ModalProps = {
  open: boolean;
  /** Called on Escape, the close button and a click on the backdrop. */
  onClose: () => void;
  /** Dialog title. Labels the dialog for screen readers. */
  title: string;
  /** Body content. */
  children?: ReactNode;
  /** Footer actions, usually a secondary and a primary Button. */
  footer?: ReactNode;
  /** sm = 400px, md = 520px, lg = 720px wide. */
  size?: ModalSize;
};

const sizeClasses: Record<ModalSize, string> = {
  sm: 'max-w-100',
  md: 'max-w-130',
  lg: 'max-w-180',
};

/**
 * Modal dialog built on the native <dialog> element. The browser moves focus in,
 * keeps it inside, makes the page behind inert and closes on Escape; focus
 * returns to the control that opened it.
 */
export function Modal({ open, onClose, title, children, footer, size = 'md' }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      opener.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
      opener.current?.focus();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={(e) => {
        // Handles Escape directly too, so it works the same with scripted key presses.
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
        }
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={cn(
        'm-auto w-11/12 max-h-11/12 overflow-auto rounded-lg border-0 bg-bg-surface p-0 font-sans text-text-primary shadow-lg',
        'backdrop:bg-overlay-scrim',
        sizeClasses[size],
      )}
    >
      <div className="flex items-start justify-between gap-3 px-5 pt-5">
        <h2 id={titleId} className="m-0 font-display text-2xl/tight font-semibold">
          {title}
        </h2>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className={cn(
            '-mt-2.5 -mr-2.5 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border-control border-transparent bg-transparent text-text-secondary',
            'transition-colors duration-150 hover:bg-action-tertiary-hover hover:text-text-primary',
            'focus-visible:border-border-focus focus-visible:shadow-focus focus-visible:outline-none [&_svg]:size-5',
          )}
        >
          <CloseIcon />
        </button>
      </div>
      <div className="px-5 pt-2.5 pb-1 text-text-secondary">{children}</div>
      {footer && <div className="flex flex-wrap justify-end gap-2.5 px-5 pt-4 pb-5">{footer}</div>}
    </dialog>
  );
}
