import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

export type CardVariant = 'default' | 'elevated' | 'interactive';

export type CardProps = {
  /** default = border, elevated = shadow, interactive = the whole card is one link. */
  variant?: CardVariant;
  /** Card title. Rendered as a heading (h3 by default). */
  title: string;
  headingLevel?: 'h2' | 'h3' | 'h4';
  /** Picture at the top, e.g. an <img> or <svg> with its own alt text. */
  media?: ReactNode;
  /** A Badge shown above the title. */
  badge?: ReactNode;
  /** Short details line, e.g. "Sat 9:00 am · 3 hours · Beginner". */
  details?: ReactNode;
  /** Price shown in the footer. */
  price?: ReactNode;
  /** Footer action, usually a secondary Button. Not allowed on interactive cards. */
  action?: ReactNode;
  /** Required for interactive cards: where the card links to. */
  href?: string;
  className?: string;
};

const variantClasses: Record<CardVariant, string> = {
  default: 'border border-border-default',
  elevated: 'border border-transparent shadow-md',
  interactive: cn(
    'relative border border-border-default transition duration-150',
    'hover:-translate-y-0.5 hover:border-action-primary-bg hover:shadow-md',
    'focus-within:border-border-focus focus-within:shadow-focus-gap',
  ),
};

/** Listing card for classes and equipment. */
export function Card({
  variant = 'default',
  title,
  headingLevel = 'h3',
  media,
  badge,
  details,
  price,
  action,
  href,
  className,
}: CardProps) {
  const Heading = headingLevel;
  const interactive = variant === 'interactive';

  return (
    <article className={cn('flex flex-col overflow-hidden rounded-lg bg-bg-surface font-sans', variantClasses[variant], className)}>
      {media && <div className="h-35 overflow-hidden [&>*]:block [&>*]:size-full [&>img]:object-cover">{media}</div>}
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        {badge && <div className="self-start">{badge}</div>}
        <Heading className="m-0 font-display text-lg/tight font-semibold text-text-primary">
          {interactive && href ? (
            <a href={href} className="text-inherit no-underline after:absolute after:inset-0 focus:outline-none">
              {title}
            </a>
          ) : (
            title
          )}
        </Heading>
        {details && <p className="m-0 text-sm text-text-secondary">{details}</p>}
      </div>
      {(price || (action && !interactive)) && (
        <div className="mt-auto flex items-center justify-between gap-2 px-4 pt-1 pb-4">
          {price && <span className={cn('font-bold text-text-primary', !action && 'ml-auto')}>{price}</span>}
          {!interactive && action}
        </div>
      )}
    </article>
  );
}

export type HighlightCardProps = {
  /** Small label, e.g. "Woodshop · Beginner". */
  label: string;
  /** The featured number, e.g. "92%". */
  number: string;
  /** One sentence that explains the number. */
  children: ReactNode;
  className?: string;
};

/** Solid primary card that features one large number. Not clickable. */
export function HighlightCard({ label, number, children, className }: HighlightCardProps) {
  return (
    <article className={cn('flex flex-col justify-between gap-3.5 rounded-lg bg-card-highlight-bg p-6 font-sans text-card-highlight-text', className)}>
      <p className="m-0 text-sm font-semibold text-card-highlight-label">{label}</p>
      <div>
        <p className="m-0 font-display text-display-number font-bold tracking-tight text-card-highlight-number">{number}</p>
        <p className="mt-2.5 mb-0 text-base/normal">{children}</p>
      </div>
    </article>
  );
}

export type PromoCardProps = {
  /** Where the promotion links to. */
  href: string;
  /**
   * Accessible name: every word shown in the picture, plus where the link goes.
   * Screen readers cannot read text inside an image.
   */
  label: string;
  /** The promotion picture (decorative, aria-hidden): an <img alt=""> or <svg aria-hidden>. */
  children: ReactNode;
  className?: string;
};

/** Image-only promotion card. The whole card is one link. */
export function PromoCard({ href, label, children, className }: PromoCardProps) {
  return (
    <article
      className={cn(
        'relative min-h-65 overflow-hidden rounded-lg transition duration-150',
        'hover:-translate-y-0.5 hover:shadow-md focus-within:shadow-focus-gap',
        className,
      )}
    >
      <a href={href} aria-label={label} className="block size-full focus:outline-none [&>*]:block [&>*]:size-full [&>img]:object-cover">
        {children}
      </a>
    </article>
  );
}
