import type { HTMLAttributes, ReactNode } from 'react';
import { CheckCircleIcon, ErrorIcon, InfoIcon, StarIcon, WarningIcon } from '../../icons';
import { cn } from '../../utils/cn';

export type BadgeVariant = 'neutral' | 'info' | 'success' | 'warning' | 'danger' | 'featured';
export type BadgeSize = 'sm' | 'md' | 'lg';

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  /** Status or category. Every status variant shows an icon plus text. */
  variant?: BadgeVariant;
  /** sm = 12px text, md = 14px, lg = 17px (landing pages). */
  size?: BadgeSize;
  /** Replaces the variant's default icon. Pass `null` to hide it (neutral has none). */
  icon?: ReactNode;
  /** Short label, sentence case. */
  children: ReactNode;
};

const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-bg-subtle text-text-primary',
  info: 'bg-feedback-info-bg text-feedback-info-text [&_svg]:text-feedback-info-icon',
  success: 'bg-feedback-success-bg text-feedback-success-text',
  warning: 'bg-feedback-warning-bg text-feedback-warning-text',
  danger: 'bg-feedback-danger-bg text-feedback-danger-text',
  featured: 'bg-accent-badge-bg text-accent-badge-text',
};

const defaultIcons: Record<BadgeVariant, ReactNode> = {
  neutral: null,
  info: <InfoIcon />,
  success: <CheckCircleIcon />,
  warning: <WarningIcon />,
  danger: <ErrorIcon />,
  featured: <StarIcon />,
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'gap-1 px-2 py-1 text-xs [&_svg]:size-3.5',
  md: 'gap-1.5 px-2.5 py-1.5 text-sm [&_svg]:size-4',
  lg: 'gap-2 px-4 py-2 text-button-lg [&_svg]:size-5',
};

/** Display-only status label. Never clickable. */
export function Badge({ variant = 'neutral', size = 'md', icon, className, children, ...rest }: BadgeProps) {
  const shownIcon = icon === undefined ? defaultIcons[variant] : icon;
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm font-sans font-semibold leading-none whitespace-nowrap',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...rest}
    >
      {shownIcon}
      {children}
    </span>
  );
}
