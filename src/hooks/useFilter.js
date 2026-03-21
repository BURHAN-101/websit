import { useState, useMemo } from "react";

export function useFilter(products) {
  const [filters, setFilters] = useState({
    category: "all",
    minPrice: 0,
    maxPrice: 2000,
    minRating: 0,
    tags: [],
    sortBy: "featured",
    search: "",
  });

  const updateFilter = (key, value) =>
    setFilters(prev => ({ ...prev, [key]: value }));

  const resetFilters = () =>
    setFilters({ category: "all", minPrice: 0, maxPrice: 2000, minRating: 0, tags: [], sortBy: "featured", search: "" });

  const filtered = useMemo(() => {
    let result = [...products];

    if (filters.search)
      result = result.filter(p =>
        p.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        p.brand.toLowerCase().includes(filters.search.toLowerCase())
      );

    if (filters.category !== "all")
      result = result.filter(p =>
        p.category.toLowerCase() === filters.category.toLowerCase()
      );

    result = result.filter(
      p => p.price >= filters.minPrice && p.price <= filters.maxPrice
    );

    if (filters.minRating > 0)
      result = result.filter(p => p.rating >= filters.minRating);

    if (filters.tags.length > 0)
      result = result.filter(p =>
        filters.tags.some(t => p.tags.includes(t))
      );

    switch (filters.sortBy) {
      case "price-asc":  result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "rating":     result.sort((a, b) => b.rating - a.rating); break;
      case "newest":     result.sort((a, b) => (b.tags.includes("new") ? 1 : 0) - (a.tags.includes("new") ? 1 : 0)); break;
      default: break; // featured — keep original order
    }

    return result;
  }, [products, filters]);

  return { filters, updateFilter, resetFilters, filtered };
}
