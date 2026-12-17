import { MouseEvent } from 'react';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onNavigate?: () => void;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  mutedColor?: string;
  activeColor?: string;
}

export function Breadcrumbs({
  items,
  mutedColor = '#A1A1AA',
  activeColor = '#F4F4F6',
}: BreadcrumbsProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>, onNavigate?: () => void) => {
    if (!onNavigate) return;
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate();
    }
  };

  return (
    <nav aria-label="Breadcrumb" className="text-xs">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  aria-hidden="true"
                  className="w-3.5 h-3.5 shrink-0 opacity-60"
                  style={{ color: mutedColor }}
                />
              )}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="font-medium truncate max-w-[260px] sm:max-w-md"
                  style={{ color: isLast ? activeColor : mutedColor }}
                >
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href}
                  onClick={(e) => handleClick(e, item.onNavigate)}
                  className="hover:underline transition-opacity"
                  style={{ color: mutedColor }}
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
