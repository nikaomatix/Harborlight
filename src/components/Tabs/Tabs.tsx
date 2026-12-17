import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '../../utils/cn';

export type TabItem = {
  id: string;
  label: string;
  /** Optional count shown after the label. */
  count?: number;
  disabled?: boolean;
  panel: ReactNode;
};

export type TabsProps = {
  /** Accessible name for the tab list, e.g. "My bookings". */
  label: string;
  tabs: TabItem[];
  /** Controlled selected tab id. */
  selectedId?: string;
  defaultSelectedId?: string;
  onChange?: (id: string) => void;
  className?: string;
};

/**
 * Tabs with manual activation: arrow keys, Home and End move focus;
 * Enter or Space opens the focused tab. A click opens a tab directly.
 */
export function Tabs({ label, tabs, selectedId, defaultSelectedId, onChange, className }: TabsProps) {
  const baseId = useId();
  const first = tabs.find((t) => !t.disabled)?.id;
  const [internal, setInternal] = useState(defaultSelectedId ?? first);
  const current = selectedId ?? internal;
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  const select = (id: string) => {
    if (selectedId === undefined) setInternal(id);
    onChange?.(id);
  };

  const enabled = tabs.filter((t) => !t.disabled);
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, id: string) => {
    const i = enabled.findIndex((t) => t.id === id);
    let next: TabItem | undefined;
    if (e.key === 'ArrowRight') next = enabled[(i + 1) % enabled.length];
    else if (e.key === 'ArrowLeft') next = enabled[(i - 1 + enabled.length) % enabled.length];
    else if (e.key === 'Home') next = enabled[0];
    else if (e.key === 'End') next = enabled[enabled.length - 1];
    else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      select(id);
      return;
    }
    if (next) {
      e.preventDefault();
      refs.current[next.id]?.focus();
    }
  };

  return (
    <div className={cn('font-sans', className)}>
      <div role="tablist" aria-label={label} className="flex gap-1 overflow-x-auto border-b border-border-default">
        {tabs.map((tab) => {
          const isSelected = tab.id === current;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[tab.id] = el;
              }}
              id={`${baseId}-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              disabled={tab.disabled}
              onClick={() => select(tab.id)}
              onKeyDown={(e) => onKeyDown(e, tab.id)}
              className={cn(
                '-mb-px inline-flex min-h-11.5 shrink-0 cursor-pointer items-center gap-2 rounded-t-sm border-control border-b-3 border-transparent px-4 text-label',
                'transition-colors duration-150 focus-visible:border-border-focus focus-visible:shadow-focus focus-visible:outline-none',
                isSelected
                  ? 'border-b-tab-indicator bg-tab-selected-bg font-bold text-tab-selected-text focus-visible:border-b-tab-indicator'
                  : 'bg-transparent font-semibold text-text-secondary enabled:hover:bg-tab-hover enabled:hover:text-text-primary',
                'disabled:cursor-not-allowed disabled:text-text-disabled',
              )}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className="rounded-full bg-bg-subtle px-2 py-0.5 text-xs font-semibold text-text-primary">{tab.count}</span>
              )}
            </button>
          );
        })}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          id={`${baseId}-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          tabIndex={0}
          hidden={tab.id !== current}
          className="pt-4.5 focus-visible:rounded-sm focus-visible:shadow-focus focus-visible:outline-none"
        >
          {tab.panel}
        </div>
      ))}
    </div>
  );
}
