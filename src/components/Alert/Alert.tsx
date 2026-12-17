import type { ReactNode } from 'react';
import { CheckCircleIcon, CloseIcon, ErrorIcon, InfoIcon, WarningIcon } from '../../icons';
import { cn } from '../../utils/cn';

export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';

export type AlertProps = {
  variant?: AlertVariant;
  /** Short title that states what happened. */
  title: string;
  /** One or two sentences: what it means or what to do. */
  children?: ReactNode;
  /** Optional action button, outlined in the alert's color. */
  action?: { label: string; onClick: () => void };
  /** Shows the dismiss button (×) and is called when it is pressed. */
  onDismiss?: () => void;
  /**
   * Announce urgently (role="alert"). Defaults to true for danger,
   * false for the others (role="status").
   */
  urgent?: boolean;
  className?: string;
};

const variantClasses: Record<AlertVariant, string> = {
  info: 'border-feedback-info-border bg-feedback-info-bg text-feedback-info-text',
  success: 'border-feedback-success-border bg-feedback-success-bg text-feedback-success-text',
  warning: 'border-feedback-warning-border bg-feedback-warning-bg text-feedback-warning-text',
  danger: 'border-feedback-danger-border bg-feedback-danger-bg text-feedback-danger-text',
};

const iconClasses: Record<AlertVariant, string> = {
  info: 'text-feedback-info-icon',
  success: 'text-feedback-success-icon',
  warning: 'text-feedback-warning-icon',
  danger: 'text-feedback-danger-icon',
};

const icons: Record<AlertVariant, ReactNode> = {
  info: <InfoIcon />,
  success: <CheckCircleIcon />,
  warning: <WarningIcon />,
  danger: <ErrorIcon />,
};

/** Status message with an icon, title, description, optional action and dismiss button. */
export function Alert({ variant = 'info', title, children, action, onDismiss, urgent, className }: AlertProps) {
  const isUrgent = urgent ?? variant === 'danger';
  return (
    <div
      role={isUrgent ? 'alert' : 'status'}
      className={cn('flex items-start gap-3 rounded-md border px-4 py-3.5 font-sans', variantClasses[variant], className)}
    >
      <span className={cn('mt-px shrink-0 [&_svg]:size-5.5', iconClasses[variant])}>{icons[variant]}</span>
      <div className="flex-1">
        <h3 className="m-0 text-base/snug font-semibold">{title}</h3>
        {children && <div className="mt-0.5 text-label/normal">{children}</div>}
        {action && (
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={action.onClick}
              className={cn(
                'inline-flex h-9 cursor-pointer items-center rounded-full border-control border-current bg-transparent px-3.5 text-sm font-semibold text-current',
                'transition-colors duration-150 hover:bg-current/10',
                'focus-visible:border-border-focus focus-visible:shadow-focus-gap focus-visible:outline-none',
              )}
            >
              {action.label}
            </button>
          </div>
        )}
      </div>
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onDismiss}
          className={cn(
            '-mt-1.5 -mr-2 grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border-control border-transparent bg-transparent text-current',
            'transition-colors duration-150 hover:bg-current/10',
            'focus-visible:border-border-focus focus-visible:shadow-focus focus-visible:outline-none [&_svg]:size-4.5',
          )}
        >
          <CloseIcon />
        </button>
      )}
    </div>
  );
}
