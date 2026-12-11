import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-forest-700">
      <Link to="/" className="hover:text-sage-700 hover:underline">
        Home
      </Link>
      {items.map((item, idx) => (
        <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 text-forest-700/50" aria-hidden="true" />
          {item.to ? (
            <Link to={item.to} className="hover:text-sage-700 hover:underline">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-forest-900">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
