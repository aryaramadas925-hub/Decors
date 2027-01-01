import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIES } from '../data/products';
import type { CategoryName } from '../types/store';
import { ProductCatalog } from '../components/ProductCatalog';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get('category');
  const query = searchParams.get('q') ?? '';

  const initialCategory: CategoryName | 'All' =
    rawCategory && CATEGORIES.includes(rawCategory as CategoryName)
      ? (rawCategory as CategoryName)
      : 'All';

  const handleCategoryChange = (cat: CategoryName | 'All') => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') {
      next.delete('category');
    } else {
      next.set('category', cat);
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <main className="min-h-[70vh]">
      <div className="border-b border-[#E6E1D6] bg-[#EFECE4]/55">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16">
          <h1 className="font-serif text-[36px] md:text-[48px] leading-tight text-[#1F1E1C]">
            {initialCategory === 'All' ? 'All Objects' : initialCategory}
          </h1>
          <p className="mt-3 text-[15px] text-[#6E6A63] max-w-xl leading-relaxed">
            Browse our full collection of workspace tools, ambient lighting, textiles, and wheel-thrown stoneware. Every piece ships within two business days.
          </p>
        </div>
      </div>

      <ProductCatalog
        initialCategory={initialCategory}
        initialQuery={query}
        showHeading={false}
        onCategoryChange={handleCategoryChange}
      />
    </main>
  );
};
