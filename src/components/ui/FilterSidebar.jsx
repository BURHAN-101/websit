import { SlidersHorizontal, X, Star } from "lucide-react";
import { useProducts } from "../../context/ProductContext";

const PRICE_RANGES = [
  { label: "Under $50",       min: 0,    max: 50 },
  { label: "$50 – $150",      min: 50,   max: 150 },
  { label: "$150 – $500",     min: 150,  max: 500 },
  { label: "$500 – $1,000",   min: 500,  max: 1000 },
  { label: "Over $1,000",     min: 1000, max: 9999 },
];

const SORT_OPTIONS = [
  { value: "featured",   label: "Featured" },
  { value: "price-asc",  label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating",     label: "Best Rated" },
  { value: "newest",     label: "Newest" },
];

const TAG_OPTIONS = ["bestseller", "deal", "new"];

export default function FilterSidebar({ filters, updateFilter, resetFilters, resultCount }) {
  const { categories } = useProducts();
  const hasActiveFilters =
    filters.category !== "all" ||
    filters.minPrice > 0 ||
    filters.maxPrice < 2000 ||
    filters.minRating > 0 ||
    filters.tags.length > 0;

  const toggleTag = (tag) => {
    const tags = filters.tags.includes(tag)
      ? filters.tags.filter(t => t !== tag)
      : [...filters.tags, tag];
    updateFilter("tags", tags);
  };

  return (
    <aside className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50">
        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
          <SlidersHorizontal size={16} />
          Filters
          <span className="text-gray-400 font-normal">({resultCount} results)</span>
        </div>
        {hasActiveFilters && (
          <button onClick={resetFilters}
                  className="text-xs text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1">
            <X size={13} /> Clear all
          </button>
        )}
      </div>

      <div className="p-4 space-y-6">
        {/* Sort */}
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">
            Sort By
          </label>
          <select
            value={filters.sortBy}
            onChange={e => updateFilter("sortBy", e.target.value)}
            className="input-field text-sm"
          >
            {SORT_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">
            Category
          </label>
          <div className="space-y-1">
            <button
              onClick={() => updateFilter("category", "all")}
              className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors
                          ${filters.category === "all"
                            ? "bg-brand-50 text-brand-700 font-medium"
                            : "text-gray-600 hover:bg-gray-50"}`}
            >
              All Categories
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => updateFilter("category", cat.name)}
                className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors
                            ${filters.category === cat.name
                              ? "bg-brand-50 text-brand-700 font-medium"
                              : "text-gray-600 hover:bg-gray-50"}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Price range */}
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">
            Price Range
          </label>
          <div className="space-y-1">
            {PRICE_RANGES.map(r => {
              const active = filters.minPrice === r.min && filters.maxPrice === r.max;
              return (
                <button
                  key={r.label}
                  onClick={() => {
                    updateFilter("minPrice", r.min);
                    updateFilter("maxPrice", r.max);
                  }}
                  className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors
                              ${active
                                ? "bg-brand-50 text-brand-700 font-medium"
                                : "text-gray-600 hover:bg-gray-50"}`}
                >
                  {r.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Rating */}
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">
            Minimum Rating
          </label>
          <div className="space-y-1">
            {[0, 3, 3.5, 4, 4.5].map(r => (
              <button
                key={r}
                onClick={() => updateFilter("minRating", r)}
                className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors
                            flex items-center gap-2
                            ${filters.minRating === r
                              ? "bg-brand-50 text-brand-700 font-medium"
                              : "text-gray-600 hover:bg-gray-50"}`}
              >
                {r === 0 ? (
                  "All ratings"
                ) : (
                  <>
                    <Star size={13} className="fill-amber-400 text-amber-400" />
                    {r}+ stars
                  </>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">
            Tags
          </label>
          <div className="flex flex-wrap gap-2">
            {TAG_OPTIONS.map(tag => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`badge capitalize transition-colors cursor-pointer
                            ${filters.tags.includes(tag)
                              ? "bg-brand-400 text-navy-900"
                              : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
