import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  /** Visual style. Use one primary button per view. */
  variant?: ButtonVariant;
  /** sm = 36px, md = 44px, lg = 52px tall. */
  size?: ButtonSize;
  /** Shows a spinner, sets aria-busy and ignores clicks. Keep a label such as "Booking…". */
  loading?: boolean;
  /** Stretches the button to the width of its container. */
  fullWidth?: boolean;
  /** Button label. Sentence case, verb first, up to four words. Leave out when `iconOnly` is set. */
  children?: ReactNode;
  /** Icon shown before the label. */
  iconStart?: ReactNode;
  /** Icon shown after the label. */
  iconEnd?: ReactNode;
  /** Renders a circular button that shows only `icon`. Requires `aria-label`. */
  iconOnly?: boolean;
  /** The icon for an icon-only button. */
  icon?: ReactNode;
};

const sizeClasses: Record<ButtonSize, { text: string; icon: string; glyph: string }> = {
  sm: { text: 'h-9 px-3.5 text-sm', icon: 'size-9', glyph: '[&_svg]:size-4' },
  md: { text: 'h-11 px-4.5 text-base', icon: 'size-11', glyph: '[&_svg]:size-4.5' },
  lg: { text: 'h-13 px-6 text-button-lg', icon: 'size-13', glyph: '[&_svg]:size-5' },
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: cn(
    'border-transparent bg-action-primary-bg text-action-primary-text',
    'enabled:hover:bg-action-primary-hover enabled:active:bg-action-primary-active',
    'focus-visible:shadow-focus-gap',
  ),
  secondary: cn(
    'border-action-secondary-border bg-action-secondary-bg text-action-secondary-text',
    'enabled:hover:bg-action-secondary-hover enabled:hover:text-action-secondary-hover-text',
    'enabled:active:border-action-secondary-active enabled:active:bg-action-secondary-active enabled:active:text-action-secondary-hover-text',
    'focus-visible:border-border-focus focus-visible:shadow-focus-gap',
  ),
  tertiary: cn(
    'border-transparent bg-transparent text-action-tertiary-text',
    'enabled:hover:bg-action-tertiary-hover enabled:hover:text-action-tertiary-hover-text',
    'enabled:active:text-action-tertiary-active-text',
    'focus-visible:border-border-focus focus-visible:shadow-focus',
  ),
  danger: cn(
    'border-transparent bg-action-danger-bg text-action-danger-text',
    'enabled:hover:bg-action-danger-hover',
    'focus-visible:shadow-focus-gap',
  ),
};

/**
 * Harborlight button. Pill-shaped text buttons, circular icon-only buttons.
 * Tertiary text buttons are underlined links with square focus corners.
 */
export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    loading = false,
    fullWidth = false,
    disabled,
    className,
    type = 'button',
    onClick,
    ...rest
  } = props;

  const { iconOnly = false, icon, iconStart, iconEnd, children, ...domProps } = rest;
  const sizes = sizeClasses[size];

  if (import.meta.env.DEV && iconOnly && !domProps['aria-label'] && !domProps['aria-labelledby']) {
    console.warn('Button: icon-only buttons need an aria-label.');
  }

  return (
    <button
      type={type}
      disabled={disabled}
      aria-busy={loading || undefined}
      onClick={loading ? (event) => event.preventDefault() : onClick}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 border-control font-sans font-semibold leading-none',
        'transition-colors duration-150 focus-visible:outline-none',
        'disabled:cursor-not-allowed disabled:text-text-disabled',
        variant === 'tertiary'
          ? 'disabled:bg-transparent'
          : 'disabled:border-transparent disabled:bg-action-primary-disabled',
        variantClasses[variant],
        iconOnly ? cn(sizes.icon, 'rounded-full p-0') : sizes.text,
        !iconOnly && (variant === 'tertiary' ? 'rounded-none px-1.5 underline decoration-link underline-offset-5 enabled:hover:decoration-2' : 'rounded-full'),
        iconOnly && variant === 'tertiary' && 'text-text-secondary enabled:hover:text-text-primary',
        sizes.glyph,
        fullWidth && 'w-full',
        loading && 'cursor-progress',
        className,
      )}
      {...domProps}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
        />
      )}
      {iconOnly ? (
        !loading && icon
      ) : (
        <>
          {!loading && iconStart}
          {children}
          {iconEnd}
        </>
      )}
    </button>
  );
}
