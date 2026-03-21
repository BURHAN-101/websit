import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { LayoutGrid, LayoutList, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { useProducts } from "../context/ProductContext";
import { useFilter } from "../hooks/useFilter";
import ProductCard from "../components/ui/ProductCard";
import FilterSidebar from "../components/ui/FilterSidebar";

export default function ProductListPage() {
  const [searchParams] = useSearchParams();
  const { products } = useProducts();
  const { filters, updateFilter, resetFilters, filtered } = useFilter(products);
  const [layout,      setLayout]      = useState("grid");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Sync URL params to filter state
  useEffect(() => {
    const category = searchParams.get("category");
    const search   = searchParams.get("search");
    const tag      = searchParams.get("tags");
    if (category) updateFilter("category", category.charAt(0).toUpperCase() + category.slice(1));
    if (search)   updateFilter("search", search);
    if (tag)      updateFilter("tags", [tag]);
  }, [searchParams]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="font-display font-bold text-2xl text-gray-900">
            {filters.category !== "all" ? filters.category : "All Products"}
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">{filtered.length} results</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Mobile filter toggle */}
          <button onClick={() => setSidebarOpen(v => !v)}
                  className="lg:hidden btn-ghost flex items-center gap-2 text-sm">
            <SlidersHorizontal size={15} /> Filters
          </button>
          {/* Layout toggle */}
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
            <button onClick={() => setLayout("grid")}
                    className={`p-2 transition-colors ${layout === "grid" ? "bg-navy-900 text-white" : "text-gray-400 hover:bg-gray-50"}`}>
              <LayoutGrid size={17} />
            </button>
            <button onClick={() => setLayout("list")}
                    className={`p-2 transition-colors ${layout === "list" ? "bg-navy-900 text-white" : "text-gray-400 hover:bg-gray-50"}`}>
              <LayoutList size={17} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar — desktop always visible, mobile toggled */}
        <div className={`flex-shrink-0 w-60 ${sidebarOpen ? "block" : "hidden"} lg:block`}>
          <FilterSidebar filters={filters} updateFilter={updateFilter}
                         resetFilters={resetFilters} resultCount={filtered.length} />
        </div>

        {/* Product grid */}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <div className="text-5xl mb-4">🔍</div>
              <p className="font-semibold text-lg">No products found</p>
              <p className="text-sm mt-1">Try adjusting your filters.</p>
              <button onClick={resetFilters}
                      className="btn-primary mt-5">Clear Filters</button>
            </div>
          ) : layout === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map(p => <ProductCard key={p.id} product={p} layout="grid" />)}
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map(p => <ProductCard key={p.id} product={p} layout="list" />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
