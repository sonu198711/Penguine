import { ChevronRight } from 'lucide-react';
import { useRouter } from '../utils/router';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className = '' }: BreadcrumbProps) {
  const { navigate } = useRouter();

  return (
    <nav aria-label="Breadcrumb" className={`flex items-center flex-wrap gap-1.5 text-xs text-[#57534E] ${className}`}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <div key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
            {idx > 0 && (
              <ChevronRight className="w-3.5 h-3.5 text-[#A8A29E] shrink-0" aria-hidden="true" />
            )}
            {isLast || !item.href ? (
              <span className="font-medium text-[#141413] truncate max-w-[240px] sm:max-w-none">
                {item.label}
              </span>
            ) : (
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.href!);
                }}
                className="hover:text-[#E85A1B] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            )}
          </div>
        );
      })}
    </nav>
  );
}
