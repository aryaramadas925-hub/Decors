import React, { useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, MATERIALS, PRODUCTS } from '../data/products';
import type { CategoryName, SortOption } from '../types/store';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  initialCategory?: CategoryName | 'All';
  initialQuery?: string;
  sectionTitle?: string;
  sectionSubtitle?: string;
  showHeading?: boolean;
  onCategoryChange?: (category: CategoryName | 'All') => void;
}

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-100', label: 'Under $100', min: 0, max: 99.99 },
  { id: '100-200', label: '$100 – $200', min: 100, max: 200 },
  { id: 'over-200', label: '$200+', min: 200.01, max: Infinity },
];

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  initialCategory = 'All',
  initialQuery = '',
  sectionTitle = 'Curated Objects',
  sectionSubtitle = 'Thoughtful proportions and natural finishes crafted to live comfortably beside daily work.',
  showHeading = true,
  onCategoryChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryName | 'All'>(initialCategory);
  const [selectedMaterial, setSelectedMaterial] = useState<string>('All');
  const [selectedPriceId, setSelectedPriceId] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);

  // Sync external initialCategory when updated via navigation
  React.useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  React.useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  const handleCategorySelect = (category: CategoryName | 'All') => {
    setSelectedCategory(category);
    onCategoryChange?.(category);
  };

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedMaterial !== 'All' ||
    selectedPriceId !== 'all' ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedMaterial('All');
    setSelectedPriceId('all');
    setSortBy('featured');
    setSearchQuery('');
    onCategoryChange?.('All');
  };

  const filteredProducts = useMemo(() => {
    const priceRange = PRICE_RANGES.find((r) => r.id === selectedPriceId) ?? PRICE_RANGES[0];
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (selectedMaterial !== 'All' && product.material !== selectedMaterial) return false;
      if (product.price < priceRange.min || product.price > priceRange.max) return false;

      if (query) {
        const haystack = [
          product.name,
          product.category,
          product.material,
          product.shortDescription,
          ...product.tags,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating || b.reviewCount - a.reviewCount;
        case 'featured':
        default:
          return Number(b.featured) - Number(a.featured);
      }
    });
  }, [selectedCategory, selectedMaterial, selectedPriceId, searchQuery, sortBy]);

  return (
    <section id="catalog" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24">
      {showHeading && (
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E6E1D6]">
          <div className="max-w-xl">
            <h2 className="font-serif text-[32px] md:text-[40px] leading-tight text-[#1F1E1C]">
              {sectionTitle}
            </h2>
            <p className="mt-2 text-[15px] text-[#6E6A63] leading-relaxed">
              {sectionSubtitle}
            </p>
          </div>
          <p className="text-[13px] text-[#6E6A63] tabular-nums shrink-0">
            Showing {filteredProducts.length} of {PRODUCTS.length} objects
          </p>
        </div>
      )}

      {/* Productive Filter Bar */}
      <div className="mt-8 space-y-5">
        {/* Category selector buttons + inline search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-1 px-1" role="tablist" aria-label="Filter by category">
            {(['All', ...CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategorySelect(cat)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#4A5D4E] text-[#FFFFFF]'
                      : 'bg-transparent text-[#6E6A63] border border-[#E6E1D6] hover:border-[#1F1E1C] hover:text-[#1F1E1C]'
                  }`}
                >
                  {cat === 'All' ? 'All Objects' : cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#6E6A63] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.75}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search vases, walnut, linen..."
              aria-label="Search products"
              className="w-full h-10 pl-9 pr-8 text-[13px] bg-[#FFFFFF] border border-[#E6E1D6] rounded-sm text-[#1F1E1C] placeholder:text-[#6E6A63]/75 focus:outline-none focus:border-[#4A5D4E] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#6E6A63] hover:text-[#1F1E1C]"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Material, Price, Sort selects */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-[#E6E1D6]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[12px] text-[#6E6A63] mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.75} />
              Refine
            </span>

            <label className="sr-only" htmlFor="filter-material">Filter by material</label>
            <select
              id="filter-material"
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
              className="h-9 pl-3 pr-7 text-[13px] bg-[#FFFFFF] border border-[#E6E1D6] rounded-sm text-[#1F1E1C] focus:outline-none focus:border-[#4A5D4E] cursor-pointer"
            >
              <option value="All">All Materials</option>
              {MATERIALS.map((mat) => (
                <option key={mat} value={mat}>
                  {mat}
                </option>
              ))}
            </select>

            <label className="sr-only" htmlFor="filter-price">Filter by price range</label>
            <select
              id="filter-price"
              value={selectedPriceId}
              onChange={(e) => setSelectedPriceId(e.target.value)}
              className="h-9 pl-3 pr-7 text-[13px] bg-[#FFFFFF] border border-[#E6E1D6] rounded-sm text-[#1F1E1C] focus:outline-none focus:border-[#4A5D4E] cursor-pointer"
            >
              {PRICE_RANGES.map((range) => (
                <option key={range.id} value={range.id}>
                  {range.label}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-2.5 h-9 text-[12px] font-medium text-[#4A5D4E] hover:text-[#1F1E1C] transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
                Clear filters
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-products" className="text-[12px] text-[#6E6A63]">
              Sort
            </label>
            <select
              id="sort-products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-9 pl-3 pr-7 text-[13px] bg-[#FFFFFF] border border-[#E6E1D6] rounded-sm text-[#1F1E1C] focus:outline-none focus:border-[#4A5D4E] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-12 py-16 px-6 text-center bg-[#FFFFFF] border border-[#E6E1D6] rounded-md">
          <h3 className="font-serif text-[24px] text-[#1F1E1C]">No objects match those filters</h3>
          <p className="mt-2 text-[14px] text-[#6E6A63] max-w-md mx-auto">
            Try clearing your search term or widening the material and price range to view the full Nestora collection.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 h-10 px-6 bg-[#4A5D4E] hover:bg-[#3B4B3E] text-[#FFFFFF] text-[13px] font-medium rounded-sm transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </section>
  );
};
