import { ArrowUpRight } from 'lucide-react';
import { CategoryInfo } from '../types/book';
import { getCategoryCount } from '../data/catalog';
import { useRouter } from '../utils/router';

interface CategoryCardProps {
  category: CategoryInfo;
  index: number;
}

export function CategoryCard({ category, index }: CategoryCardProps) {
  const { navigate } = useRouter();
  const count = getCategoryCount(category.name);
  const formattedIndex = String(index + 1).padStart(2, '0');

  return (
    <button
      type="button"
      onClick={() => navigate(`/books?category=${encodeURIComponent(category.name)}`)}
      className="group text-left bg-white border border-[#E7E3DA] p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#141413] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A1B]"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <span className="font-mono text-xs tabular-nums text-[#78716C]">
            {formattedIndex}
          </span>
          <span
            className="w-6 h-1 transition-all duration-200 group-hover:w-10"
            style={{ backgroundColor: category.accentHex }}
          />
        </div>

        <h3 className="font-serif text-xl font-semibold text-[#141413] group-hover:text-[#E85A1B] transition-colors">
          {category.name}
        </h3>
        <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
          {category.tagline}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E7E3DA]/80 flex items-center justify-between text-xs font-medium text-[#57534E]">
        <span className="tabular-nums">
          {count} {count === 1 ? 'title' : 'titles'}
        </span>
        <span className="inline-flex items-center gap-1 text-[#141413] group-hover:text-[#E85A1B] transition-colors">
          Browse
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </button>
  );
}
