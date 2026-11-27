import { CATEGORIES, getCategoryCount } from '../data/catalog';
import { BookCategory, BookFormat } from '../types/book';

export type CollectionFilter =
  | 'all'
  | 'new-releases'
  | 'bestsellers'
  | 'featured'
  | 'collector-series';

interface FilterSidebarProps {
  selectedCategories: BookCategory[];
  onToggleCategory: (category: BookCategory) => void;
  selectedCollection: CollectionFilter;
  onSelectCollection: (collection: CollectionFilter) => void;
  selectedFormat: BookFormat | 'all';
  onSelectFormat: (format: BookFormat | 'all') => void;
  onClearAll: () => void;
  hasActiveFilters: boolean;
}

const COLLECTION_OPTIONS: { value: CollectionFilter; label: string }[] = [
  { value: 'all', label: 'All Titles' },
  { value: 'new-releases', label: 'New Releases' },
  { value: 'bestsellers', label: 'Bestsellers' },
  { value: 'featured', label: 'Featured' },
  { value: 'collector-series', label: 'Collector Series' },
];

const FORMAT_OPTIONS: { value: BookFormat | 'all'; label: string }[] = [
  { value: 'all', label: 'All Formats' },
  { value: 'Hardcover', label: 'Hardcover' },
  { value: 'Paperback', label: 'Paperback' },
  { value: 'Collector Edition', label: 'Collector Edition' },
];

export function FilterSidebar({
  selectedCategories,
  onToggleCategory,
  selectedCollection,
  onSelectCollection,
  selectedFormat,
  onSelectFormat,
  onClearAll,
  hasActiveFilters,
}: FilterSidebarProps) {
  return (
    <aside aria-label="Book Filters" className="space-y-8">
      <div className="flex items-center justify-between pb-3 border-b border-[#E7E3DA]">
        <h2 className="font-serif text-lg font-semibold text-[#141413]">Filter Catalogue</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs font-semibold text-[#E85A1B] hover:underline underline-offset-4 cursor-pointer"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Collection Curations */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E] mb-3">
          Collections
        </h3>
        <div className="space-y-1">
          {COLLECTION_OPTIONS.map((option) => {
            const active = selectedCollection === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onSelectCollection(option.value)}
                className={`w-full text-left px-3 py-2 text-sm transition-colors flex items-center justify-between ${
                  active
                    ? 'bg-[#141413] text-white font-medium'
                    : 'text-[#141413] hover:bg-[#FAF9F6]'
                }`}
              >
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Multi-select Categories */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E] mb-3">
          Categories
        </h3>
        <div className="space-y-2">
          {CATEGORIES.map((category) => {
            const checked = selectedCategories.includes(category.name);
            const count = getCategoryCount(category.name);
            return (
              <label
                key={category.slug}
                className="flex items-center justify-between gap-2 py-1 text-sm text-[#141413] cursor-pointer group"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleCategory(category.name)}
                    className="w-4 h-4 accent-[#E85A1B] border-[#D6D0C4] rounded-none cursor-pointer"
                  />
                  <span
                    className={`truncate transition-colors ${
                      checked ? 'font-semibold text-[#E85A1B]' : 'group-hover:text-[#E85A1B]'
                    }`}
                  >
                    {category.name}
                  </span>
                </span>
                <span className="text-xs tabular-nums text-[#78716C] shrink-0">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Format Filter */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E] mb-3">
          Binding &amp; Format
        </h3>
        <div className="space-y-1.5">
          {FORMAT_OPTIONS.map((opt) => {
            const active = selectedFormat === opt.value;
            return (
              <label
                key={opt.value}
                className="flex items-center gap-2.5 py-1 text-sm text-[#141413] cursor-pointer group"
              >
                <input
                  type="radio"
                  name="book-format"
                  checked={active}
                  onChange={() => onSelectFormat(opt.value)}
                  className="w-4 h-4 accent-[#E85A1B] cursor-pointer"
                />
                <span className={active ? 'font-semibold text-[#E85A1B]' : 'group-hover:text-[#E85A1B]'}>
                  {opt.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
