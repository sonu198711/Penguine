import { ArrowUpDown } from 'lucide-react';
import { SortOption } from '../types/book';

interface SortingDropdownProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'title-asc', label: 'Title A–Z' },
  { value: 'title-desc', label: 'Title Z–A' },
  { value: 'author-asc', label: 'Author A–Z' },
];

export function SortingDropdown({ value, onChange }: SortingDropdownProps) {
  return (
    <div className="flex items-center gap-2 shrink-0">
      <label
        htmlFor="book-sort-select"
        className="text-xs font-medium text-[#57534E] hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap"
      >
        <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Sort by</span>
      </label>
      <select
        id="book-sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="px-3.5 py-2.5 bg-white border border-[#D6D0C4] text-sm font-medium text-[#141413] focus:outline-none focus:border-[#141413] cursor-pointer"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
