import { useId, useState } from 'react';
import { LighthouseMark } from '../../brand/LighthouseMark';
import { MenuIcon } from '../../icons';
import { cn } from '../../utils/cn';

export type NavLink = {
  label: string;
  href: string;
  /** Marks the current page (aria-current="page"). */
  current?: boolean;
};

export type NavigationProps = {
  /** Accessible name for the landmark, e.g. "Main". */
  label?: string;
  brandName?: string;
  brandHref?: string;
  links: NavLink[];
  /** Account avatar in the desktop bar. */
  account?: { initials: string; name: string };
  /** Start with the mobile menu open (useful in stories). */
  defaultMenuOpen?: boolean;
  className?: string;
};

/**
 * Top navigation bar. It switches layout on its own width (container query):
 * below 640px it shows a menu button and a stacked menu; wider, it shows the
 * links and account avatar on the right.
 */
export function Navigation({
  label = 'Main',
  brandName = 'Harborlight',
  brandHref = '/',
  links,
  account,
  defaultMenuOpen = false,
  className,
}: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(defaultMenuOpen);
  const menuId = useId();

  return (
    <nav aria-label={label} className={cn('@container border border-nav-border font-sans', className)}>
      <div className="flex min-h-16 items-center gap-5 border-b border-nav-border bg-nav-bg px-5 text-nav-text">
        <a
          href={brandHref}
          className="flex shrink-0 items-center gap-2.5 rounded-sm font-display text-xl font-bold text-nav-text no-underline focus-visible:shadow-focus focus-visible:outline-none"
        >
          <LighthouseMark className="size-9" />
          {brandName}
        </a>

        <ul className="m-0 hidden flex-1 list-none justify-end gap-1 p-0 @xl:flex">
          {links.map((link) => (
            <li key={link.href + link.label}>
              <a
                href={link.href}
                aria-current={link.current ? 'page' : undefined}
                className={cn(
                  'flex min-h-16 items-center border-y-3 border-transparent px-3.5 text-nav-text no-underline transition-colors duration-150',
                  'hover:bg-nav-hover focus-visible:shadow-focus focus-visible:outline-none',
                  link.current ? 'border-b-nav-indicator font-bold text-nav-current-text' : 'font-medium',
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {account && (
          <span
            role="img"
            aria-label={`Account: ${account.name}`}
            className="hidden size-9 shrink-0 place-items-center rounded-full bg-accent-bg text-sm font-bold text-accent-text @xl:grid"
          >
            {account.initials}
          </span>
        )}

        <button
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((o) => !o)}
          className={cn(
            'ml-auto grid size-11 cursor-pointer place-items-center rounded-full border-control border-transparent bg-transparent text-text-secondary @xl:hidden',
            'transition-colors duration-150 hover:bg-nav-hover hover:text-text-primary',
            'focus-visible:border-border-focus focus-visible:shadow-focus focus-visible:outline-none [&_svg]:size-5',
          )}
        >
          <MenuIcon />
        </button>
      </div>

      <ul
        id={menuId}
        hidden={!menuOpen}
        className="m-0 grid list-none gap-1 bg-bg-surface p-3 @xl:hidden"
      >
        {links.map((link) => (
          <li key={link.href + link.label}>
            <a
              href={link.href}
              aria-current={link.current ? 'page' : undefined}
              className={cn(
                'flex min-h-12 items-center justify-between gap-3 rounded-menu px-4 text-button-lg no-underline transition-colors duration-150',
                'focus-visible:shadow-focus-gap focus-visible:outline-none',
                link.current
                  ? 'bg-menu-current-bg font-semibold text-menu-current-text after:size-2 after:rounded-full after:bg-menu-current-dot'
                  : 'font-medium text-text-primary hover:bg-nav-hover',
              )}
            >
              {link.label}
            </a>
          </li>
        ))}
        {account && (
          <li>
            <a href="#account" className="flex min-h-12 items-center rounded-menu px-4 text-button-lg font-medium text-text-primary no-underline hover:bg-nav-hover focus-visible:shadow-focus-gap focus-visible:outline-none">
              Account
            </a>
          </li>
        )}
      </ul>
    </nav>
  );
}
